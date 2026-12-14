
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { coldPeaceChapters } from "@/data/dossier-content";
import { SiteHeader } from "@/components/SiteHeader";
import { eventSlug } from "@/lib/route";

export function ColdPeaceDossier() {
  const [chapterId, setChapterId] = useState(coldPeaceChapters[0].id);
  const chapter = coldPeaceChapters.find(item => item.id === chapterId) ?? coldPeaceChapters[0];
  const Icon = chapter.icon;
  return <main>
    <SiteHeader />
    <section className="dossier-section dossier-page">
      <a className="page-back light-back" href="#dossiers">← Back to dossiers</a>
      <div className="dossier-heading"><div><p className="eyebrow">ERA DOSSIER · 1945–1990</p><h1>The Cold Peace</h1></div><p>A strategic order built on restraint: several power centres, five nuclear arsenals, managed decolonization and a space race that gradually became a shared enterprise.</p></div>
      <div className="dossier-facts" aria-label="Cold Peace key facts"><div><b>45</b><span>years of managed rivalry</span></div><div><b>5</b><span>recognized nuclear powers</span></div><div><b>1966</b><span>SALC I</span></div><div><b>1980</b><span>European Confederation</span></div><div><b>1989</b><span>START-A reductions</span></div></div>
      <Tabs value={chapterId} onValueChange={setChapterId} className="dossier-tabs">
        <TabsList className="dossier-list" aria-label="Cold Peace dossier chapters">{coldPeaceChapters.map(item=><TabsTrigger key={item.id} value={item.id} className="dossier-trigger"><span>{item.index}</span><b>{item.label}</b><small>{item.years}</small></TabsTrigger>)}</TabsList>
        <article className="dossier-article"><div className="dossier-article-main"><div className="dossier-icon"><Icon size={27}/></div><p className="dossier-period">{chapter.years}</p><h2>{chapter.title}</h2><p className="dossier-summary">{chapter.summary}</p><p>{chapter.body}</p>{"related" in chapter && chapter.related && <a className="timeline-link" href={`#event-${eventSlug(chapter.related)}`}>Open {chapter.related} in the timeline <ChevronRight size={17}/></a>}</div><aside className="dossier-takeaways"><span>What defines this chapter</span><ol>{chapter.points.map((point,index)=><li key={point}><i>{String(index+1).padStart(2,"0")}</i><p>{point}</p></li>)}</ol></aside></article>
      </Tabs>
    </section>
  </main>;
}
