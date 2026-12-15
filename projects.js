// Project panels: stop a playing video when its panel is closed
document.querySelectorAll(".proj").forEach(function (panel) {
  panel.addEventListener("toggle", function () {
    if (panel.open) return;
    panel.querySelectorAll("iframe").forEach(function (f) { f.src = f.src; });
  });
});
