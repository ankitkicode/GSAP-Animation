// ✅ gsapUtils.js — GSAP Motion Framework v5.0 (Extended)
import { gsap } from "https://cdn.skypack.dev/gsap@3.12.2";
import { ScrollTrigger } from "https://cdn.skypack.dev/gsap/ScrollTrigger";
import { SplitText } from "https://cdn.skypack.dev/gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/*---------------------------------
 🔹 Core Auto Detection & Parsing
----------------------------------*/
export function initGsapAuto() {
  const elements = document.querySelectorAll(".gsap-animate");

  elements.forEach((el) => {
    const config = parseAnimateData(el.dataset.animate || "");
    const scroll = el.dataset.scroll === "true";

    const base = {
      opacity: config.opacity ?? 0,
      y: config.y ?? 0,
      x: config.x ?? 0,
      scale: config.scale ?? 1,
      rotate: config.rotate ?? 0,
    };

    const target = {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      rotate: 0,
      duration: config.duration ?? 1,
      delay: config.delay ?? 0,
      ease: config.ease ?? "power3.out",
      stagger: config.stagger ?? 0,
    };

    if (scroll) {
      gsap.from(el, {
        ...base,
        scrollTrigger: {
          trigger: el,
          start: config.start || "top 85%",
          toggleActions: "play none none reverse",
        },
        ...target,
      });
    } else {
      gsap.fromTo(el, base, target);
    }
  });

  // Built-in micro interactions
  magneticHover(".magnetic");
  tiltCard(".tilt-card");
  clickPulse(".click-pulse");
  floatItem(".floaty");
  glowOnHover(".glow");
  bounceOnHover(".bounce");
  cursorFollow(".cursor");

  // New advanced ones
  scrollProgressBar("[data-scroll-progress]");
  parallaxScroll("[data-parallax]");
  maskReveal("[data-mask-reveal]");
  highlightText("[data-highlight-text]");
  blurReveal("[data-blur-reveal]");
  hover3D(".hover-3d");
  rippleOnClick(".ripple");
}

/*---------------------------------
 🧠 Data Parser: "fade-up, delay:0.3"
----------------------------------*/
function parseAnimateData(str) {
  const parts = str.split(",").map((p) => p.trim());
  const cfg = {};
  parts.forEach((p) => {
    if (p.includes(":")) {
      const [key, val] = p.split(":").map((v) => v.trim());
      cfg[key] = parseValue(val);
    } else {
      if (p === "fade") cfg.opacity = 0;
      if (p === "fade-up") cfg.y = 50;
      if (p === "fade-down") cfg.y = -50;
      if (p === "slide-left") cfg.x = 80;
      if (p === "slide-right") cfg.x = -80;
      if (p === "scale-in") cfg.scale = 0.8;
      if (p === "rotate-in") cfg.rotate = -15;
      if (p === "blur-in") cfg.filter = "blur(10px)";
    }
  });
  return cfg;
}
function parseValue(val) {
  if (val === "true") return true;
  if (val === "false") return false;
  if (!isNaN(parseFloat(val))) return parseFloat(val);
  return val;
}

/*---------------------------------
 🎯 Micro Interactions
----------------------------------*/
export function magneticHover(selector, strength = 40) {
  document.querySelectorAll(selector).forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x / strength, y: y / strength, duration: 0.3, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", () =>
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" })
    );
  });
}

export function tiltCard(selector) {
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * 10;
      const rotateY = ((x - rect.width / 2) / rect.width) * 10;
      gsap.to(card, {
        rotateX: -rotateX,
        rotateY: rotateY,
        transformPerspective: 800,
        transformOrigin: "center",
        ease: "power2.out",
        duration: 0.3,
      });
    });
    card.addEventListener("mouseleave", () =>
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "elastic.out(1,0.3)" })
    );
  });
}

export function clickPulse(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener("click", () =>
      gsap.fromTo(el, { scale: 1 }, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 })
    );
  });
}

export function floatItem(selector, range = 15, duration = 3) {
  gsap.to(selector, {
    y: `random(-${range}, ${range})`,
    x: `random(-${range}, ${range})`,
    duration,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
}

export function glowOnHover(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener("mouseenter", () =>
      gsap.to(el, { boxShadow: "0 0 25px #6366f1", duration: 0.4 })
    );
    el.addEventListener("mouseleave", () =>
      gsap.to(el, { boxShadow: "0 0 0px transparent", duration: 0.4 })
    );
  });
}

export function bounceOnHover(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener("mouseenter", () =>
      gsap.fromTo(el, { y: -5 }, { y: 0, duration: 0.6, ease: "bounce.out" })
    );
  });
}

export function cursorFollow(selector = ".cursor") {
  const cursor = document.querySelector(selector);
  if (!cursor) return;
  document.addEventListener("mousemove", (e) =>
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.2, ease: "power2.out" })
  );
}

/*---------------------------------
 🧩 New Advanced Interactions
----------------------------------*/

// Scroll progress bar
export function scrollProgressBar(selector) {
  const bar = document.querySelector(selector);
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const scrollPercent =
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) || 0;
    gsap.to(bar, { scaleX: scrollPercent, duration: 0.2, ease: "none" });
  });
}

// Parallax scroll
export function parallaxScroll(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || 0.3);
    gsap.to(el, {
      yPercent: 30 * speed,
      ease: "none",
      scrollTrigger: { trigger: el, scrub: true },
    });
  });
}

