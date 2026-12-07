(function () {
  var stage = document.querySelector("[data-stage]");
  if (stage) {
    var frames = Array.prototype.slice.call(stage.querySelectorAll("img"));
    var index = 0;
    var prev = document.querySelector("[data-prev]");
    var next = document.querySelector("[data-next]");

    function show(nextIndex) {
      index = (nextIndex + frames.length) % frames.length;
      frames.forEach(function (frame, frameIndex) {
        frame.hidden = frameIndex !== index;
      });
    }

    show(0);
    if (prev) prev.addEventListener("click", function () { show(index - 1); });
    if (next) next.addEventListener("click", function () { show(index + 1); });
  }

  var reel = document.querySelector(".reel");
  if (reel) {
    var dragging = false;
    var startX = 0;
    var startScroll = 0;

    reel.addEventListener("pointerdown", function (event) {
      if (event.pointerType !== "mouse") return;
      dragging = true;
      startX = event.clientX;
      startScroll = reel.scrollLeft;
      reel.classList.add("is-drag");
      reel.setPointerCapture(event.pointerId);
    });
    reel.addEventListener("pointermove", function (event) {
      if (!dragging) return;
      reel.scrollLeft = startScroll - (event.clientX - startX);
    });
    function endDrag() {
      dragging = false;
      reel.classList.remove("is-drag");
    }
    reel.addEventListener("pointerup", endDrag);
    reel.addEventListener("pointercancel", endDrag);
  }

  document.querySelectorAll(".tile").forEach(function (tile) {
    tile.addEventListener("click", function () {
      var on = !tile.classList.contains("is-on");
      document.querySelectorAll(".tile.is-on").forEach(function (other) {
        other.classList.remove("is-on");
      });
      tile.classList.toggle("is-on", on);
    });
  });

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
