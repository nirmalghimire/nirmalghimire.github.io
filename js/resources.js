/* Nirmal Ghimire — course resource pages
   Every page reads completely without this file: all panels are then shown one after another.
   With it, each group becomes an explorer that shows one panel at a time.

   data-explorer="tabs"    numbered rails; arrow keys move between stops
   data-explorer="select"  diagrams and option groups; press a choice to show its detail
   data-asks               filter buttons that dim diagram parts not matching a question */

(function () {
  'use strict';

  function toArray(list) { return Array.prototype.slice.call(list); }

  toArray(document.querySelectorAll('[data-explorer]')).forEach(function (root) {
    var mode = root.getAttribute('data-explorer');
    var picks = toArray(root.querySelectorAll('[data-pick]'));
    var panels = picks.map(function (pick) {
      return document.getElementById(pick.getAttribute('href').slice(1));
    });
    if (!picks.length || panels.some(function (p) { return !p; })) return;

    var selectedAttr = mode === 'tabs' ? 'aria-selected' : 'aria-pressed';

    if (mode === 'tabs') {
      var list = root.querySelector('[data-picks]');
      if (list) list.setAttribute('role', 'tablist');
    }

    picks.forEach(function (pick, i) {
      var panel = panels[i];
      if (!pick.id) pick.id = panel.id + '-pick';
      pick.setAttribute('aria-controls', panel.id);
      if (mode === 'tabs') {
        pick.setAttribute('role', 'tab');
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', pick.id);
        panel.tabIndex = 0;
      } else {
        pick.setAttribute('role', 'button');
      }
    });

    // In a diagram the detail sits below the boxes, so bring it into view if it is off screen.
    function reveal(panel) {
      var box = panel.getBoundingClientRect();
      if (box.top >= 0 && box.bottom <= window.innerHeight) return;
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
    }

    function select(index, moveFocus) {
      picks.forEach(function (pick, i) {
        var on = i === index;
        pick.setAttribute(selectedAttr, on ? 'true' : 'false');
        if (mode === 'tabs') pick.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      if (moveFocus) picks[index].focus();
    }

    picks.forEach(function (pick, i) {
      pick.addEventListener('click', function (event) {
        event.preventDefault();
        select(i, false);
        if (mode !== 'tabs') reveal(panels[i]);
      });
      pick.addEventListener('keydown', function (event) {
        var key = event.key;
        if (mode !== 'tabs') {
          if (key === ' ' || key === 'Spacebar') { event.preventDefault(); select(i, false); }
          return;
        }
        var next = null;
        if (key === 'ArrowRight' || key === 'ArrowDown') next = (i + 1) % picks.length;
        else if (key === 'ArrowLeft' || key === 'ArrowUp') next = (i - 1 + picks.length) % picks.length;
        else if (key === 'Home') next = 0;
        else if (key === 'End') next = picks.length - 1;
        else if (key === ' ' || key === 'Spacebar') next = i;
        if (next !== null) { event.preventDefault(); select(next, true); }
      });
    });

    // A link such as page#lau opens that panel directly.
    var start = 0;
    var wanted = window.location.hash.slice(1);
    panels.forEach(function (panel, i) { if (wanted && panel.id === wanted) start = i; });
    select(start, false);
  });

  toArray(document.querySelectorAll('[data-asks]')).forEach(function (group) {
    var scope = document.getElementById(group.getAttribute('data-asks'));
    if (!scope) return;
    var buttons = toArray(group.querySelectorAll('button[data-ask]'));
    var parts = toArray(scope.querySelectorAll('[data-answers]'));

    function apply(ask) {
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', button.getAttribute('data-ask') === ask ? 'true' : 'false');
      });
      parts.forEach(function (part) {
        var answers = part.getAttribute('data-answers').split(' ');
        part.classList.toggle('is-dim', ask !== 'all' && answers.indexOf(ask) === -1);
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () { apply(button.getAttribute('data-ask')); });
    });

    group.hidden = false;
    apply('all');
  });
})();
