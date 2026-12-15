import { useEffect, useState } from "react";
import { featured, shot } from "../lib";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ReactCode() {
  return (
    <pre className="code" aria-hidden="true">
      <span className="k">export function</span> <span className="f">ProjectCard</span>({"{ "}project{" }"}) {"{\n"}
      {"  "}<span className="k">return</span> ({"\n"}
      {"    "}<span className="t">&lt;article</span> <span className="a">className</span>=<span className="s">"card"</span><span className="t">&gt;</span>{"\n"}
      {"      "}<span className="t">&lt;img</span> <span className="a">src</span>={"{"}project.shot{"}"} <span className="t">/&gt;</span>{"\n"}
      {"      "}<span className="t">&lt;h3&gt;</span>{"{"}project.name{"}"}<span className="t">&lt;/h3&gt;</span>{"\n"}
      {"    "}<span className="t">&lt;/article&gt;</span>{"\n"}
      {"  "});{"\n"}
      {"}"}
    </pre>
  );
}

function LaravelCode() {
  return (
    <pre className="code" aria-hidden="true">
      <span className="f">Route</span>::<span className="f">get</span>(<span className="s">'/projects'</span>, <span className="k">fn</span> () =&gt;{"\n"}
      {"    "}<span className="f">Project</span>::<span className="f">query</span>(){"\n"}
      {"        "}-&gt;<span className="f">where</span>(<span className="s">'live'</span>, <span className="k">true</span>){"\n"}
      {"        "}-&gt;<span className="f">latest</span>(){"\n"}
      {"        "}-&gt;<span className="f">paginate</span>(<span className="n">24</span>){"\n"}
      );
    </pre>
  );
}

function Table() {
  const rows = featured.slice(0, 4);
  return (
    <div className="db" aria-hidden="true">
      <div className="db-row db-head"><span>id</span><span>name</span><span>year</span></div>
      {rows.map((p, i) => (
        <div className="db-row" key={p.slug}>
          <span>{i + 1}</span><span>{p.name}</span><span>{p.year}</span>
        </div>
      ))}
    </div>
  );
}

export default function StackVisual() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 250);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reduceMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % featured.length), 3600);
    return () => clearInterval(t);
  }, []);

  return (
    <figure className={`stack ${open ? "is-open" : ""}`} aria-label="A website, built in layers: the interface, React components, a Laravel API and a MySQL database.">
      <div className="stack-scene">
        <div className="plane plane-db" style={{ "--z": 0 }}>
          <span className="plane-tag">MySQL</span>
          <Table />
        </div>
        <div className="plane plane-api" style={{ "--z": 1 }}>
          <span className="plane-tag">Laravel</span>
          <LaravelCode />
        </div>
        <div className="plane plane-react" style={{ "--z": 2 }}>
          <span className="plane-tag">React</span>
          <ReactCode />
        </div>
        <div className="plane plane-ui" style={{ "--z": 3 }}>
          {featured.map((p, n) => (
            <img
              key={p.slug}
              src={shot(p)}
              alt=""
              className={n === i ? "is-on" : ""}
              loading={n === 0 ? "eager" : "lazy"}
              width="960"
              height="600"
            />
          ))}
          <span className="plane-tag plane-tag-ui">Interface</span>
        </div>
      </div>
      <figcaption className="stack-caption">
        On top now: <strong>{featured[i]?.name}</strong>
      </figcaption>
    </figure>
  );
}
