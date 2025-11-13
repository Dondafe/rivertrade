// // Language logic is handled by `language.js` which exposes `window.initLanguageSelector()`
// if (window.initLanguageSelector && typeof window.initLanguageSelector === 'function') {
//   try { window.initLanguageSelector(); } catch (e) { console.warn('initLanguageSelector failed', e); }
// }

// Currency selector (defensive)
const currencySel = document.getElementById('currency') || document.getElementById('currency-select');
if (currencySel) {
  currencySel.addEventListener('change', e => {
    localStorage.setItem('currency', e.target.value);
    location.reload();
  });
}

function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem('theme', mode);
}


/* <!-- downsection Start--> */
// Example dynamic feature — add hover animations to social icons
document.querySelectorAll('.socials i').forEach(icon => {
  icon.addEventListener('mouseenter', () => icon.style.transform = 'scale(1.2)');
  icon.addEventListener('mouseleave', () => icon.style.transform = 'scale(1)');
});
/* <!-- downsection End--> */