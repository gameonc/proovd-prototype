// CLD Design Bible 1.1-candidate. Apply only to data-brand="proovd" surfaces.
if (document.fonts) {
  const surfaces = document.querySelectorAll('[data-brand="proovd"]');
  Promise.all([
    document.fonts.load('400 16px "acumin-pro"'),
    document.fonts.load('600 16px "acumin-pro"'),
    document.fonts.load('400 64px "ivypresto-display"'),
    document.fonts.load('italic 400 64px "ivypresto-display"')
  ]).then(faces => {
    if (faces.every(result => result.length > 0)) {
      surfaces.forEach(surface => { surface.dataset.fonts = 'ready'; });
    }
  }).catch(() => { /* Keep the readable fallback. */ });
}
