// Injects the shared site header/nav into a page.
// basePath is the relative path back to the site root (e.g. '', '../../').
function renderNav(basePath) {
  var header = document.getElementById('site-header');
  if (!header) return;
  header.innerHTML =
    '<header class="site-header">' +
      '<a class="site-title" href="' + basePath + 'index.html">Python Learning Hub</a>' +
      '<nav class="site-nav">' +
        '<a href="' + basePath + 'index.html">Home</a>' +
        '<a href="' + basePath + 'courses/python-fundamentals/index.html">Fundamentals</a>' +
        '<a href="' + basePath + 'courses/intermediate-python/index.html">Intermediate</a>' +
        '<a href="' + basePath + 'courses/python-expert/index.html">Expert</a>' +
      '</nav>' +
    '</header>';
}
