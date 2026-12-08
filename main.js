(function () {
  const S = window.SITE, LIST = window.SERIES;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (s, f) => `/images/${s.slug}/${f}`;
  const url = (s) => `/works/${encodeURIComponent(s.slug)}/`;
  const abs = (p) => (/^(\/|https?:)/.test(p) ? p : "/" + p);
  const page = document.body.dataset.page;

  // Header
  const nav = [
    `<a href="/" class="${page === "home" || page === "series" ? "on" : ""}">Works</a>`,
    `<a href="/about/" class="${page === "about" ? "on" : ""}">About</a>`,
    S.instagram ? `<a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""
  ].join("");
  $("#header").innerHTML =
    `<header class="site-header"><a class="site-title" href="/">${esc(S.name)}</a><nav class="site-nav">${nav}</nav></header>`;
  $("#footer").innerHTML = `<footer class="site-footer">© ${new Date().getFullYear()} ${esc(S.name)}</footer>`;

  // Fade images in as they load
  const fadeIn = (root) => root.querySelectorAll("img.fade").forEach((img) => {
    const on = () => img.classList.add("in");
    img.complete ? on() : img.addEventListener("load", on, { once: true });
  });

  if (page === "home") {
    $("#main").innerHTML = `<section class="series-list">${LIST.map((s) => `
      <a class="series-row" href="${url(s)}">
        <div class="cover"><img class="fade" src="${src(s, s.cover || s.photos[0])}" alt="${esc(s.title)}" loading="lazy"></div>
        <div class="meta">
          <h2>${esc(s.title)}</h2>
          ${s.year || s.medium ? `<p class="sub">${[s.year, s.medium].filter(Boolean).map(esc).join(" · ")}</p>` : ""}
        </div>
      </a>`).join("")}</section>`;
    fadeIn($("#main"));
  }

  if (page === "series") {
    const slug = location.pathname.split("/").filter(Boolean)[1];
    const i = Math.max(0, LIST.findIndex((s) => s.slug === slug));
    const s = LIST[i];
    document.title = `${s.title} — ${S.name}`;
    const prev = LIST[(i - 1 + LIST.length) % LIST.length], next = LIST[(i + 1) % LIST.length];
    $("#main").innerHTML = `
      <section class="series-head">
        <h1>${esc(s.title)}</h1>
        <div class="info">
          ${s.year || s.medium ? `<p>${[s.year, s.medium].filter(Boolean).map(esc).join(" · ")}</p>` : ""}
          ${s.text ? `<p class="text">${esc(s.text)}</p>` : ""}
        </div>
      </section>
      <section class="photos">${s.photos.map((f, n) => `
        <figure data-n="${n}"><img class="fade" src="${src(s, f)}" alt="${esc(s.title)} ${n + 1}" ${n === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`).join("")}
      </section>
      ${LIST.length > 1 ? `<nav class="series-nav">
        <a class="link" href="${url(prev)}">← ${esc(prev.title)}</a>
        <a class="link" href="${url(next)}">${esc(next.title)} →</a>
      </nav>` : ""}`;
    fadeIn($("#main"));

    // Lightbox
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<img alt=""><button class="close">CLOSE</button><button class="prev">PREV</button><button class="next">NEXT</button><span class="count"></span>`;
    document.body.appendChild(lb);
    let cur = 0;
    const show = (n) => {
      cur = (n + s.photos.length) % s.photos.length;
      $("img", lb).src = src(s, s.photos[cur]);
      $(".count", lb).textContent = `${cur + 1} / ${s.photos.length}`;
    };
    const open = (n) => { show(n); lb.classList.add("open"); document.body.style.overflow = "hidden"; };
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    $(".photos").addEventListener("click", (e) => { const f = e.target.closest("figure"); if (f) open(+f.dataset.n); });
    $(".close", lb).onclick = close;
    $(".prev", lb).onclick = (e) => { e.stopPropagation(); show(cur - 1); };
    $(".next", lb).onclick = (e) => { e.stopPropagation(); show(cur + 1); };
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "IMG") close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  if (page === "about") {
    $("#main").innerHTML = `
      <section class="about">
        <h1>About</h1>
        <div class="body">
          ${S.aboutPhoto ? `<img class="portrait fade" src="${esc(abs(S.aboutPhoto))}" alt="${esc(S.name)}">` : ""}
          ${(S.about || []).map((p) => `<p>${esc(p)}</p>`).join("")}
          <div class="contact">
            ${S.email ? `<a class="link" href="mailto:${esc(S.email)}">${esc(S.email)}</a>` : ""}
            ${S.instagram ? `<a class="link" href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}
          </div>
        </div>
      </section>`;
    fadeIn($("#main"));
  }
})();
