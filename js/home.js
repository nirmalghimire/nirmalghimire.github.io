/* Nirmal Ghimire — homepage behavior
   1. Filter buttons for the "Recent work" list, when the page has them.
   2. Optional: show the newest posts from the Blogger feed in place of the blog items written in the page.
   3. Gallery preview: the photos change in a loop.
   The page is complete without this file; it only adds the behaviors above. */

(function () {
  'use strict';

  var list = document.querySelector('[data-work-list]');
  var filterGroup = document.querySelector('.filters');
  var status = document.querySelector('[data-work-status]');
  if (!list) return;

  var buttons = filterGroup ? Array.prototype.slice.call(filterGroup.querySelectorAll('button[data-filter]')) : [];
  var current = 'all';

  function items() {
    return Array.prototype.slice.call(list.querySelectorAll('.work__item'));
  }

  // Show the items that match the chosen filter and set the first one shown as the lead item.
  function applyFilter(announce) {
    var shown = 0;
    items().forEach(function (item) {
      var match = current === 'all' || item.getAttribute('data-kind') === current;
      item.hidden = !match;
      item.classList.toggle('is-lead', match && shown === 0);
      if (match) shown += 1;
    });
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-filter') === current ? 'true' : 'false');
    });
    if (announce && status) {
      status.textContent = 'Showing ' + shown + (shown === 1 ? ' item' : ' items');
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      current = button.getAttribute('data-filter');
      applyFilter(true);
    });
  });

  if (filterGroup) filterGroup.hidden = false;
  applyFilter(false);

  /* ---------- Newest blog posts from Blogger ---------- */

  var feedUrl = list.getAttribute('data-blog-feed');
  if (!feedUrl) return;

  var blogHost = feedUrl.replace(/^https?:\/\//, '').split('/')[0];
  var wanted = parseInt(list.getAttribute('data-blog-count'), 10) || 2;

  // Compare addresses without "http://" or "https://" and without a trailing slash.
  function bare(url) {
    return String(url || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
  }

  function formatDate(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function buildItem(post) {
    var li = document.createElement('li');
    li.className = 'work__item';
    li.setAttribute('data-kind', 'blog');

    var meta = document.createElement('div');
    meta.className = 'work__meta';
    meta.appendChild(document.createTextNode(post.date));
    meta.appendChild(document.createElement('br'));
    var label = document.createElement('i');
    label.textContent = 'Blog';
    meta.appendChild(label);

    var body = document.createElement('div');
    body.className = 'work__body';
    var title = document.createElement('a');
    title.className = 'work__title';
    title.href = post.url;
    title.target = '_blank';
    title.rel = 'noopener noreferrer';
    title.textContent = post.title;
    var note = document.createElement('span');
    note.className = 'visually-hidden';
    note.textContent = ' (opens in a new tab)';
    title.appendChild(note);
    var venue = document.createElement('span');
    venue.className = 'work__venue';
    venue.textContent = 'Blog post';
    body.appendChild(title);
    body.appendChild(venue);

    li.appendChild(meta);
    li.appendChild(body);
    return li;
  }

  var callbackName = 'ngBlogFeed' + Date.now();

  window[callbackName] = function (data) {
    try {
      var entries = (data && data.feed && data.feed.entry) || [];

      // Posts already shown as the "plain-language version" of an article are not repeated.
      var paired = Array.prototype.map.call(list.querySelectorAll('.work__pair a'), function (a) {
        return bare(a.getAttribute('href'));
      });

      var posts = [];
      entries.forEach(function (entry) {
        if (posts.length >= wanted) return;
        var link = (entry.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
        var url = link && link.href;
        var title = entry.title && entry.title.$t;
        var date = formatDate(entry.published && entry.published.$t);
        if (!url || !title || !date) return;
        if (bare(url).split('/')[0] !== blogHost) return;      // only links to the blog itself
        if (paired.indexOf(bare(url)) !== -1) return;
        posts.push({ url: url.replace(/^http:\/\//, 'https://'), title: title, date: date });
      });

      var existing = Array.prototype.slice.call(list.querySelectorAll('.work__item[data-kind="blog"]'));
      if (!posts.length || !existing.length) return;           // keep the page as written

      var anchor = existing[0];
      posts.forEach(function (post) { list.insertBefore(buildItem(post), anchor); });
      existing.forEach(function (item) { list.removeChild(item); });
      applyFilter(false);
    } finally {
      delete window[callbackName];
    }
  };

  var script = document.createElement('script');
  script.src = feedUrl + '?alt=json-in-script&max-results=10&callback=' + callbackName;
  script.async = true;
  script.onerror = function () { delete window[callbackName]; };   // feed unreachable: keep the page as written
  document.head.appendChild(script);
})();

/* ---------- Gallery preview: photos change in a loop ---------- */

(function () {
  'use strict';

  var frame = document.querySelector('[data-rotate]');
  if (!frame) return;
  var link = frame.querySelector('.glimpse__photo');
  var shown = link && link.querySelector('img');
  var toggle = frame.querySelector('[data-rotate-toggle]');
  if (!shown) return;

  var photos = [{ src: shown.getAttribute('src'), alt: shown.getAttribute('alt') }];
  Array.prototype.forEach.call(frame.querySelectorAll('[data-rotate-list] li'), function (li) {
    var src = li.getAttribute('data-src');
    if (src) photos.push({ src: src, alt: li.getAttribute('data-alt') || '' });
  });
  if (photos.length < 2) return;

  var SECONDS = 4;          // how long each photo stays
  var index = 0;
  var timer = null;
  var hovering = false;
  var stopped = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Load the next photo first, then fade it in over the current one.
  function advance() {
    var next = photos[(index + 1) % photos.length];
    var img = new Image();
    img.onload = function () {
      if (timer === null) return;                 // paused while the photo was loading
      img.alt = next.alt;
      img.width = 300;
      img.height = 200;
      img.className = 'is-out';
      link.appendChild(img);
      void img.offsetWidth;                       // let the browser register the starting state
      img.className = '';
      var old = shown;
      shown = img;
      index = (index + 1) % photos.length;
      window.setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 800);
    };
    img.onerror = function () { index = (index + 1) % photos.length; };   // skip a photo that will not load
    img.src = next.src;
  }

  function update() {
    var run = !stopped && !hovering && !document.hidden;
    if (run && timer === null) timer = window.setInterval(advance, SECONDS * 1000);
    if (!run && timer !== null) { window.clearInterval(timer); timer = null; }
    if (toggle) toggle.textContent = stopped ? 'Play photos' : 'Pause photos';
  }

  frame.addEventListener('mouseenter', function () { hovering = true; update(); });
  frame.addEventListener('mouseleave', function () { hovering = false; update(); });
  frame.addEventListener('focusin', function () { hovering = true; update(); });
  frame.addEventListener('focusout', function () { hovering = false; update(); });
  document.addEventListener('visibilitychange', update);
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () { stopped = !stopped; update(); });
  }
  update();
})();
