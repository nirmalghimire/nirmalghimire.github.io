/* Nirmal Ghimire — gallery page
   Without this file the page shows every photo in a column, each with its caption.
   With it, the photos become a slideshow: one photo at a time, Previous and Next buttons,
   a thumbnail strip, left and right arrow keys, and swiping on touch screens.
   The slideshow plays in a loop. It pauses while the pointer or keyboard focus is on it, stops when the visitor
   picks a photo or presses Pause, and does not start on its own for visitors who have asked for reduced motion. */

(function () {
  'use strict';

  var gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;

  var slides = Array.prototype.slice.call(gallery.querySelectorAll('.slide'));
  var controls = gallery.querySelector('[data-gallery-controls]');
  var thumbStrip = gallery.querySelector('[data-thumbs]');
  var thumbs = Array.prototype.slice.call(gallery.querySelectorAll('[data-go]'));
  var count = gallery.querySelector('[data-count]');
  var prev = gallery.querySelector('[data-prev]');
  var next = gallery.querySelector('[data-next]');
  if (slides.length < 2 || !controls) return;

  var current = 0;

  var SECONDS = 5;          // how long each photo stays while playing
  var playButton = gallery.querySelector('[data-play]');
  var timer = null;
  var resting = false;      // pointer or keyboard focus is on the slideshow
  var playing = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function updatePlay() {
    var run = playing && !resting && !document.hidden;
    if (run && timer === null) timer = window.setInterval(function () { show(current + 1, false); }, SECONDS * 1000);
    if (!run && timer !== null) { window.clearInterval(timer); timer = null; }
    if (playButton) playButton.textContent = playing ? 'Pause' : 'Play';
    if (count) count.setAttribute('aria-live', playing ? 'off' : 'polite');   // do not announce every automatic change
  }
  function stop() { playing = false; updatePlay(); }

  function show(index, fromUser) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.hidden = i !== current;
      if (i === current) {
        // Photos after the first are fetched only when they are about to be shown.
        var img = slide.querySelector('img');
        if (img && img.getAttribute('loading') === 'lazy') img.setAttribute('loading', 'eager');
      }
    });
    thumbs.forEach(function (thumb, i) {
      if (i === current) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    if (count) count.textContent = 'Photo ' + (current + 1) + ' of ' + slides.length;
    if (fromUser && thumbs[current] && thumbs[current].scrollIntoView) {
      thumbs[current].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  prev.addEventListener('click', function () { stop(); show(current - 1, true); });
  next.addEventListener('click', function () { stop(); show(current + 1, true); });
  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () { stop(); show(i, true); });
  });

  gallery.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') { event.preventDefault(); stop(); show(current - 1, true); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); stop(); show(current + 1, true); }
  });

  // Swipe left or right on the photo.
  var startX = null;
  var stage = gallery.querySelector('.slides');
  stage.addEventListener('touchstart', function (event) { startX = event.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (event) {
    if (startX === null) return;
    var moved = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(moved) > 40) { stop(); show(current + (moved < 0 ? 1 : -1), true); }
  }, { passive: true });

  gallery.classList.add('is-live');
  controls.hidden = false;
  if (thumbStrip) thumbStrip.hidden = false;

  // A link such as gallery/#photo-3 opens on that photo.
  function fromAddress() {
    var wanted = window.location.hash.slice(1);
    var found = -1;
    slides.forEach(function (slide, i) { if (wanted && slide.id === wanted) found = i; });
    return found;
  }
  show(Math.max(fromAddress(), 0), false);
  window.addEventListener('hashchange', function () {
    var index = fromAddress();
    if (index !== -1) { stop(); show(index, false); }
  });

  if (fromAddress() !== -1) playing = false;      // a link to one photo stays on that photo
  if (playButton) playButton.addEventListener('click', function () { playing = !playing; updatePlay(); });
  gallery.addEventListener('mouseenter', function () { resting = true; updatePlay(); });
  gallery.addEventListener('mouseleave', function () { resting = false; updatePlay(); });
  gallery.addEventListener('focusin', function () { resting = true; updatePlay(); });
  gallery.addEventListener('focusout', function () { resting = false; updatePlay(); });
  document.addEventListener('visibilitychange', updatePlay);
  updatePlay();
})();
