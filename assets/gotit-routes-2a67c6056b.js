(() => {
  const owns = url => new RegExp("^/(?:gotit|app|admin|pricing|help|whats-new|changelog|watch|product/smart-(?:video|notes|reels|ppt))(?:/|$)", 'i').test(url.pathname);
  const initial = owns(location);
  const crosses = url => url.origin === location.origin && owns(url) !== initial;
  for (const method of ['pushState','replaceState']) {
    const original = history[method];
    history[method] = function(state,title,path) {
      if (path != null) {
        const url = new URL(path, location.href);
        if (crosses(url)) {
          if (method === 'replaceState') location.replace(url.href);
          else location.assign(url.href);
          return;
        }
      }
      return original.apply(this, arguments);
    };
  }
  addEventListener('popstate', () => { if (crosses(location)) location.reload(); });
  const entry = document.currentScript.dataset.entry;
  if (entry === 'fallback') {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/assets/' + (initial ? 'index-DJndqC3M.css' : 'index-FXw_GxXt.css');
    document.head.append(link);
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/assets/' + (initial ? 'index-CAP_Un7O.js' : 'index-Kylm1Nee.js');
    document.head.append(script);
  } else if ((entry === 'gotit') !== initial) {
    location.replace((initial ? '/gotit/' : '/') + '?_path=' + encodeURIComponent(location.pathname + location.search + location.hash));
  }
})();
