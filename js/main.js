
/* ===== EDIT YOUR DETAILS HERE ===== */

const PHONE = "+910000000000";

const BRANCHES = [
  {
    imgs: [
      "assets/branch1.jpg",
      "assets/branches image 1.1.png",
      "assets/branches image 1.2.png",
      "assets/branches image 1.3.png"
    ],
    name: "OM GYM CORE FITNESS",
    text: "Located in Antrolikar Nagar, Hotgi Road, Solapur, this branch offers a comfortable and well-equipped space for strength training, cardio and everyday fitness.",
    phone: 9823679393,
    map: "https://maps.app.goo.gl/7Vq64jNAXhDGdw9y7"
  },

  {
    imgs: [
      "assets/branch2.jpg",
      "assets/branches image 2.1.png",
      "assets/branches image 2.2.png",
      "assets/branches image 2.3.png"
    ],
    name: "OM GYM POWER FITNESS",
    text: "Located in Gandhi Nagar, Akkalkot road, solapur. this branch offers power fitness training.",
    phone: 9158493434,
    map: "https://maps.app.goo.gl/3BmX8pFSUwzFa8aAA"
  },

  {
    imgs: [
      "assets/branch3.jpg",
      "assets/branches image 3.1.png",
      "assets/branches image 3.2.png",
      "assets/branches image 3.3.png"
    ],
    name: "OM GYM ELITE FITNESS",
    text: "Located in Opp. Dmart, Jule Solapur, this branch offers a comfortable and well-equipped space for traing.",
    phone: 7208579393,
    map: "https://maps.app.goo.gl/awMcpGsn5xcZBGPSA"
  }
];

/* ================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

$(".stack").innerHTML = BRANCHES.map((b, i) => `
  <article class="branch" style="--i:${i}">
    <div class="branch__inner">

      <div class="gallery" data-branch="${i}" data-index="0">
        <img class="gallery__main" src="${b.imgs[0]}" alt="Inside ${b.name}">

        <button type="button" class="gallery__btn gallery__btn--prev"
          data-step="-1" aria-label="Previous photo">‹</button>

        <button type="button" class="gallery__btn gallery__btn--next"
          data-step="1" aria-label="Next photo">›</button>

        <span class="gallery__count">1 / ${b.imgs.length}</span>
      </div>

      <div class="branch__info">
        <small>Branch 0${i + 1}</small>
        <h3>${b.name}</h3>
        <p>${b.text}</p>

      <div class="actions">
        <a class="btn" href="tel:${b.phone}">
          <img src="assets/phone.svg" alt="" class="btn__icon">
          Contact us
         </a>

          <a class="btn" href="${b.map}" target="_blank" rel="noopener">
            <img src="assets/NavigationArrow.svg" alt="" class="btn__icon">
            Location
          </a>
         </div>
      </div>

      <span class="branch__dim"></span>

    </div>
  </article>
`).join("");

$(".stack").addEventListener("click", e => {
  const btn = e.target.closest("[data-step]");
  if (!btn) return;

  const gallery = btn.closest(".gallery");
  const imgs = BRANCHES[gallery.dataset.branch].imgs;

  const index =
    (+gallery.dataset.index + +btn.dataset.step + imgs.length) % imgs.length;

  gallery.dataset.index = index;

  $(".gallery__main", gallery).src = imgs[index];

  $(".gallery__count", gallery).textContent =
    `${index + 1} / ${imgs.length}`;
});


$(".stack").addEventListener("click", e => {
  const btn = e.target.closest("[data-step]");
  if (!btn) return;
  const gallery = btn.closest(".gallery");
  const imgs = BRANCHES[gallery.dataset.branch].imgs;
  const index = (+gallery.dataset.index + +btn.dataset.step + imgs.length) % imgs.length;
  gallery.dataset.index = index;
  $(".gallery__main", gallery).src = imgs[index];
  $(".gallery__count", gallery).textContent = `${index + 1} / ${imgs.length}`;
});

/* Header: solid after scrolling, hides on the way down */
const nav = $(".nav");
let lastY = 0, waiting = false;
function onScroll() {
  const y = scrollY;
  nav.classList.toggle("solid", y > 30);
  const r = document.querySelector(".branches.pinned")?.getBoundingClientRect();
  const inBranches = r && r.top < 100 && r.bottom > innerHeight * 0.5;
  nav.classList.toggle("hide", inBranches || (y > lastY && y > 300));
  lastY = y;
  waiting = false;
}
addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* Services: arrows, progress bar, mouse drag (touch swipes natively) */
const track = $(".track"), bar = $(".bar i");
const progress = () => bar.style.transform = `scaleX(${(track.scrollLeft + track.clientWidth) / track.scrollWidth})`;
track.addEventListener("scroll", progress, { passive: true });
addEventListener("resize", progress);
addEventListener("load", progress);
$$("[data-dir]").forEach(btn => btn.onclick = () =>
  track.scrollBy({ left: btn.dataset.dir * ($(".service").offsetWidth + 14), behavior: "smooth" }));
let startX = null, startLeft = 0;
track.addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse") return;
  startX = e.clientX; startLeft = track.scrollLeft;
  track.classList.add("drag"); track.setPointerCapture(e.pointerId);
});
track.addEventListener("pointermove", e => { if (startX !== null) track.scrollLeft = startLeft - (e.clientX - startX); });
["pointerup", "pointercancel"].forEach(t => track.addEventListener(t, () => { startX = null; track.classList.remove("drag"); }));

