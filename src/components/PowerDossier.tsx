
import { useState } from "react";
import { Crown, Shield } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { plcChapters, fkaChapters, russiaChapters, franceChapters, germanyChapters } from "@/data/dossier-content";
import { SiteHeader } from "@/components/SiteHeader";
import { powerExtended } from "@/data/power-extended";

const dossiers = {
  plc: { section:"plc-section", flag:"./plc-royal-flag.png", arms:"./plc-arms.png", armsAlt:"Coat of arms of Poland–Lithuania", eyebrow:"THE COMMONWEALTH · 2026", title:"Poland–Lithuania,", emphasis:"heart of Europe.", form:"Federal constitutional monarchy", sovereign:"Marek I Jagiellon", sovereignLabel:"Sovereign", government:"Rafał Trzaskowski", finalLabel:"Population", finalValue:"More than 70 million", portrait:"./marek-i.png", portraitAlt:"Portrait of King Marek I", portraitCaption:"HM Marek I · King since 1980", chapters:plcChapters, quote:"Continuity without immobility: an ancient crown governing through a modern federal constitution.", Icon:Crown },
  fka: { section:"fka-section", flag:"./fka-royal-flag.png", arms:"./fka-arms.png", armsAlt:"Greater arms of the Federal Kingdom of America", eyebrow:"THE AMERICAN CROWN · 2026", title:"Federal Kingdom", emphasis:"of America.", form:"Federal constitutional monarchy", sovereign:"John III Washington", sovereignLabel:"Sovereign", government:"Kamala Harris", finalLabel:"Established", finalValue:"1789", portrait:"./john-iii.webp", portraitAlt:"Portrait of King John III", portraitCaption:"HM John III · King since 1990", chapters:fkaChapters, quote:"A monarchy forged from independence: federal democracy, dynastic continuity and global reach.", Icon:Shield },
  russia: { section:"russia-section", flag:"./russia-flag.png", arms:"./russia-arms.png", armsAlt:"Coat of arms of the Russian Federation", eyebrow:"THE RUSSIAN FEDERATION · 2026", title:"Empire restored,", emphasis:"Eurasia contested.", form:"Federal constitutional monarchy", sovereign:"Nicholas IV Romanov", sovereignLabel:"Tsar", government:"Mikhail Mishustin", finalLabel:"Restored", finalValue:"1926 · Constitution of 1930", portrait:"./nicholas-iv.webp", portraitAlt:"Portrait of Tsar Nicholas IV", portraitCaption:"HIM Nicholas IV · Tsar since 2001", chapters:russiaChapters, quote:"A restored crown, a federal constitution and the strategic depth of a continent.", Icon:Crown },
  france: { section:"france-section", flag:"./france-royal-flag.jpg", arms:"./france-arms.png", armsAlt:"Royal arms of Orléans France", eyebrow:"THE KINGDOM OF FRANCE · 2026", title:"Orléans France,", emphasis:"liberty under the lilies.", form:"Constitutional parliamentary monarchy", sovereign:"Jean IV d’Orléans", sovereignLabel:"King", government:"Sébastien Lecornu", finalLabel:"Restored", finalValue:"1871", portrait:"./jean-iv.jpg", portraitAlt:"Portrait of Jean IV d’Orléans", portraitCaption:"Jean IV · King since 2019", chapters:franceChapters, quote:"Liberté, Ordre, Continuité — a constitutional crown shaped by France’s revolutionary inheritance.", Icon:Crown },
  germany: { section:"germany-section", flag:"./germany-federal-flag.png", arms:"./germany-arms.png", armsAlt:"Federal coat of arms of Germany", eyebrow:"THE FEDERAL GERMAN EMPIRE · 2026", title:"A federal crown,", emphasis:"a reconciled Germany.", form:"Federal constitutional monarchy", sovereign:"Georg I Friedrich", sovereignLabel:"Kaiser", government:"Friedrich Merz", finalLabel:"Federal restoration", finalValue:"1943", portrait:"./georg-friedrich-i.png", portraitAlt:"Portrait of Kaiser Georg I Friedrich", portraitCaption:"Georg I Friedrich · Kaiser since 1994", chapters:germanyChapters, quote:"The Federal Crown derives its authority from constitutional service, historical memory and the Länder it represents.", Icon:Shield },
};

