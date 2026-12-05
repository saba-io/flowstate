"use strict";
(() => {
  const touch = navigator.maxTouchPoints > 0 || matchMedia("(any-pointer: coarse)").matches;
  document.documentElement.dataset.fluidMode = touch ? "touch" : "desktop";
  const script = document.createElement("script");
  script.src = new URL(touch ? "lively-fluid-touch.js" : "lively-fluid.js", document.currentScript.src).href;
  document.head.appendChild(script);
})();
