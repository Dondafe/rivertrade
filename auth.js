const registerTab = document.getElementById("registerTab");
const loginTab = document.getElementById("loginTab");
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

registerTab.addEventListener("click", () => {
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
    registerForm.classList.add("active");
    loginForm.classList.remove("active");
});

loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
});

// Optional: password match validation
document.getElementById("registerForm").addEventListener("submit", (e) => {
    const pass = document.getElementById("regPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    if (pass !== confirm) {
        e.preventDefault();
        alert("Passwords do not match!");
    }
});

// Activate tab from URL hash (e.g. auth.html#login or auth.html#register)
(function () {
    function activateFromHash() {
        const hash = (location.hash || "").replace('#', '').toLowerCase();
        if (hash === 'login') {
            // Use the same click behavior to ensure classes are toggled
            loginTab.click();
        } else if (hash === 'register') {
            registerTab.click();
        }
    }

    // If script is loaded after DOM (it is, since auth.html includes it at bottom), run once
    try {
        activateFromHash();
    } catch (err) {
        // If elements aren't present yet, listen for DOMContentLoaded
        document.addEventListener('DOMContentLoaded', activateFromHash);
    }

    // Also react if the hash changes while the page is open
    window.addEventListener('hashchange', activateFromHash);
})();

// reCAPTCHA key resolver: supports production key, local dev test key, and forced dev via query/localStorage
(function () {
    const TEST_SITEKEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';
    const localHosts = ['localhost', '127.0.0.1', '::1'];
    const recaptchaEl = document.querySelector('.captcha-container .g-recaptcha');
    if (!recaptchaEl) return;

    // Read keys from DOM attributes
    const attrSiteKey = recaptchaEl.getAttribute('data-sitekey') || '';
    const prodKey = (recaptchaEl.getAttribute('data-prod-sitekey') || '').trim();

    // Support forcing dev mode via query param or localStorage
    const params = new URLSearchParams(window.location.search);
    const paramForceDev = params.get('recaptcha_dev') === '1';
    if (paramForceDev) localStorage.setItem('recaptchaDev', '1');
    const lsForceDev = localStorage.getItem('recaptchaDev') === '1';

    const isLocalHost = localHosts.includes(location.hostname) || location.protocol === 'file:';
    const isDevMode = paramForceDev || lsForceDev || isLocalHost;

    // Determine which key to use: dev -> TEST_SITEKEY, else prodKey if provided, else attrSiteKey
    const chosenKey = isDevMode ? TEST_SITEKEY : (prodKey || attrSiteKey);

    const currentKey = recaptchaEl.getAttribute('data-sitekey') || '';
    if (chosenKey && currentKey !== chosenKey) {
        if (!recaptchaEl.id) recaptchaEl.id = 'g-recaptcha-' + Math.random().toString(36).slice(2, 9);
        recaptchaEl.setAttribute('data-sitekey', chosenKey);

        function renderNow() {
            try {
                if (window.grecaptcha && typeof grecaptcha.render === 'function') {
                    recaptchaEl.innerHTML = '';
                    grecaptcha.render(recaptchaEl.id, { sitekey: chosenKey });
                }
            } catch (e) {
                // ignore
            }
        }

        if (window.grecaptcha && typeof grecaptcha.render === 'function') {
            renderNow();
        } else {
            window.addEventListener('load', function () { setTimeout(renderNow, 300); });
            setTimeout(renderNow, 800);
        }
    }

    // (dev banner removed) — the script will still switch keys in dev mode but no banner is shown
})();