// Progressive enhancement: the article and examples work without JavaScript.
(function () {
  'use strict';
  if (!navigator.clipboard || !navigator.clipboard.writeText) return;
  var status = document.getElementById('copy-status');
  document.querySelectorAll('.copy-code').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', async function () {
      var code = document.getElementById(button.dataset.code);
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        status.textContent = 'Example copied to clipboard.';
      } catch (error) {
        status.textContent = 'Copy failed. Select the code to copy it manually.';
      }
      window.setTimeout(function () { button.textContent = 'Copy'; }, 1800);
    });
  });
}());
