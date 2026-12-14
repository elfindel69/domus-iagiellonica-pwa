import { ChevronRight, Globe2 } from "lucide-react";
import leaders from "@/data/leaders.json";
import { PowerDossier } from "@/components/PowerDossier";
import { AsianRepublicDossier } from "@/components/AsianRepublicDossier";
import { ItalyDossier } from "@/components/ItalyDossier";
import { UKDossier } from "@/components/UKDossier";
import { IranDossier } from "@/components/IranDossier";
import { AustriaDossier } from "@/components/AustriaDossier";
import { SiteHeader } from "@/components/SiteHeader";

export function recordFor(slug: string) {
  if (slug === "china" || slug === "korea") return leaders.find(item => item.year === "2026" && item.country === (slug === "china" ? "China (ROC)" : "Korea (ROK)"));
  return leaders.find(item => item.year === "2026" && encodeURIComponent(item.country.toLowerCase()) === encodeURIComponent(slug.toLowerCase()));
}

export function NationPage({ slug }: { slug: string }) {
  const record = recordFor(slug);
  if (!record) return <main><SiteHeader/><section className="nation-page"><a className="page-back" href="#leaders">← Back to 2026 nations</a><h1>Nation not found</h1><p className="nation-deck">This dossier does not exist in the 2026 directory.</p></section></main>;
  if (slug === "china") return <AsianRepublicDossier nation="china"/>;
  if (slug === "korea") return <AsianRepublicDossier nation="korea"/>;
  if (slug === "italy") return <ItalyDossier/>;
  if (slug === "uk") return <UKDossier/>;
  if (slug === "iran") return <IranDossier/>;
  if (slug === "austria") return <AustriaDossier/>;
  if (slug === "plc" || slug === "fka" || slug === "russia" || slug === "france" || slug === "germany") return <PowerDossier nation={slug}/>;
  const republic = /republic/i.test(record.status);
  return <main><SiteHeader/><section className="nation-page"><a className="page-back" href="#leaders">← Back to 2026 nations</a><div className="nation-overline"><Globe2 size={18}/> THE POLITICAL DIRECTORY · 2026 · {record.region.toUpperCase()}</div><h1>{record.country}</h1><p className="nation-deck">A 2026 snapshot from the Domus Iagiellonica political directory.</p><dl className="nation-facts"><div><dt>Capital</dt><dd>{record.capital || "—"}</dd></div><div><dt>{republic ? "President" : "Head of state"}</dt><dd>{record.leader || "—"}</dd></div><div><dt>{record.country === "Canada" ? "Prime minister" : "Head of government"}</dt><dd>{record.government || "—"}</dd></div><div><dt>Political system</dt><dd>{record.status || "—"}</dd></div>{record.established && <div><dt>{record.country === "Canada" ? "Republic since" : "Established"}</dt><dd>{record.established}</dd></div>}</dl><a className="nation-return" href="#leaders">Explore more nations <ChevronRight size={18}/></a></section></main>;
}
