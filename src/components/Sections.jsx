import { useEffect, useState } from "react";
import Logo, { Mark } from "./Logo";
import StackVisual from "./StackVisual";
import { featured, projects, profile, shot, liveUrl } from "../lib";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner">
        <Logo />
        <nav aria-label="Main">
          <a href="#selected" className="hide-sm">Selected</a>
          <a href="#work">Work</a>
          <a href="#stack" className="hide-sm">Stack</a>
          <a href="#contact" className="btn btn-sm">Get in touch</a>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-hello">Hi, I'm Moaz Mohamed.</p>
        <h1 id="hero-title">From pixel to database.</h1>
        <p className="lede">
          I'm a senior full-stack developer in Egypt. I build interfaces in React, the Laravel
          APIs behind them, and the details in between that make a site feel finished.
          Since 2019 I've shipped work for companies across Saudi Arabia, the Gulf and Egypt.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#work">See {projects.length} live projects</a>
          <a className="btn btn-ghost" href="#contact">Work with me</a>
        </div>
        <ul className="hero-notes" aria-label="At a glance">
          <li><strong>React</strong> front ends</li>
          <li><strong>Laravel</strong> APIs and dashboards</li>
          <li><strong>Responsive</strong> layouts in LTR and RTL</li>
        </ul>
      </div>
      <StackVisual />
    </section>
  );
}

export function Selected({ onOpen }) {
  return (
    <section id="selected" className="selected" aria-labelledby="selected-title">
      <div className="wrap">
        <header className="section-head on-dark">
          <h2 id="selected-title">Selected work</h2>
          <p>Six recent builds, each shown the way most people meet it: on a laptop and on a phone.</p>
        </header>
        <div className="features">
          {featured.map((p, n) => (
            <article className={`feature ${n % 2 ? "is-flipped" : ""}`} key={p.slug}>
              <button type="button" className="feature-media" onClick={() => onOpen(p.slug)} aria-label={`Preview ${p.name}`}>
                <span className="feature-desk"><img src={shot(p)} alt="" loading="lazy" width="960" height="600" /></span>
                <span className="feature-phone"><img src={shot(p, "m")} alt="" loading="lazy" width="480" height="935" /></span>
              </button>
              <div className="feature-text">
                <p className="eyebrow-meta">{p.category} <span aria-hidden="true">/</span> {p.year}</p>
                <h3>{p.name}</h3>
                <p className="desc">{p.desc}</p>
                <ul className="chips-static">
                  {(p.tags || []).slice(0, 5).map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className="links">
                  <a className="btn" href={liveUrl(p)} target="_blank" rel="noopener">Visit site</a>
                  <button type="button" className="btn btn-ghost on-dark" onClick={() => onOpen(p.slug)}>Full-page preview</button>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const LAYERS = [
  { name: "Interface", tools: "HTML, Sass, Bootstrap, accessible markup", text: "Layouts that match the design to the pixel and hold up on any screen, in left-to-right and right-to-left languages." },
  { name: "React", tools: "React, JavaScript, TypeScript", text: "Component-based front ends and single-page apps, with state that stays predictable as features grow." },
  { name: "Laravel", tools: "PHP, Laravel, REST APIs", text: "APIs, admin dashboards, authentication and payments, with clean code another developer can pick up." },
  { name: "MySQL", tools: "MySQL, Eloquent, migrations", text: "Schemas designed around how the data is actually used, so pages stay fast as the tables grow." },
];

export function Stack() {
  return (
    <section id="stack" className="stack-section" aria-labelledby="stack-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="stack-title">The whole stack, one developer</h2>
          <p>Every project passes through the same four layers. I can own all of them, or slot into the one your team needs.</p>
        </header>
        <ol className="layers">
          {LAYERS.map((l, n) => (
            <li key={l.name} className="layer" style={{ "--n": n }}>
              <span className="layer-bar" aria-hidden="true" />
              <h3>{l.name}</h3>
              <p className="layer-text">{l.text}</p>
              <p className="layer-tools">{l.tools}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  const links = [];
  if (profile.email) links.push({ href: `mailto:${profile.email}`, label: `Email ${profile.email}`, primary: true });
  if (profile.linkedin) links.push({ href: profile.linkedin, label: "LinkedIn" });
  links.push({ href: profile.github, label: "GitHub", primary: links.length === 0 });
  if (profile.cv) links.push({ href: profile.cv, label: "Download CV" });
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <Mark size={64} tone="light" />
        <h2 id="contact-title">Have something to build?</h2>
        <p>
          I work remotely with agencies, startups and product teams. Tell me what you're making
          and where you're stuck, front end, back end or both.
        </p>
        <div className="contact-links">
          {links.map((l) => (
            <a key={l.href} className={`btn ${l.primary ? "btn-light" : "btn-ghost on-dark"}`} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Logo />
        <p className="footer-slogan">From pixel to database.</p>
        <p className="footer-meta">
          © {new Date().getFullYear()} Moaz Mohamed. Built with React.{" "}
          <a href="https://github.com/mo3az96/portfolio">Source</a>
        </p>
      </div>
    </footer>
  );
}
