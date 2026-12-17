// Rawelier · home page: drag across the photograph, as in the app, to go from the RAW to the developed picture. Nothing is sent anywhere.
(function () {
  var box = document.querySelector(".reveal");
  if (!box) return;
  var input = box.querySelector("input"), arc = box.querySelector(".arc"), read = box.querySelector(".dial b");
  var LEN = 2 * Math.PI * 36, HOME = 36, pos = HOME, start = null, frame = 0;

  // The number and the arc say how much of the frame is developed.
  function paint(p) {
    pos = Math.max(0, Math.min(100, p));
    var done = 100 - pos;
    box.style.setProperty("--pos", pos.toFixed(2));
    arc.setAttribute("stroke-dasharray", (done / 100 * LEN).toFixed(1) + " " + LEN.toFixed(1));
    read.textContent = Math.round(done);
    input.value = Math.round(done);
  }
  function stop() { cancelAnimationFrame(frame); }

  box.addEventListener("pointerdown", function (e) { stop(); start = { x: e.clientX, p: pos }; box.setPointerCapture(e.pointerId); });
  box.addEventListener("pointermove", function (e) { if (start) paint(start.p + (e.clientX - start.x) / box.clientWidth * 100); });
  ["pointerup", "pointercancel"].forEach(function (n) { box.addEventListener(n, function () { start = null; }); });
  input.addEventListener("input", function () { stop(); paint(100 - Number(input.value)); });
  paint(HOME);

  // Once, on arrival: the photograph develops from the edge to where the path opens.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) return;
  var photos = Array.prototype.slice.call(box.querySelectorAll("img"));
  Promise.all(photos.map(function (i) { return i.decode ? i.decode().catch(function () {}) : null; })).then(function () {
    if (start || pos !== HOME) return;
    var t0 = performance.now(), from = 86, time = 1500;
    (function step(now) {
      var t = Math.max(0, Math.min(1, (now - t0) / time)), e = 1 - Math.pow(1 - t, 4);
      paint(from + (HOME - from) * e);
      if (t < 1) frame = requestAnimationFrame(step);
    })(t0);
  });
})();
