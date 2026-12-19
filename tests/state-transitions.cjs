'use strict';
// Browser simulation regression tests. They do not certify production authorization or custody.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const file = process.argv[2] || path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(file, 'utf8');
const source = html.match(/<script>\s*\/\/ The presentation[\s\S]*?<\/script>/)[0].replace(/^<script>|<\/script>$/g, '');
const box = { module: { exports: {} } };
vm.runInNewContext(source, box, { timeout: 1000 });
const { fresh, valid, reduce } = box.module.exports;
const step = (s, ...commands) => commands.reduce((state, command) => reduce(state, command), s);
const collected = () => step(fresh(), 'ACCOUNT', 'PAY_BEGIN', 'PAY_CONFIRM', 'ISSUE_CONFIRM');
const vault = state => ({ ...state, role: 'vault' });

test('sample begins with PASS and custody but no token, payment or holder', () => {
    const s = fresh();
    assert.equal(valid(s), true);
    assert.equal(s.intake, 'passed');
    assert.equal(s.custody, 'vaulted');
    assert.equal(s.owner, null);
    assert.equal(s.token, 'none');
});
test('collection requires an account and confirmed payment before issuance', () => {
    assert.throws(() => reduce(fresh(), 'PAY_BEGIN'));
    let s = step(fresh(), 'ACCOUNT', 'PAY_BEGIN');
    assert.equal(s.owner, null);
    assert.throws(() => reduce(s, 'ISSUE_CONFIRM'));
    s = step(s, 'PAY_CONFIRM', 'ISSUE_CONFIRM');
    assert.equal(s.owner, 'you');
    assert.equal(s.custody, 'vaulted');
    assert.equal(s.token, 'active');
});
test('intake review blocks purchase; explicit PASS and custody restore eligibility', () => {
    let s = reduce(vault(fresh()), 'INTAKE_FLAG');
    s = { ...s, role: 'collector' };
    s = reduce(s, 'ACCOUNT');
    assert.throws(() => reduce(s, 'PAY_BEGIN'));
    s = reduce(vault(s), 'INTAKE_PASS');
    s = step({ ...s, role: 'collector' }, 'PAY_BEGIN', 'PAY_CONFIRM', 'ISSUE_CONFIRM');
    assert.equal(s.owner, 'you');
});
test('failed payment leaves no holder or token and retry creates only one issuance', () => {
    let s = step(fresh(), 'ACCOUNT', 'PAY_BEGIN', 'PAY_FAIL');
    assert.equal(s.owner, null);
    assert.equal(s.token, 'none');
    s = step(s, 'PAY_BEGIN', 'PAY_CONFIRM', 'ISSUE_CONFIRM');
    assert.equal(s.events.filter(e => e.title === 'Ownership record issued to you').length, 1);
    assert.throws(() => reduce(s, 'PAY_BEGIN'));
    assert.throws(() => reduce(s, 'ISSUE_CONFIRM'));
});
test('pending payment and issuance survive serialization with no premature owner', () => {
    let s = step(fresh(), 'ACCOUNT', 'PAY_BEGIN');
    s = JSON.parse(JSON.stringify(s));
    assert.equal(valid(s), true);
    assert.equal(s.owner, null);
    s = reduce(s, 'PAY_CONFIRM');
    assert.equal(valid(JSON.parse(JSON.stringify(s))), true);
    assert.equal(s.token, 'issuing');
    assert.equal(s.owner, null);
});
test('only holder can request transfer; sender cannot accept for recipient', () => {
    const s = collected();
    assert.throws(() => reduce({ ...s, viewer: 'alex' }, 'TRANSFER_REQUEST'));
    const pending = reduce(s, 'TRANSFER_REQUEST');
    assert.equal(pending.owner, 'you');
    assert.equal(pending.token, 'locked');
    assert.throws(() => reduce(pending, 'TRANSFER_ACCEPT'));
    const accepted = reduce({ ...pending, viewer: 'alex' }, 'TRANSFER_ACCEPT');
    assert.equal(accepted.owner, 'alex');
    assert.equal(accepted.custody, 'vaulted');
    assert.equal(accepted.token, 'active');
    assert.throws(() => reduce({ ...accepted, viewer: 'you' }, 'REDEEM_REQUEST'));
    assert.throws(() => reduce(accepted, 'TRANSFER_ACCEPT'));
});
test('pending transfer prevents redemption and cancellation leaves ownership intact', () => {
    const s = reduce(collected(), 'TRANSFER_REQUEST');
    assert.throws(() => reduce(s, 'REDEEM_REQUEST'));
    assert.throws(() => reduce(s, 'TRANSFER_REQUEST'));
    assert.throws(() => reduce({ ...s, viewer: 'alex' }, 'TRANSFER_CANCEL'));
    const restored = reduce(s, 'TRANSFER_CANCEL');
    assert.equal(restored.owner, 'you');
    assert.equal(restored.token, 'active');
});
test('redemption locks transfer immediately and only holder may cancel', () => {
    const s = reduce(collected(), 'REDEEM_REQUEST');
    assert.equal(s.token, 'locked');
    assert.throws(() => reduce(s, 'TRANSFER_REQUEST'));
    assert.throws(() => reduce(s, 'REDEEM_REQUEST'));
    assert.throws(() => reduce({ ...s, viewer: 'alex' }, 'REDEEM_CANCEL'));
    const restored = reduce(s, 'REDEEM_CANCEL');
    assert.equal(restored.redemption, 'none');
    assert.equal(restored.token, 'active');
    assert.equal(restored.custody, 'vaulted');
});
test('vault steps require explicit demo role and a matching request', () => {
    const s = reduce(collected(), 'REDEEM_REQUEST');
    assert.throws(() => reduce(s, 'SEAL_PASS'));
    assert.throws(() => reduce(vault(collected()), 'SEAL_PASS'));
    assert.throws(() => reduce(vault(s), 'RETIRE'));
    assert.throws(() => reduce(vault(s), 'SHIP'));
});
test('seal mismatch pauses retirement and release until review is resolved', () => {
    let s = step(vault(reduce(collected(), 'REDEEM_REQUEST')), 'SEAL_FLAG');
    assert.equal(s.redemption, 'review');
    assert.equal(s.token, 'locked');
    assert.equal(s.custody, 'vaulted');
    assert.throws(() => reduce(s, 'RETIRE'));
    assert.throws(() => reduce(s, 'SHIP'));
    s = step(s, 'SEAL_PASS', 'RETIRE');
    assert.equal(s.token, 'retired');
    assert.equal(s.custody, 'vaulted');
    assert.throws(() => reduce({ ...s, role: 'collector' }, 'REDEEM_CANCEL'));
});
test('redemption retires before shipment, delivery preserves the record', () => {
    let s = step(vault(reduce(collected(), 'REDEEM_REQUEST')), 'SEAL_PASS', 'RETIRE', 'SHIP');
    assert.equal(s.custody, 'in_transit');
    assert.equal(s.token, 'retired');
    assert.throws(() => reduce(s, 'SHIP'));
    s = reduce(s, 'DELIVER');
    assert.equal(s.custody, 'with_collector');
    assert.equal(s.owner, 'you');
    assert.equal(s.token, 'retired');
    assert.equal(s.redemption, 'fulfilled');
    assert.equal(s.events.at(-1).title, 'Demo delivery completed');
    assert.throws(() => reduce(s, 'TRANSFER_REQUEST'));
    assert.throws(() => reduce(s, 'REDEEM_REQUEST'));
});
test('invalid, legacy and contradictory persisted states are rejected', () => {
    assert.equal(valid({ ...fresh(), version: 4 }), false);
    assert.equal(valid({ ...fresh(), owner: 'you' }), false);
    assert.equal(valid({ ...fresh(), payment: 'paid' }), false);
    assert.equal(valid({ ...fresh(), custody: 'with_collector' }), false);
    assert.equal(valid({ ...collected(), token: 'retired' }), false);
    assert.equal(valid({ ...collected(), redemption: 'requested' }), false);
    assert.equal(valid({ ...fresh(), events: [{ title: '<bad>', detail: null }] }), false);
});
test('rejected commands never mutate the caller state', () => {
    const s = fresh(), before = JSON.stringify(s);
    assert.throws(() => reduce(s, 'ISSUE_CONFIRM'));
    assert.equal(JSON.stringify(s), before);
});
