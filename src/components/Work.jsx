import { useEffect, useMemo, useRef, useState } from "react";
import { sections, archive, shot, liveUrl, codeUrl } from "../lib";

const PAGE = 24;

function Tile({ p, list, onOpen, big = false, eager = false }) {
  return (
    <li className={`tile ${big ? "tile-big" : ""}`}>
      <button type="button" onClick={() => onOpen(p.slug, list)} aria-label={`Preview ${p.name}`}>
        <span className="thumb">
          <img src={shot(p)} alt="" loading={eager ? "eager" : "lazy"} decoding="async" width="960" height="600" />
          <span className="thumb-hint">Preview</span>
        </span>
        <span className="row">
          <span className="tile-name">{p.name}</span>
          <span className="yr">{p.year}</span>
        </span>
        {big ? <span className="tile-desc">{p.desc}</span> : <span className="sub">{p.category}</span>}
      </button>
    </li>
  );
}

/** The curated sections: each one leads with a large tile. */
export function Work({ onOpen }) {
  return (
    <div id="work" className="work">
      <nav className="section-nav" aria-label="Kinds of work">
        <div className="wrap section-nav-inner">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.title} <span>{s.items.length}</span>
            </a>
          ))}
          {archive.length > 0 && <a href="#archive">More projects <span>{archive.length}</span></a>}
        </div>
      </nav>
      {sections.map((s, n) => (
        <section key={s.id} id={s.id} className="work-section" aria-labelledby={`${s.id}-title`}>
          <div className="wrap">
            <header className="section-head">
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              <p>{s.intro}</p>
            </header>
            <ul className="grid grid-curated">
              {s.items.map((p, i) => (
                <Tile key={p.slug} p={p} list={s.items} onOpen={onOpen} big={i === 0} eager={n === 0 && i < 4} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}

/** Everything else, collapsed by default, with filters. */
export function Archive({ onOpen }) {
  const [open, setOpen] = useState(false);
  if (!archive.length) return null;
  return (
    <section id="archive" className="archive" aria-labelledby="archive-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="archive-title">More projects</h2>
          <p>
            {archive.length} more live sites from 2019 onwards: stores, company sites, platforms and landing
            pages, many built with agencies in Saudi Arabia and Egypt.
          </p>
        </header>
        {open ? (
          <FilterGrid list={archive} onOpen={onOpen} />
        ) : (
          <p className="archive-open">
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(true)} aria-expanded="false" aria-controls="archive-grid">
              Show all {archive.length} projects
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

function FilterGrid({ list, onOpen }) {
  const [cat, setCat] = useState("All");
  const [lang, setLang] = useState("All");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const filtersRef = useRef(null);
  const touched = useRef(false);

  const cats = useMemo(() => {
    const m = {};
    list.forEach((p) => (m[p.category] = (m[p.category] || 0) + 1));
    return [["All", list.length], ...Object.entries(m).sort((a, b) => b[1] - a[1])];
  }, [list]);

  const view = useMemo(() => {
    const s = q.trim().toLowerCase();
    return list.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (lang === "All" || p.language === lang) &&
        (!s || [p.name, p.category, p.desc, p.slug, ...(p.tags || [])].join(" ").toLowerCase().includes(s))
    );
  }, [list, cat, lang, q]);

  // keep the filters in view when the list gets shorter
  useEffect(() => {
    setLimit(PAGE);
    if (!touched.current) return;
    const el = filtersRef.current;
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) el.scrollIntoView({ block: "start" });
  }, [cat, lang, q]);

  const touch = (fn) => (v) => { touched.current = true; fn(v); };
  const shown = view.slice(0, limit);

  return (
    <div id="archive-grid">
      <div className="filters" ref={filtersRef}>
        <div className="chips" role="group" aria-label="Filter by type">
          {cats.map(([c, n]) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => touch(setCat)(c)}>
              {c} <span>{n}</span>
            </button>
          ))}
        </div>
        <div className="filters-row">
          <div className="seg" role="group" aria-label="Filter by site language">
            {["All", "English", "Arabic"].map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => touch(setLang)(l)}>
                {l === "All" ? "All languages" : l}
              </button>
            ))}
          </div>
          <label className="search">
            <span className="visually-hidden">Search projects</span>
            <input type="search" placeholder="Search by name, type or tech" value={q} onChange={(e) => touch(setQ)(e.target.value)} />
          </label>
        </div>
        <p className="result-count" aria-live="polite">
          {view.length} {view.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {view.length === 0 ? (
        <p className="empty">
          No project matches that. <button type="button" className="link" onClick={() => { setQ(""); setCat("All"); setLang("All"); }}>Clear all filters</button>
        </p>
      ) : (
        <ul className="grid">
          {shown.map((p, i) => <Tile key={p.slug} p={p} list={view} onOpen={onOpen} eager={i < 4} />)}
        </ul>
      )}

      {view.length > limit && (
        <p className="more">
          <button type="button" className="btn btn-ghost" onClick={() => setLimit((l) => l + PAGE)}>
            Show {Math.min(PAGE, view.length - limit)} more
          </button>
          <span>Showing {limit} of {view.length}</span>
        </p>
      )}
    </div>
  );
}

export function Viewer({ list, index, onClose, onMove }) {
  const ref = useRef(null);
  const scrollRef = useRef(null);
  const p = index >= 0 ? list[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (p && !d.open) {
      d.showModal();
      document.body.classList.add("no-scroll");
    }
    if (!p && d.open) d.close();
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    if (p) {
      history.replaceState(null, "", `#p/${p.slug}`);
      [index - 1, index + 1].forEach((j) => list[j] && (new Image().src = shot(list[j], "full")));
    }
  }, [p, index, list]);

  useEffect(() => {
    const d = ref.current;
    const onCloseEvt = () => {
      document.body.classList.remove("no-scroll");
      history.replaceState(null, "", location.pathname + location.search);
      onClose();
    };
    d.addEventListener("close", onCloseEvt);
    return () => d.removeEventListener("close", onCloseEvt);
  }, [onClose]);

  const onKey = (e) => {
    if (e.key === "ArrowLeft") onMove(-1);
    if (e.key === "ArrowRight") onMove(1);
  };

  const code = p && codeUrl(p);
  return (
    <dialog ref={ref} className="viewer" aria-labelledby="viewer-title" onKeyDown={onKey} onClick={(e) => e.target === ref.current && ref.current.close()}>
      {p && (
        <div className="viewer-inner">
          <div className="viewer-shot">
            <div className="browser">
              <div className="browser-bar">
                <span className="dots" aria-hidden="true" />
                <span className="url">{liveUrl(p).replace(/^https?:\/\//, "")}</span>
              </div>
              <div className="browser-body" ref={scrollRef} tabIndex={0} aria-label="Full-page screenshot, scrollable">
                <img key={p.slug} src={shot(p, "full")} alt={`Full-page screenshot of ${p.name}`} />
              </div>
            </div>
          </div>
          <aside className="viewer-info">
            <button type="button" className="close" onClick={() => ref.current.close()}>Close</button>
            <p className="v-meta">{p.category} <span aria-hidden="true">/</span> {p.year} <span aria-hidden="true">/</span> {p.language} site</p>
            <h3 id="viewer-title">{p.name}</h3>
            <p className="v-desc">{p.desc}</p>
            <figure className="phone">
              <img key={p.slug + "m"} src={shot(p, "m")} alt={`${p.name} on a phone`} />
              <figcaption>On a phone</figcaption>
            </figure>
            <ul className="tags">{(p.tags || []).map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="v-actions">
              <a className="btn" href={liveUrl(p)} target="_blank" rel="noopener">Visit site</a>
              {code && <a className="btn btn-ghost" href={code} target="_blank" rel="noopener">View code</a>}
            </p>
            <p className="v-nav">
              <button type="button" onClick={() => onMove(-1)}>Previous project</button>
              <span>{index + 1} / {list.length}</span>
              <button type="button" onClick={() => onMove(1)}>Next project</button>
            </p>
          </aside>
        </div>
      )}
    </dialog>
  );
}