export function PowerDossier({ nation }: { nation: keyof typeof dossiers }) {
  const dossier = dossiers[nation];
  const [chapterId, setChapterId] = useState<string>(dossier.chapters[0].id);
  const chapter = dossier.chapters.find(item => item.id === chapterId) ?? dossier.chapters[0];
  const Icon = dossier.Icon;
  return <main>
    <SiteHeader />
    <section className={`${dossier.section} power-page`}>
      <div className="plc-banner" aria-hidden="true"><img src={dossier.flag} alt=""/></div>
      <a className="page-back light-back" href="#leaders">← Back to nations</a>
      <div className="plc-heading"><div><p className="eyebrow">{dossier.eyebrow}</p><h1>{dossier.title}<br/><em>{dossier.emphasis}</em></h1></div><div className="plc-identity"><img src={dossier.arms} alt={dossier.armsAlt}/><dl><div><dt>Form</dt><dd>{dossier.form}</dd></div><div><dt>{dossier.sovereignLabel}</dt><dd>{dossier.sovereign}</dd></div><div><dt>{nation === "germany" ? "Chancellor" : "Prime minister"}</dt><dd>{dossier.government}</dd></div><div><dt>{dossier.finalLabel}</dt><dd>{dossier.finalValue}</dd></div></dl></div></div>
      <div className="plc-workspace"><Tabs value={chapterId} onValueChange={setChapterId}><TabsList className="plc-tab-list" aria-label={`${nation.toUpperCase()} dossier chapters`}>{dossier.chapters.map((item,index)=><TabsTrigger key={item.id} value={item.id} className="plc-tab-trigger"><span>{String(index+1).padStart(2,"0")}</span>{item.label}</TabsTrigger>)}</TabsList></Tabs><article className="plc-story"><div className={`plc-portrait ${nation === "russia" ? "russia-portrait" : ""}`}><img src={dossier.portrait} alt={dossier.portraitAlt}/><span>{dossier.portraitCaption}</span></div><div className="plc-copy"><p className="plc-kicker">{chapter.kicker}</p><h2>{chapter.title}</h2><p>{chapter.body}</p><ol>{chapter.points.map((point,index)=><li key={point}><span>{String(index+1).padStart(2,"0")}</span>{point}</li>)}</ol></div></article></div>
      <div className="plc-quote"><Icon size={22}/><p>{dossier.quote}</p><span>Strategic identity · 2026</span></div>
      <PowerExtended nation={nation}/>
    </section>
  </main>;
}

function PowerExtended({ nation }: { nation: keyof typeof powerExtended }) {
  const item = powerExtended[nation];
  return <div className="power-extended">
    <div className="power-extended-intro"><p className="eyebrow">A COUNTRY THROUGH TIME</p><h2>{item.heading}</h2><p>{item.intro}</p></div>
    <div className="power-milestones">{item.timeline.map(([year,title,body])=><section key={year}><time>{year}</time><div><h3>{title}</h3><p>{body}</p></div></section>)}</div>
    <div className="roc-details">
      <section className="roc-feature"><div><p className="eyebrow">CONSTITUTIONAL ORDER</p><h2>How the state works</h2>{item.institutions.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div><aside><strong>2026</strong>{item.identity.map(fact=><span key={fact}>{fact}</span>)}</aside></section>
      <section className="roc-leadership"><p className="eyebrow">LEADERSHIP THROUGH THE ERAS</p><h2>The Crown and government</h2><p>Selected turning points from the historical leader directory and the national dossier.</p><div className="power-leader-list">{item.leaders.map(([period,name,detail])=><div className="roc-leader-row" key={period+name}><time>{period}</time><div><b>{name}</b><small>{detail}</small></div></div>)}</div></section>
      <section className="roc-position"><p className="eyebrow">THE STATE IN 2026</p><h2>Power and pressure</h2><div>{item.outlook.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></section>
    </div>
    <nav className="asian-siblings" aria-label="Explore more nations"><a href="#dossiers">Explore more dossiers →</a><a href="#leaders">All 2026 nations →</a></nav>
  </div>;
}
