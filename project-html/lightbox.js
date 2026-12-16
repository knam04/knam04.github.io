/* Lightbox for project pages.
   Clicking an image inside a ".project-media" block opens it larger in a modal,
   with that image's <figcaption> underneath. Close with the X button, the Esc key,
   or by clicking the dark background.

   Save this file as project-html/lightbox.js and add this line before </body>
   on every project page:
     <script src="lightbox.js"></script>
*/
(function () {
  var images = document.querySelectorAll('.project-media img');
  if (!images.length) return;

  // Build the modal once and reuse it
  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Enlarged image');
  dialog.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close enlarged image">&times;</button>' +
    '<figure class="lightbox-figure">' +
      '<img class="lightbox-img" alt="">' +
      '<figcaption class="lightbox-caption"></figcaption>' +
    '</figure>';
  document.body.appendChild(dialog);

  var bigImg = dialog.querySelector('.lightbox-img');
  var caption = dialog.querySelector('.lightbox-caption');
  var closeBtn = dialog.querySelector('.lightbox-close');
  var lastFocused = null;

  function open(img) {
    var fig = img.closest('figure');
    var cap = fig ? fig.querySelector('figcaption') : null;
    bigImg.src = img.currentSrc || img.src;
    bigImg.alt = img.alt;
    caption.textContent = cap ? cap.textContent.trim() : '';
    caption.hidden = !caption.textContent;
    lastFocused = document.activeElement;
    dialog.showModal();
  }

  images.forEach(function (img) {
    img.classList.add('zoomable');
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', (img.alt ? img.alt + '. ' : '') + 'Click to enlarge');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(img);
      }
    });
  });

  closeBtn.addEventListener('click', function () { dialog.close(); });

  // Clicking the dark area outside the picture closes it
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  // Return focus to the image that was opened
  dialog.addEventListener('close', function () {
    bigImg.removeAttribute('src');
    if (lastFocused) lastFocused.focus();
  });
})();