/* GSAP animations (page still works if the CDN fails) */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  /* Word-by-word text reveal */
  $$("[data-words]").forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");
    const quote = el.tagName === "P";
    gsap.from($$(".w", el), {
      opacity: quote ? 0.15 : 0,
      y: quote ? 0 : 40,
      duration: 0.7, ease: "power3.out",
      stagger: quote ? 0.03 : 0.08,
      scrollTrigger: { trigger: el, start: "top 88%", end: "bottom 55%", scrub: quote }
    });
  });

  gsap.timeline({ defaults: { ease: "power2.out" } })
    .from(".hero__img", { scale: 1.1, duration: 2.6 }, 0)
    .from(".hero h1", { opacity: 0, y: 30, duration: 1.6, clearProps: "opacity,transform" }, 0.4)
    .from(".hero p", { opacity: 0, y: 20, duration: 1.4, clearProps: "opacity,transform" }, 1.0);
  /* Number count-up */
  $$("[data-count]").forEach(el => {
    const n = { v: 0 }, suffix = el.dataset.suffix || "";
    el.textContent = "0" + suffix;
    gsap.to(n, {
      v: +el.dataset.count, duration: 1.8, ease: "power2.out",
      onUpdate: () => el.textContent = Math.round(n.v) + suffix,
      scrollTrigger: { trigger: el, start: "top 90%", once: true }
    });
  });

  /* Stacking cards: CSS sticky pins the section, GSAP only animates the cards */
  gsap.matchMedia().add(
    "(min-height: 640px), (min-width: 768px) and (min-height: 561px)", () => {
      const section = $(".branches"), cards = $$(".branch");
      const inners = cards.map(c => c.firstElementChild);
      const dims = $$(".branch__dim");
      section.classList.add("pinned");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });

      cards.forEach((card, i) => {
        if (!i) return;
        tl.fromTo(card, { y: () => innerHeight }, { y: i * 12 }, i - 1);
        inners.slice(0, i).forEach((inner, j) => {
          const from = i - 1 - j, to = i - j;
          tl.fromTo(inner, { scale: 1 - from * 0.05 }, { scale: 1 - to * 0.05, immediateRender: false }, i - 1);
          tl.fromTo(dims[j], { opacity: from * 0.1 }, { opacity: to * 0.1, immediateRender: false }, i - 1);
        });
      });
      tl.to({}, { duration: 0.4 }); // short hold on the finished stack

      return () => section.classList.remove("pinned");
    });

  /* Magnetic buttons, mouse only */
  // if (matchMedia("(hover:hover)").matches) $$(".btn").forEach(b => {
  //   b.addEventListener("mousemove", e => {
  //     const r = b.getBoundingClientRect();
  //     gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.15, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.3 });
  //   });
  //   b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.5 }));
  // });
}
if (window.ScrollTrigger) {
  $$("img").forEach(img => {
    if (!img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  });
}


/* ================= PART 2 (paste at the very end of main.js) ================= */
const WA_NUMBER = "918128034817"; // WhatsApp number for the "Choose plan" buttons

$$("[data-plan]").forEach(a => {
  a.href = `https://wa.me/${WA_NUMBER}?text=` +
    encodeURIComponent(`Hi, I'm interested in the ${a.dataset.plan} membership.`);
});

/* Mouse drag for the reviews slider (touch swipes natively) */
(() => {
  const t = $(".reviews__track");
  let x0 = null, left0 = 0;
  t.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    x0 = e.clientX; left0 = t.scrollLeft; t.classList.add("drag"); t.setPointerCapture(e.pointerId);
  });
  t.addEventListener("pointermove", e => { if (x0 !== null) t.scrollLeft = left0 - (e.clientX - x0); });
  ["pointerup", "pointercancel"].forEach(ev => t.addEventListener(ev, () => { x0 = null; t.classList.remove("drag"); }));
})();

/* Cards rise in as they enter the screen */
if (window.gsap && window.ScrollTrigger && !reduced) {
  ScrollTrigger.batch(".trainer, .plan, .review", {
    start: "top 92%", once: true,
    onEnter: els => gsap.from(els, { opacity: 0, y: 40, duration: 0.7, stagger: 0.12, ease: "power3.out", clearProps: "opacity,transform" })
  });
}

addEventListener("load", () => window.ScrollTrigger && ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(() => window.ScrollTrigger && ScrollTrigger.refresh());

if (reduced) document.querySelector(".hero__img")?.pause();

/* Smooth anchor scrolling in JS (CSS smooth-scroll fights ScrollTrigger) */
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  const target = id.length > 1 ? $(id) : null;
  if (!target) return;
  e.preventDefault();
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  scrollTo({ top: target.getBoundingClientRect().top + scrollY - margin - pad, behavior: reduced ? "auto" : "smooth" });
}));

/* Pause the hero video when it's off screen (saves CPU while scrolling) */
const heroVideo = $(".hero__img");
if (heroVideo && !reduced) new IntersectionObserver(([e]) =>
  e.isIntersecting ? heroVideo.play().catch(() => { }) : heroVideo.pause()).observe(heroVideo);
