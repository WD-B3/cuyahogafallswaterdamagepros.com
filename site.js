(function () {
  var b = document.querySelector('.mbtn'), m = document.getElementById('mnav');
  if (b && m) {
    b.addEventListener('click', function () {
      var o = m.classList.toggle('open');
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }
  var dds = document.querySelectorAll('.dd-btn');
  for (var i = 0; i < dds.length; i++) {
    dds[i].addEventListener('click', function (e) {
      var d = e.currentTarget.parentNode, o = d.classList.toggle('open');
      e.currentTarget.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var open = document.querySelectorAll('.dd.open');
      for (var j = 0; j < open.length; j++) open[j].classList.remove('open');
      if (m) m.classList.remove('open');
      if (b) b.setAttribute('aria-expanded', 'false');
    }
  });
})();
