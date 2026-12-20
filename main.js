const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Header
const header = $(".header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
onScroll();
addEventListener("scroll", onScroll, { passive: true });
$(".menu-btn").addEventListener("click", () => {
  const open = header.classList.toggle("menu-open");
  $(".menu-btn").setAttribute("aria-expanded", open);
});
$$(".nav a").forEach(a => a.addEventListener("click", () => header.classList.remove("menu-open")));

(window.CMS ? CMS.ready : Promise.resolve()).then(() => {

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el, i) => {
  if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${(i % 3) * 0.12}s`);
  io.observe(el);
});

// Hero endless carousel
const slides = $$(".slide");
if (slides.length) {
  const dots = $$(".dots button");
  let cur = 0, timer;
  const show = n => {
    cur = (n + slides.length) % slides.length;
    const old = slides.findIndex(s => s.classList.contains("on"));
    slides.forEach(s => s.classList.remove("prev"));
    if (old > -1 && old !== cur) { slides[old].classList.add("prev"); clearTimeout(show.t); show.t = setTimeout(() => slides[old].classList.remove("prev"), 3100); }
    slides.forEach((s, i) => s.classList.toggle("on", i === cur));
    dots.forEach((d, i) => {
      d.classList.remove("on");
      void d.offsetWidth;
      d.classList.toggle("on", i === cur);
    });
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 7000); };
  dots.forEach((d, i) => d.addEventListener("click", () => { show(i); start(); }));
  show(0);
  start();
}

// Portfolio filter + lightbox
const filters = $$(".filters button");
if (filters.length) {
  const works = $$(".work");
  filters.forEach(b => b.addEventListener("click", () => {
    filters.forEach(x => x.classList.toggle("on", x === b));
    works.forEach(w => w.classList.toggle("hide", b.dataset.f !== "all" && w.dataset.cat !== b.dataset.f));
  }));
  works.forEach((w, i) => { w.tabIndex = 0; w.setAttribute("role", "link"); const go = () => { location.href = "project.html?p=" + PROJECTS[i].slug; }; w.addEventListener("click", go); w.addEventListener("keydown", e => { if (e.key === "Enter") go(); }); });
}

});

// Secondary hero slides load after the first paint so the first image gets all the bandwidth.
(() => {
  const load = () => document.querySelectorAll(".slide img[data-src]").forEach(i => { i.src = i.dataset.src; i.removeAttribute("data-src"); });
  document.readyState === "complete" ? load() : addEventListener("load", load);
})();
