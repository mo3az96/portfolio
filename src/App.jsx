import { useCallback, useEffect, useState } from "react";
import { Nav, Hero, Selected, Stack, Contact, Footer } from "./components/Sections";
import { Work, Archive, Viewer } from "./components/Work";
import { projects } from "./lib";

export default function App() {
  const [viewer, setViewer] = useState({ list: projects, index: -1 });

  const open = useCallback((slug, list = projects) => {
    setViewer({ list, index: list.findIndex((p) => p.slug === slug) });
  }, []);
  const close = useCallback(() => setViewer((v) => ({ ...v, index: -1 })), []);
  const move = useCallback(
    (d) => setViewer((v) => ({ ...v, index: (v.index + d + v.list.length) % v.list.length })),
    []
  );

  // deep link: #p/<slug>
  useEffect(() => {
    const m = location.hash.match(/^#p\/(.+)$/);
    if (m) open(decodeURIComponent(m[1]));
  }, [open]);

  return (
    <>
      <a className="skip" href="#work">Skip to the work</a>
      <Nav />
      <main id="top">
        <Hero />
        <Selected onOpen={open} />
        <Work onOpen={open} />
        <Archive onOpen={open} />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <Viewer list={viewer.list} index={viewer.index} onClose={close} onMove={move} />
    </>
  );
}
