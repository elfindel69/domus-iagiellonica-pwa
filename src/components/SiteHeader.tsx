
import { useRef } from "react";
import { ChevronDown } from "lucide-react";

const links = [
  ["Timeline", "#timeline"],
  ["Map atlas", "#world"],
  ["Dossiers", "#dossiers"],
  ["Nations", "#leaders"],
];

export function SiteHeader() {
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  return <header className="site-header">
    <a className="brand" href="#top" aria-label="Domus Iagiellonica — home"><img src="./domus-logo.png" alt=""/><span><b>Domus Iagiellonica</b><small>AN ELFINDEL69 TIMELINE</small></span></a>
    <nav aria-label="Primary navigation">{links.map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav>
    <span className="archive-mark">1549—2026</span>
    <details className="mobile-menu" ref={mobileMenu}><summary>Explore <ChevronDown size={17}/></summary><nav aria-label="Mobile navigation" onClick={event => { if ((event.target as HTMLElement).closest("a")) mobileMenu.current?.removeAttribute("open"); }}>{links.map(([label,href])=><a href={href} key={href}>{label}</a>)}<a href="#cold-peace">The Cold Peace</a><a href="#nation-plc">Poland–Lithuania</a><a href="#nation-fka">America</a><a href="#nation-russia">Russia</a></nav></details>
  </header>;
}
