// Rawelier · the ring demo on the home page: pick a ring, drag across the picture. Nothing is sent anywhere.
(function () {
  var scene = document.querySelector(".scene");
  if (!scene) return;
  var img = scene.querySelector(".img"), layers = scene.querySelectorAll(".m1,.m2,.m3");
  var read = scene.querySelector(".read"), rings = Array.prototype.slice.call(document.querySelectorAll(".ring"));
  var values = {}, current = rings[0].dataset.tool, R = 24, LEN = 2 * Math.PI * R;
  rings.forEach(function (r) { values[r.dataset.tool] = 0; });

  function paint() {
    var e = values.exposure || 0, c = values.contrast || 0, s = values.saturation || 0;
    var f = "brightness(" + Math.pow(2, e / 60).toFixed(3) + ") contrast(" + (1 + c / 160).toFixed(3) + ") saturate(" + (1 + s / 100).toFixed(3) + ")";
    img.style.filter = f;
    layers.forEach(function (l) { l.style.filter = f; });
    rings.forEach(function (r) {
      var v = values[r.dataset.tool], arc = r.querySelector(".arc");
      var d = Math.abs(v) / 100 * LEN / 2;
      arc.setAttribute("stroke-dasharray", d.toFixed(2) + " " + LEN.toFixed(2));
      // the arc grows clockwise from the top for a positive value and anticlockwise for a negative one
      arc.setAttribute("stroke-dashoffset", v >= 0 ? "0" : d.toFixed(2));
      arc.style.visibility = Math.round(v) === 0 ? "hidden" : "visible";
      r.setAttribute("aria-pressed", r.dataset.tool === current ? "true" : "false");
    });
    var name = rings.filter(function (r) { return r.dataset.tool === current; })[0].dataset.name, v = Math.round(values[current]);
    read.innerHTML = name + "<span>" + (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + "</span>";
    scene.setAttribute("aria-valuenow", v);
    scene.setAttribute("aria-valuetext", name + " " + v);
  }
  function set(v) { values[current] = Math.max(-100, Math.min(100, v)); scene.classList.add("used"); paint(); }

  rings.forEach(function (r) { r.addEventListener("click", function () { current = r.dataset.tool; paint(); }); });
  var start = null;
  scene.addEventListener("pointerdown", function (ev) { start = { x: ev.clientX, v: values[current] }; scene.setPointerCapture(ev.pointerId); });
  scene.addEventListener("pointermove", function (ev) { if (start) set(start.v + (ev.clientX - start.x) / scene.clientWidth * 200); });
  ["pointerup", "pointercancel"].forEach(function (n) { scene.addEventListener(n, function () { start = null; }); });
  scene.addEventListener("keydown", function (ev) {
    var step = ev.shiftKey ? 10 : 2;
    if (ev.key === "ArrowRight" || ev.key === "ArrowUp") { set(values[current] + step); ev.preventDefault(); }
    if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") { set(values[current] - step); ev.preventDefault(); }
    if (ev.key === "Home") { set(0); ev.preventDefault(); }
  });
  var reset = document.querySelector(".reset");
  if (reset) reset.addEventListener("click", function () { Object.keys(values).forEach(function (k) { values[k] = 0; }); paint(); });
  paint();
})();
