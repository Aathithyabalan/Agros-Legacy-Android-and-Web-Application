// Small phones get the whole site a size smaller: the page is laid out a little wider than the screen and shrunk to
// fit, so text, buttons, gaps and screen heights all go down together. Pinch zoom still works.
(function () {
  var narrow = Math.min(window.screen.width, window.screen.height);
  var wide = narrow <= 340 ? 375 : narrow <= 400 ? 420 : 0;
  if (wide) document.querySelector('meta[name="viewport"]').setAttribute('content', 'width=' + wide);
})();
