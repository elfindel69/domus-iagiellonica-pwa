import { useEffect, useState } from "react";
import Home from "@/Home";
import { NationPage, recordFor } from "@/NationPage";
import { ColdPeaceDossier } from "@/components/ColdPeaceDossier";

const SITE = "Domus Iagiellonica";
const readHash = () => decodeURIComponent(window.location.hash.slice(1));

/** #nation-<slug> and #cold-peace open a page; every other #name is a section of the home page. */
export default function App() {
  const [hash, setHash] = useState(readHash);
  useEffect(() => {
    const onChange = () => setHash(readHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const page = hash.startsWith("nation-") ? "nation" : hash === "cold-peace" ? "cold-peace" : "home";
  const slug = page === "nation" ? hash.slice(7) : "";

  useEffect(() => {
    if (page === "home") {
      document.title = `${SITE} — Interactive Timeline`;
      const target = hash && document.getElementById(hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView());
      else if (!hash || hash === "top") window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
      document.title = page === "cold-peace" ? `The Cold Peace · ${SITE}` : `${recordFor(slug)?.country ?? "Nation"} · 2026 nation dossier · ${SITE}`;
    }
  }, [page, slug, hash]);

  if (page === "cold-peace") return <ColdPeaceDossier/>;
  if (page === "nation") return <NationPage key={slug} slug={slug}/>;
  return <Home/>;
}
