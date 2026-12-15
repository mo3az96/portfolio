(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { all: [], view: [], cat: "All", dir: "all", q: "", current: -1 };

  const shot = (p, kind = "") => p.images?.[kind || "card"] || `shots/${p.slug}${kind ? "-" + kind : ""}.webp`;
  const liveUrl = p => p.live || `https://mo3az96.github.io/${p.slug}/`;
  const codeUrl = p => p.code === false ? null : (p.code || `https://github.com/mo3az96/${p.slug}`);

  // ---------- Load ----------
  fetch("data/projects.json")
    .then(r => r.json())
    .then(data => {
      state.all = data.projects.slice().sort((a, b) => (b.year - a.year) || (a.order ?? 99) - (b.order ?? 99));
      applyProfile(data.profile || {});
      renderStreams();
      renderSelected();
      renderChips();
      bindFilters();
      update();
      openFromHash();
    })
    .catch(() => {
      $("[data-grid]").innerHTML = '<li class="empty">The project list didn\'t load. Refresh the page to try again.</li>';
    });

  // ---------- Profile / contact links ----------
  function applyProfile(pr) {
    const links = [];
    if (pr.email) links.push(`<a class="btn" href="mailto:${esc(pr.email)}">Email ${esc(pr.email)}</a>`);
    if (pr.linkedin) links.push(`<a class="btn btn-quiet" href="${esc(pr.linkedin)}">LinkedIn</a>`);
    links.push(`<a class="btn ${links.length ? "btn-quiet" : ""}" href="${esc(pr.github || "https://github.com/mo3az96")}">GitHub</a>`);
    if (pr.cv) links.push(`<a class="btn btn-quiet" href="${esc(pr.cv)}">Download CV</a>`);
    $("[data-contact-list]").innerHTML = links.join("");
    if (pr.email) {
      const a = $('[data-contact="primary"]');
      a.href = `mailto:${pr.email}`;
      a.textContent = "Contact";
    }
  }

  // ---------- Hero streams ----------
  function renderStreams() {
    const pick = dir => state.all.filter(p => p.dir === dir && !p.hideInStream).slice(0, 14);
    for (const dir of ["ltr", "rtl"]) {
      const items = pick(dir);
      const html = items.map(p => `<img src="${shot(p)}" alt="" loading="lazy" decoding="async" width="320" height="200">`).join("");
      // duplicated once so the loop is seamless
      $(`[data-stream="${dir}"]`).innerHTML = html + html;
    }
  }

  // ---------- Selected ----------
  function renderSelected() {
    const feats = state.all.filter(p => p.featured).sort((a, b) => a.featured - b.featured);
    $("[data-selected]").innerHTML = feats.map(p => {
      return `
      <article class="feature" dir="${p.dir}">
        <div class="feature-media">
          <div class="feature-desk"><img src="${shot(p)}" alt="${esc(p.name)} home page on desktop" loading="lazy" width="960" height="600"></div>
          <div class="feature-phone"><img src="${shot(p, "m")}" alt="${esc(p.name)} on a phone" loading="lazy" width="390" height="760"></div>
        </div>
        <div class="feature-text">
          <h3>${esc(p.name)}</h3>
          ${p.nameAr ? `<p class="name-ar" lang="ar" dir="rtl">${esc(p.nameAr)}</p>` : ""}
          <p class="meta">${esc(p.category)}, ${p.year}</p>
          <p class="desc">${esc(p.desc)}</p>
          <p class="links">
            <a class="btn" href="${liveUrl(p)}" target="_blank" rel="noopener">Open live site</a>
            <button type="button" class="btn btn-quiet" data-open="${esc(p.slug)}">Full page</button>
          </p>
        </div>
      </article>`;
    }).join("");
    $$("[data-open]").forEach(b => b.addEventListener("click", () => {
      state.view = state.all;
      open(state.all.findIndex(p => p.slug === b.dataset.open));
    }));
  }

  // ---------- Filters ----------
  function renderChips() {
    const counts = state.all.reduce((m, p) => (m[p.category] = (m[p.category] || 0) + 1, m), {});
    const cats = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    $("[data-chips]").innerHTML = [["All", state.all.length], ...cats.map(c => [c, counts[c]])]
      .map(([c, n]) => `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${c === state.cat}">${esc(c)} <span>${n}</span></button>`)
      .join("");
  }

  function bindFilters() {
    $("[data-chips]").addEventListener("click", e => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      state.touched = true;
      $$("[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === b));
      update();
    });
    $$("[data-dir]").forEach(b => b.addEventListener("click", () => {
      state.dir = b.dataset.dir;
      state.touched = true;
      $$("[data-dir]").forEach(x => x.setAttribute("aria-pressed", x === b));
      update();
    }));
    let t;
    $("[data-search]").addEventListener("input", e => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = e.target.value.trim().toLowerCase(); state.touched = true; update(); }, 120);
    });
  }

  function update() {
    const q = state.q;
    state.view = state.all.filter(p =>
      (state.cat === "All" || p.category === state.cat) &&
      (state.dir === "all" || p.dir === state.dir) &&
      (!q || [p.name, p.nameAr, p.category, p.desc, p.slug, ...(p.tags || [])].join(" ").toLowerCase().includes(q))
    );
    const grid = $("[data-grid]");
    grid.innerHTML = state.view.map((p, i) => `
      <li class="tile">
        <button type="button" data-i="${i}" aria-label="Preview ${esc(p.name)}">
          <div class="thumb"><img src="${shot(p)}" alt="" loading="lazy" decoding="async" width="960" height="600"></div>
          <div class="row"><h3>${esc(p.name)}</h3><span class="yr">${p.year}</span></div>
          <p class="sub">${esc(p.category)}${p.dir === "rtl" ? ', <span lang="ar">عربي</span>' : ", English"}</p>
        </button>
      </li>`).join("");
    $("[data-empty]").hidden = state.view.length > 0;
    // keep the filters in view when the list gets shorter
    const f = $(".filters");
    if (state.touched) {
      const top = f.getBoundingClientRect().top;
      if (top < 0 || top > innerHeight * 0.6) f.scrollIntoView({ block: "start" });
    }
    const n = state.view.length;
    $("[data-count-label]").textContent = `${n} ${n === 1 ? "project" : "projects"}`;
  }

  $("[data-grid]").addEventListener("click", e => {
    const b = e.target.closest("[data-i]");
    if (b) open(+b.dataset.i, b);
  });

  // ---------- Viewer ----------
  const dlg = $("[data-viewer]");
  let opener = null;

  function open(i, from) {
    if (i < 0 || !state.view[i]) return;
    state.current = i;
    const p = state.view[i];
    opener = from || document.activeElement;
    $("[data-v-title]").textContent = p.name;
    $("[data-v-title-ar]").textContent = p.nameAr || "";
    $("[data-v-meta]").textContent = `${p.category}, ${p.year}, ${p.dir === "rtl" ? "Arabic" : "English"}`;
    $("[data-v-desc]").textContent = p.desc || "";
    $("[data-v-url]").textContent = liveUrl(p).replace(/^https?:\/\//, "");
    const full = $("[data-v-full]");
    full.src = shot(p, "full");
    full.alt = `Full page screenshot of ${p.name}`;
    const mob = $("[data-v-mobile]");
    mob.src = shot(p, "m");
    mob.alt = `${p.name} on a phone`;
    $("[data-v-scroll]").scrollTop = 0;
    $("[data-v-tags]").innerHTML = (p.tags || []).map(t => `<li>${esc(t)}</li>`).join("");
    $("[data-v-live]").href = liveUrl(p);
    const code = codeUrl(p);
    const codeBtn = $("[data-v-code]");
    codeBtn.hidden = !code;
    if (code) codeBtn.href = code;
    if (!dlg.open) {
      dlg.showModal();
      document.body.classList.add("no-scroll");
    }
    history.replaceState(null, "", `#p/${p.slug}`);
    // warm the neighbours
    [i - 1, i + 1].forEach(j => state.view[j] && (new Image().src = shot(state.view[j], "full")));
  }

  function close() {
    dlg.close();
  }
  dlg.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    history.replaceState(null, "", location.pathname + location.search);
    opener && opener.focus && opener.focus();
  });
  $("[data-close]").addEventListener("click", close);
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
  $("[data-prev]").addEventListener("click", () => open((state.current - 1 + state.view.length) % state.view.length));
  $("[data-next]").addEventListener("click", () => open((state.current + 1) % state.view.length));
  dlg.addEventListener("keydown", e => {
    if (e.target.matches("input")) return;
    if (e.key === "ArrowLeft") $("[data-prev]").click();
    if (e.key === "ArrowRight") $("[data-next]").click();
  });

  function openFromHash() {
    const m = location.hash.match(/^#p\/(.+)$/);
    if (!m) return;
    state.view = state.all;
    open(state.all.findIndex(p => p.slug === decodeURIComponent(m[1])));
  }

  // ---------- Small things ----------
  $("[data-year]").textContent = new Date().getFullYear();
  const bar = $(".bar");
  const onScroll = () => bar.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