// Mask reveal
export function maskReveal(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    const img = el.querySelector("img");
    if (!img) return;
    gsap.set(el, { clipPath: "inset(0 100% 0 0)" });
    gsap.to(el, {
      clipPath: "inset(0 0% 0 0)",
      duration: 1.4,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });
}

// Highlight text
export function highlightText(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    const baseColor = el.dataset.baseColor || "#666";
    const highlightColor = el.dataset.highlightText || "#fff";
    const split = new SplitText(el, { type: "words" });
    gsap.set(split.words, { color: baseColor });
    gsap.to(split.words, {
      color: highlightColor,
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: "top 80%", scrub: true },
    });
  });
}

// Blur reveal on scroll
export function blurReveal(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, filter: "blur(20px)" },
      {
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      }
    );
  });
}

// Hover 3D transform
export function hover3D(selector, depth = 40) {
  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, {
        rotationY: (x / rect.width) * depth,
        rotationX: -(y / rect.height) * depth,
        transformPerspective: 800,
        ease: "power2.out",
        duration: 0.3,
      });
    });
    el.addEventListener("mouseleave", () =>
      gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "elastic.out(1,0.3)" })
    );
  });
}

// Ripple effect on click
export function rippleOnClick(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    el.style.position = "relative";
    el.style.overflow = "hidden";
    el.addEventListener("click", (e) => {
      const circle = document.createElement("span");
      const rect = el.getBoundingClientRect();
      const diameter = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - diameter / 2;
      const y = e.clientY - rect.top - diameter / 2;
      circle.style.position = "absolute";
      circle.style.borderRadius = "50%";
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
      circle.style.background = "rgba(255,255,255,0.3)";
      circle.style.transform = "scale(0)";
      circle.style.pointerEvents = "none";
      el.appendChild(circle);
      gsap.to(circle, { scale: 2, opacity: 0, duration: 0.6, onComplete: () => circle.remove() });
    });
  });
}

/*---------------------------------
 🧠 Physics-Based Motion Layer
----------------------------------*/

// Inertia Cursor (physics trail)
export function inertiaCursor(selector = ".cursor-physics") {
  const cursor = document.querySelector(selector);
  if (!cursor) return;

  let pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let target = { x: pos.x, y: pos.y };

  gsap.set(cursor, { xPercent: -50, yPercent: -50 });

  window.addEventListener("mousemove", (e) => {
    target.x = e.clientX;
    target.y = e.clientY;
  });

  gsap.ticker.add(() => {
    pos.x += (target.x - pos.x) * 0.15;
    pos.y += (target.y - pos.y) * 0.15;
    gsap.set(cursor, { x: pos.x, y: pos.y });
  });
}

// Scroll velocity parallax
export function velocityParallax(selector) {
  const els = gsap.utils.toArray(selector);
  let lastY = window.scrollY;
  let velocity = 0;

  window.addEventListener("scroll", () => {
    const newY = window.scrollY;
    velocity = newY - lastY;
    lastY = newY;

    els.forEach((el) => {
      const factor = parseFloat(el.dataset.velocityParallax) || 0.3;
      gsap.to(el, {
        y: `+=${velocity * factor}`,
        duration: 0.5,
        ease: "power3.out",
      });
    });
  });
}

// Magnetic grid hover (repulsion physics)
export function magneticGrid(selector = ".magnet-grid") {
  document.querySelectorAll(selector).forEach((grid) => {
    const items = grid.querySelectorAll(".magnet-item");
    grid.addEventListener("mousemove", (e) => {
      const rect = grid.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      items.forEach((item) => {
        const iRect = item.getBoundingClientRect();
        const ix = iRect.left + iRect.width / 2 - rect.left;
        const iy = iRect.top + iRect.height / 2 - rect.top;
        const dx = mx - ix;
        const dy = my - iy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const force = Math.max(0, 100 - dist) / 100;
        gsap.to(item, {
          x: -dx * force * 0.3,
          y: -dy * force * 0.3,
          duration: 0.4,
          ease: "power3.out",
        });
      });
    });
    grid.addEventListener("mouseleave", () =>
      gsap.to(items, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" })
    );
  });
}

// Float with inertia
export function floatPhysics(selector = ".float-physics") {
  document.querySelectorAll(selector).forEach((el) => {
    let vx = 0,
      vy = 0,
      x = 0,
      y = 0;
    const friction = 0.98;
    const range = 15;

    function animate() {
      vx += (Math.random() - 0.5) * 0.5;
      vy += (Math.random() - 0.5) * 0.5;
      vx *= friction;
      vy *= friction;
      x += vx;
      y += vy;
      x = Math.max(-range, Math.min(range, x));
      y = Math.max(-range, Math.min(range, y));
      gsap.set(el, { x, y });
      requestAnimationFrame(animate);
    }
    animate();
  });
}

// True depth parallax (multi-layer, scroll + mouse)
export function depthParallaxLayer(selector = "[data-depth]") {
  const layers = gsap.utils.toArray(selector);

  window.addEventListener("mousemove", (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth) || 0.5;
      const dx = (e.clientX - cx) * depth * 0.05;
      const dy = (e.clientY - cy) * depth * 0.05;
      gsap.to(layer, { x: dx, y: dy, duration: 0.5, ease: "power2.out" });
    });
  });

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth) || 0.5;
      gsap.to(layer, {
        y: scrollY * depth * 0.2,
        duration: 1,
        ease: "none",
      });
    });
  });
}

// Physics-based reveal (spring-in)
export function physicsReveal(selector = "[data-physics-reveal]") {
  document.querySelectorAll(selector).forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 100,
      duration: 1.2,
      ease: "elastic.out(1, 0.4)",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });
}
