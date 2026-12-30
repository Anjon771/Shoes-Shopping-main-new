// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Three squeaks, bare feet, one book falls
  const eyes = [...$("rd").querySelectorAll(".e")], hs = [...$("rd").querySelectorAll(".hh")];
  function scene(p) {
    const x = 60 + part(p, 0, 0.24) * 130 + part(p, 0.24, 0.5) * 140 + part(p, 0.5, 0.76) * 100 + part(p, 0.76, 0.86) * 60, off = p > 0.74, y = 440, s = Math.sin(p * (p > 0.5 && p < 0.74 ? 60 : 130)); $("wk").setAttribute("transform", `translate(${x} ${y - Math.abs(s) * 5})`); const [a, b] = $("lgs").children; const m = p > 0.86 ? 0 : 1; a.setAttribute("transform", `rotate(${s * 17 * m} -10 -86)`); b.setAttribute("transform", `rotate(${-s * 17 * m} 12 -86)`);
    const [f, g] = $("fe").children; f.setAttribute("transform", `rotate(${s * 17 * m} -10 -86)`); g.setAttribute("transform", `rotate(${-s * 17 * m} 12 -86)`); [f, g].forEach((q) => q.firstChild ? q : q.setAttribute("fill", off ? "#fff8ea" : "#f2542d")); $("hs").style.opacity = off ? 1 : 0;
    const w = (p > 0.1 && p < 0.22) || (p > 0.28 && p < 0.47) || (p > 0.52 && p < 0.72) || p > 0.9, t = p < 0.24 ? "Eek" : p < 0.5 ? "Squeak" : p < 0.8 ? "Eeeeek" : "BOOM"; $("st").textContent = t; $("sw").style.opacity = w ? 1 : 0; $("sw").setAttribute("transform", p > 0.8 ? "translate(420 350) scale(1.15)" : `translate(${x + 112} 306) scale(${p < 0.24 ? 0.75 : 1})`);
    const lk = p > 0.28 ? 1 : 0; eyes.forEach((e, i) => { const d = (x - [110, 300, 490][Math.floor(i / 2)]) / 60; e.setAttribute("transform", `translate(${lk * Math.max(-7, Math.min(7, d * 4))} ${lk * -9 + (lk ? 0 : 6)})`); }); hs.forEach((h, i) => h.setAttribute("transform", `translate(0 ${lk ? -6 : 0})`));
    const d = part(p, 0.84, 0.92); $("bf").setAttribute("transform", `translate(${510 + d * 16} ${256 + d * d * 190}) rotate(${d * 90})`); $("mo").setAttribute("d", p > 0.9 ? "M10-200q6-9 12 0" : p > 0.28 ? "M8-198q7-7 14 0" : "M8-202h14");
  }
  const AT = [0, 0.24, 0.5, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
