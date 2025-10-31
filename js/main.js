// main.js
import {
  initGsapAuto,
  depthParallaxLayer,
  magneticGrid,
  physicsReveal,
  inertiaCursor,
  velocityParallax,
  floatPhysics,
  scrollProgressBar
} from "./gsapUtils.js";

window.addEventListener("load", () => {
  // Respect prefers-reduced-motion: disable heavy motion if user asks
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    // still run lightweight auto-animates (fade-ins only) by calling initGsapAuto with minimal config
    initGsapAuto({ /* you can modify the engine to accept options; fallback: just init */ });
    return;
  }

  // initialize the main data-driven engine
  initGsapAuto();

  // physics + depth + grid
  depthParallaxLayer();    // enables [data-depth] layers
  magneticGrid();          // magnet-grid interaction
  physicsReveal();         // physics reveal for [data-physics-reveal] or physics-reveal preset

  // additional physics features
  inertiaCursor("[data-cursor-dot]"); // inertia cursor (uses the data-cursor-dot/outline elements if present)
  velocityParallax("[data-velocity-parallax]"); // optional: elements with data-velocity-parallax
  floatPhysics(".float-physics"); // advanced floating
  scrollProgressBar("[data-scroll-progress]"); // top progress bar
});
