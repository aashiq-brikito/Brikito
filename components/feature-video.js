/* BRIKITO FEATURE VIDEOS
   - Shows a "Video coming soon" cover when a video file is not uploaded yet.
   - Runs the homepage tabbed player (switches between the 4 feature videos). */
(function () {
  function watch(player) {
    var video = player.querySelector('video');
    if (!video) return;
    var src = video.getAttribute('src') || '';
    function missing() { player.classList.add('is-missing'); }
    function found() { player.classList.remove('is-missing'); }
    if (!src) { missing(); return; }
    player.classList.remove('is-missing');
    video.onerror = missing;
    video.onloadedmetadata = found;
    // A missing file can fail before a normal error event fires.
    clearTimeout(player._fvTimer);
    player._fvTimer = setTimeout(function () {
      if (video.readyState === 0 && video.networkState === 3) missing();
    }, 1800);
  }

  function setupTabs(group) {
    var player = document.getElementById(group.getAttribute('data-fv-player'));
    if (!player) return;
    var video = player.querySelector('video');
    var title = player.querySelector('.fv-soon-title');
    var link = document.querySelector('[data-fv-link="' + player.id + '"]');
    var tabs = group.querySelectorAll('.fv-tab');

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      video.pause();
      video.setAttribute('src', tab.getAttribute('data-src'));
      if (tab.getAttribute('data-poster')) video.setAttribute('poster', tab.getAttribute('data-poster'));
      else video.removeAttribute('poster');
      video.setAttribute('aria-label', tab.getAttribute('data-name') + ' feature video');
      video.load();
      if (title) title.textContent = 'How ' + tab.getAttribute('data-name') + ' works';
      if (link) {
        link.setAttribute('href', tab.getAttribute('data-page'));
        var label = link.querySelector('[data-fv-link-name]');
        if (label) label.textContent = tab.getAttribute('data-name');
      }
      watch(player);
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  }

  function init() {
    document.querySelectorAll('[data-fv-tabs]').forEach(setupTabs);
    document.querySelectorAll('.fv-player').forEach(watch);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
