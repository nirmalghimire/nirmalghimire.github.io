/* Nirmal Ghimire — blog page
   Shows the newest posts from the Blogger feed in place of the list written in the page.
   If the feed cannot be reached, the list in the page stays as written. */

(function () {
  'use strict';

  var list = document.querySelector('[data-post-list]');
  if (!list) return;
  var feedUrl = list.getAttribute('data-blog-feed');
  if (!feedUrl) return;

  var blogHost = feedUrl.replace(/^https?:\/\//, '').split('/')[0];
  var wanted = parseInt(list.getAttribute('data-blog-count'), 10) || 25;

  function hostOf(url) {
    return String(url || '').replace(/^https?:\/\//, '').split('/')[0];
  }

  function formatDate(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function buildItem(post) {
    var li = document.createElement('li');
    li.className = 'work__item';
    var meta = document.createElement('div');
    meta.className = 'work__meta';
    meta.textContent = post.date;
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
    body.appendChild(title);
    li.appendChild(meta);
    li.appendChild(body);
    return li;
  }

  var callbackName = 'ngBlogPosts' + Date.now();

  window[callbackName] = function (data) {
    try {
      var entries = (data && data.feed && data.feed.entry) || [];
      var posts = [];
      entries.forEach(function (entry) {
        if (posts.length >= wanted) return;
        var link = (entry.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
        var url = link && link.href;
        var title = entry.title && entry.title.$t;
        var date = formatDate(entry.published && entry.published.$t);
        if (!url || !title || !date) return;
        if (hostOf(url) !== blogHost) return;                    // only links to the blog itself
        posts.push({ url: url.replace(/^http:\/\//, 'https://'), title: title, date: date });
      });

      // Replace the written list only when the feed returned at least as many posts as the page already shows,
      // so a partial or empty answer never shortens the list.
      if (posts.length < list.children.length) return;
      while (list.firstChild) list.removeChild(list.firstChild);
      posts.forEach(function (post) { list.appendChild(buildItem(post)); });
    } finally {
      delete window[callbackName];
    }
  };

  var script = document.createElement('script');
  script.src = feedUrl + '?alt=json-in-script&max-results=' + wanted + '&callback=' + callbackName;
  script.async = true;
  script.onerror = function () { delete window[callbackName]; };
  document.head.appendChild(script);
})();
