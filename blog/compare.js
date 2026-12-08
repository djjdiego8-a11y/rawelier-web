// Rawelier · before and after: drag across the photo (or use the arrow keys) to move the divider. No dependencies.
document.querySelectorAll(".compare").forEach(function (figure) {
  var frame = figure.querySelector(".compare-frame");
  var range = figure.querySelector("input");
  var dragging = false;
  function set(value) {
    value = Math.max(0, Math.min(100, value));
    figure.style.setProperty("--pos", value + "%");
    range.value = Math.round(value);
  }
  function follow(event) {
    var box = frame.getBoundingClientRect();
    set(((event.clientX - box.left) / box.width) * 100);
  }
  range.addEventListener("input", function () { set(Number(range.value)); });
  frame.addEventListener("pointerdown", function (event) {
    dragging = true;
    frame.setPointerCapture(event.pointerId);
    follow(event);
    range.focus({ preventScroll: true });
  });
  frame.addEventListener("pointermove", function (event) { if (dragging) follow(event); });
  frame.addEventListener("pointerup", function () { dragging = false; });
  frame.addEventListener("pointercancel", function () { dragging = false; });
});
