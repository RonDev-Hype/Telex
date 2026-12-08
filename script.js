(function () {
  var a = document.getElementById('dl'), h = location.hostname, p = location.pathname.split('/')[1];
  if (h.endsWith('.github.io')) {
    var repo = p || h;
    a.href = 'https://github.com/' + h.split('.')[0] + '/' + repo + '/releases/download/beta/telex.apk';
  }
})();
