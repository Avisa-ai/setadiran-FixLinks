// ==UserScript==
// @name         Fix Setadiran Links
// @match        https://eproc.setadiran.ir/*
// @run-at       document-idle
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  Adjust received orders counter, highlight new items, and style another item safely (Adjust Counters + Better Badge + Safe Logging)
// @updateURL    https://raw.githubusercontent.com/Avisa-ai/setadiran-FixLinks/refs/heads/main/main-script.js
// @downloadURL  https://raw.githubusercontent.com/Avisa-ai/setadiran-FixLinks/refs/heads/main/main-script.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    function fixLinks() {
        document.querySelectorAll('a.hyperlink[href="javascript:void(0)"]').forEach(a => {

            const onclick = a.getAttribute('onclick');
            if (!onclick) return;

            const match = onclick.match(/postLink\("([^"]+)"\)/);
            if (!match) return;

            const realUrl = match[1];

            // اگر مسیر نسبی است، کاملش می‌کنیم
            const fullUrl = new URL(realUrl, location.origin + '/eproc/').href;

            a.href = fullUrl;
            a.removeAttribute('onclick');
            a.target = "_blank"; // اختیاری: باز شدن در تب جدید
        });
    }

    fixLinks();

    // اگر صفحه داینامیک باشد (AJAX)
    const observer = new MutationObserver(fixLinks);
    observer.observe(document.body, { childList: true, subtree: true });

})();
