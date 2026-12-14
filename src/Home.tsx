import { useEffect, useMemo, useState } from "react";
import { ArrowDown, CalendarDays, ChevronDown, ChevronRight, Crown, Globe2, Landmark, Map, Search, Shield, Sparkles, X } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import historicalLeaders from "@/data/leaders.json";
import { SiteHeader } from "@/components/SiteHeader";
import { eventSlug } from "@/lib/route";

type Kind = "dynasty" | "war" | "treaty" | "politics" | "space";
type TimelineEvent = { year:string; sort:number; era:string; title:string; text:string; place:string; type:Kind };
type Era = { id:string; label:string; short:string; years:string; color:string; thesis:string };
type LeaderRecord = { year:string; region:string; country:string; capital:string; leader:string; government:string; status:string; established:string };
type MapRecord = { year:string; image:string; countries:number; eyebrow:string; title:string; text:string };

const eras: Era[] = [
  { id:"restoration", label:"Restoration", short:"I", years:"1549–1698", color:"#e4bc38", thesis:"A surviving Jagiellonian line turns the Commonwealth into a hereditary power at the heart of Europe." },
  { id:"revolutions", label:"Reform & revolutions", short:"II", years:"1700–1796", color:"#bf7e2f", thesis:"Northern rivalry, constitutional reform and Atlantic revolution redraw the old order." },
  { id:"empires", label:"Industrial empires", short:"III", years:"1799–1900", color:"#9c4d39", thesis:"Industrial monarchies compete as borders, dynasties and political systems repeatedly realign." },
  { id:"worldwars", label:"World wars", short:"IV", years:"1910–1949", color:"#d1a82d", thesis:"Two compressed global wars elevate Poland–Lithuania and produce the Warsaw–Tokyo settlement." },
  { id:"coldpeace", label:"The Cold Peace", short:"V", years:"1950–1990", color:"#4e8a86", thesis:"Multipolar deterrence, decolonization and prestige competition replace a rigid ideological divide." },
  { id:"modern", label:"Multipolar order", short:"VI", years:"1990–2026", color:"#4472a4", thesis:"Cooperation deepens, then fractures as the post–Cold Peace system enters a new age of instability." },
];

const events: TimelineEvent[] = [
  { year:"1549",sort:1549,era:"restoration",title:"The dynasty survives",text:"Prince Stephan Jagiellon is born to Sigismund II Augustus and Barbara Radziwiłł, securing the continuation of the Jagiellonian line.",place:"Kraków",type:"dynasty" },
  { year:"1569",sort:1569,era:"restoration",title:"A hereditary Commonwealth",text:"The Union of Lublin transforms Poland and Lithuania into a hereditary Commonwealth monarchy and consolidates dynastic authority.",place:"Lublin",type:"treaty" },
  { year:"1572",sort:1572,era:"restoration",title:"Stefan I crowned",text:"On the death of Sigismund II Augustus, Stephan Jagiellon becomes the first king of the hereditary Polish–Lithuanian Commonwealth.",place:"Kraków",type:"dynasty" },
  { year:"1618–1648",sort:1618,era:"restoration",title:"Thirty Years’ War",text:"The Commonwealth backs the Catholic coalition while suppressing Protestant-supported noble revolts at home.",place:"Central Europe",type:"war" },
  { year:"1629",sort:1629,era:"restoration",title:"Baltic frontier secured",text:"The Polish–Swedish war ends with Riga and Livonia remaining under Commonwealth authority.",place:"Baltic Sea",type:"treaty" },
  { year:"1683",sort:1683,era:"restoration",title:"Battle of Vienna",text:"Polish–Lithuanian and Austrian armies defeat the Ottoman offensive, preserving the Central European balance.",place:"Vienna",type:"war" },
  { year:"1700–1721",sort:1700,era:"revolutions",title:"Great Northern War",text:"Poland–Lithuania loses Ducal Prussia to Brandenburg; Russia gains Baltic territories, and for peace in the Baltic the Commonwealth cedes Kyiv and the left bank of the Dnieper to Russia.",place:"Northern Europe",type:"war" },
  { year:"1756–1763",sort:1756,era:"revolutions",title:"Prussia capitulates",text:"The Seven Years’ War restores Ducal Prussia to the Commonwealth while Brandenburg recovers Pomerania; Prussia capitulates and returns Silesia to Austria.",place:"Prussia",type:"war" },
  { year:"1776–1783",sort:1776,era:"revolutions",title:"A royal America",text:"The American War of Independence secures the former colonies’ independence; in 1789 George Washington is crowned George I of the Federal Kingdom of America.",place:"North America",type:"politics" },
  { year:"3 May 1792",sort:1792,era:"revolutions",title:"The Commonwealth Constitution",text:"The new constitution strengthens the hereditary crown while formally establishing constitutional government.",place:"Warsaw",type:"treaty" },
  { year:"1789–1801",sort:1793,era:"revolutions",title:"French Revolution",text:"The Bourbon monarchy falls, opening a prolonged republican and revolutionary era in France.",place:"France",type:"politics" },
  { year:"1800–1810",sort:1800,era:"empires",title:"Second Northern War",text:"The Commonwealth defeats Brandenburg and establishes its frontier on the Oder in the Lubusz sector.",place:"Central Europe",type:"war" },
  { year:"1805",sort:1805,era:"empires",title:"The Italian Empire",text:"Napoleon I becomes Emperor of Italy and founds the imperial House of Buonaparte.",place:"Italy",type:"dynasty" },
  { year:"1822–1825",sort:1822,era:"empires",title:"Silesian War",text:"Poland–Lithuania and Russia defeat Austria; the Commonwealth acquires Silesia up to the Neisse, while Austria keeps Opava and Teschen. Galicia, never partitioned, remains Polish–Lithuanian.",place:"Silesia",type:"war" },
  { year:"1852",sort:1852,era:"empires",title:"French Empire restored",text:"Louis-Napoléon Bonaparte replaces the republic with a new French Empire.",place:"Paris",type:"politics" },
  { year:"1866",sort:1866,era:"empires",title:"German reorganization",text:"The Brandenburg–Austrian War reorganizes the German states under Prussian-Brandenburg leadership.",place:"German states",type:"war" },
  { year:"1870",sort:1870,era:"empires",title:"Orléanist restoration",text:"The Franco–German War ends the French Empire and restores the Orléanist monarchy.",place:"France",type:"dynasty" },
  { year:"1900",sort:1900,era:"empires",title:"Italian Republic proclaimed",text:"The Buonaparte dynasty is overthrown and Italy becomes a republic.",place:"Rome",type:"politics" },
  { year:"28 Jun 1914",sort:1914,era:"worldwars",title:"The July Crisis begins",text:"The assassination of Franz Ferdinand at Sarajevo triggers the diplomatic crisis that becomes the First World War.",place:"Sarajevo",type:"war" },
  { year:"1917–1918",sort:1917,era:"worldwars",title:"Grand Eastern Offensive",text:"Józef Piłsudski breaks the Austro–Hungarian front, reaches the approaches to Vienna and coordinates with Romania.",place:"Eastern Front",type:"war" },
  { year:"15 Mar 1918",sort:1918,era:"worldwars",title:"The dual armistice",text:"The synchronized Stettin and Rethondes armistices end the First World War on both European fronts.",place:"Stettin · Rethondes",type:"treaty" },
  { year:"Jan 1919",sort:1919,era:"worldwars",title:"Versailles System",text:"The settlement recognizes a larger Commonwealth while disarming Germany and imposing reparations.",place:"Versailles",type:"treaty" },
  { year:"1921",sort:1921,era:"worldwars",title:"Treaty of Riga",text:"The Commonwealth recognizes Ukraine’s independence; Galicia and Volhynia remain in the Commonwealth.",place:"Riga",type:"treaty" },
  { year:"1925",sort:1925,era:"worldwars",title:"White victory in Russia",text:"The Russian Civil War ends in monarchist victory; Michael II is crowned in 1926 and the 1930 constitution limits the monarch’s powers.",place:"Russia",type:"politics" },
  { year:"1933",sort:1933,era:"worldwars",title:"Hugenberg takes power",text:"Alfred Hugenberg becomes German chancellor under Kaiser Wilhelm III, and Adolf Hitler is politically discredited. In 1934 Ernst Röhm re-creates the DAP, whose SA rivals the regular army.",place:"Berlin",type:"politics" },
  { year:"1 Sep 1939",sort:1939,era:"worldwars",title:"Germany invades the Commonwealth",text:"The invasion of Poland–Lithuania begins the Second World War; France and Britain launch a Rhineland offensive three days later.",place:"Poland–Lithuania",type:"war" },
  { year:"Spring 1941",sort:1941,era:"worldwars",title:"Black Hussar Offensive",text:"Commonwealth forces liberate Gdańsk and Kraków, restoring the prewar frontier.",place:"Eastern Front",type:"war" },
  { year:"3 Mar 1942",sort:1942.2,era:"worldwars",title:"Berlin falls",text:"Allied armies capture Berlin; Germany signs unconditional surrender two days later.",place:"Berlin",type:"war" },
  { year:"1 Sep 1942",sort:1942.7,era:"worldwars",title:"Treaty of Warsaw",text:"Germany becomes a demilitarized constitutional federation; Austria is neutralized and the Danubian Stabilization Commission is created.",place:"Warsaw",type:"treaty" },
  { year:"12 Oct 1945",sort:1945,era:"worldwars",title:"Treaty of Tokyo",text:"Six weeks after Japan’s surrender on 2 September, the treaty settles Asia and the Pacific: Korea is unified, Taiwan returns to China and Asian decolonization accelerates.",place:"Tokyo",type:"treaty" },
  { year:"1947",sort:1947,era:"worldwars",title:"Polish–Ukrainian treaty",text:"The Commonwealth cedes the Stanisławów and Tarnopol regions to Ukraine in exchange for Ukrainian neutrality and guarantees for the Polish minority.",place:"Warsaw · Kyiv",type:"treaty" },
  { year:"1948",sort:1948,era:"worldwars",title:"Israel’s independence",text:"Israel is founded with Tel Aviv as its capital and Jerusalem under international status; after the first Arab–Israeli war the West Bank passes to Jordan and Gaza to Egypt.",place:"Tel Aviv",type:"politics" },
  { year:"1949",sort:1949,era:"worldwars",title:"Shanghai Accords",text:"The Communist revolutionary challenge ends and the Republic of China consolidates control.",place:"Shanghai",type:"treaty" },
  { year:"1954",sort:1954,era:"coldpeace",title:"Crimea to Ukraine",text:"Russia transfers Crimea to Ukraine but keeps a long-term lease on the Sevastopol naval base.",place:"Crimea",type:"treaty" },
  { year:"1955",sort:1954.5,era:"coldpeace",title:"A royal Vietnam",text:"The Geneva Accords recognize Vietnamese, Laotian and Cambodian independence; Vietnam becomes a unified constitutional monarchy under the Nguyễn dynasty.",place:"Geneva",type:"treaty" },
  { year:"1955",sort:1955,era:"coldpeace",title:"Royal Space Commission",text:"The Federal Kingdom of America founds its space commission as Russian and European programs expand.",place:"Federal Kingdom of America",type:"space" },
  { year:"1957",sort:1957,era:"coldpeace",title:"Sputnik I",text:"The Russian Empire places the first artificial satellite into orbit.",place:"Earth orbit",type:"space" },
  { year:"1959",sort:1959,era:"coldpeace",title:"Cuba’s democratic revolution",text:"Batista falls to a democratic revolution led by the Ortodoxo and Directorio movements; Fidel Castro remains a marginal opponent and the 1940 Constitution is restored.",place:"Havana",type:"politics" },
  { year:"1966",sort:1966,era:"coldpeace",title:"SALC I",text:"The first Strategic Arms Limitation Convention limits strategic systems and formalizes verification.",place:"Multilateral",type:"treaty" },
  { year:"20 Jul 1969",sort:1969,era:"coldpeace",title:"Apollo 11",text:"The Federal Kingdom of America achieves the first crewed Moon landing.",place:"The Moon",type:"space" },
  { year:"1974–1977",sort:1974,era:"coldpeace",title:"Iberian transitions",text:"Portugal’s liberal Carnation Revolution ends the Estado Novo and leads to a democratic republic in 1976; Spain, a monarchy under Juan III since 1946, holds its first free elections in 1977.",place:"Lisbon · Madrid",type:"politics" },
  { year:"1980",sort:1980,era:"coldpeace",title:"European Confederation",text:"The Brussels Treaty creates an economic, diplomatic, defense, nuclear and space-policy union.",place:"Brussels",type:"treaty" },
  { year:"1983",sort:1983,era:"coldpeace",title:"Mutual Assured Restraint",text:"The Treaty of Vienna reinforces strategic stability and codifies crisis-management norms.",place:"Vienna",type:"treaty" },
  { year:"1989",sort:1989,era:"coldpeace",title:"START-A",text:"The great powers begin verified reductions of deployed nuclear forces.",place:"Multilateral",type:"treaty" },
  { year:"1990",sort:1990,era:"modern",title:"A cooperative order",text:"The Cold Peace yields to a more cooperative, still multipolar system; Hubble launches as a joint FKA–European project.",place:"Global",type:"space" },
  { year:"1992–1994",sort:1992,era:"modern",title:"Federations endure",text:"Czechoslovakia, Russia and Yugoslavia federalize, avoiding several of the fractures of our timeline; Russia keeps its permanent Security Council seat.",place:"Europe · Eurasia",type:"politics" },
  { year:"1993",sort:1993,era:"modern",title:"Hermes takes flight",text:"Europe’s Hermes reusable spacecraft makes its first flight.",place:"European Confederation",type:"space" },
  { year:"1998",sort:1998,era:"modern",title:"International Space Station",text:"Former Cold Peace rivals launch a shared orbital project.",place:"Low Earth orbit",type:"space" },
  { year:"2014–2015",sort:2014,era:"modern",title:"Scotland leaves",text:"Scotland votes for independence in 2014 and becomes a republic in 2015.",place:"Edinburgh",type:"politics" },
  { year:"2016",sort:2016,era:"modern",title:"The Sevastopol crisis",text:"A dispute over Russia’s Sevastopol lease and the rights of Crimea’s Russian speakers sets Kyiv against Moscow: the first major post–Cold Peace security crisis. Crimea remains Ukrainian.",place:"Crimea",type:"politics" },
  { year:"2020",sort:2020,era:"modern",title:"Ireland reunified",text:"A negotiated settlement ends the island’s partition.",place:"Ireland",type:"treaty" },
  { year:"24 Feb 2022",sort:2022,era:"modern",title:"Invasion of Ukraine",text:"Growing out of the Sevastopol dispute, Russia’s invasion starts the Russo-Ukrainian War. Kyiv and Odesa hold, the front stabilizes in the east and Crimea remains Ukrainian.",place:"Ukraine",type:"war" },
  { year:"1 Jan 2023",sort:2023,era:"modern",title:"Republic of Canada",text:"Canada proclaims a republic.",place:"Ottawa",type:"politics" },
  { year:"3–10 Apr 2026",sort:2026,era:"modern",title:"Artemis II",text:"A joint FKA–Canadian crewed lunar mission marks the return of sustained cislunar exploration.",place:"Cislunar space",type:"space" },
];

const allLeaders = historicalLeaders as LeaderRecord[];
const leaderYears = ["1815","1836","1875","1900","1920","1936","1950","1975","1990","2000","2026"];
const mapRecords: MapRecord[] = [
  {year:"1815",image:"./world-map-1815.png",countries:87,eyebrow:"AFTER THE NAPOLEONIC WARS",title:"The restored order",text:"The great dynastic powers negotiate a new balance after the revolutionary wars. The Commonwealth, imperial Russia and a royal America already mark this world’s different course."},
  {year:"1836",image:"./world-map-1836.png",countries:83,eyebrow:"THE EARLY INDUSTRIAL AGE",title:"A changing old world",text:"The nineteenth-century order extends across Europe and overseas possessions, while new republics and monarchies take shape in the Americas."},
  {year:"1875",image:"./world-map-1875.png",countries:91,eyebrow:"THE AGE OF EMPIRES",title:"Industrial frontiers",text:"Industrial powers and overseas empires redraw the political map as independent states and protectorates coexist across five continents."},
  {year:"1900",image:"./world-map-1900.png",countries:74,eyebrow:"AT THE TURN OF THE CENTURY",title:"A crowded imperial world",text:"The great empires reach across continents, with the Commonwealth, Austria–Hungary, Germany, Russia and France among the central powers of Europe."},
  {year:"1920",image:"./world-map-1920.png",countries:79,eyebrow:"AFTER THE GREAT WAR",title:"The interwar settlement",text:"The First World War leaves changed borders and political systems. European monarchies, new republics and colonial dependencies enter an unsettled interwar age."},
  {year:"1936",image:"./world-map-1936.png",countries:78,eyebrow:"THE WORLD BEFORE THE STORM",title:"Imperial frontiers",text:"A restored Russian monarchy, the Jagiellonian Commonwealth and a crowned France face Hugenberg’s nationalist Germany. Colonial empires still span continents."},
  {year:"1950",image:"./world-map-1950.png",countries:82,eyebrow:"THE WARSAW SYSTEM",title:"A reconstructed world",text:"Eight years after Germany’s defeat and five after Tokyo, constitutional restorations coexist with the first independent states of the post-imperial era."},
  {year:"1975",image:"./world-map-1975.png",countries:141,eyebrow:"THE COLD PEACE",title:"Decolonization complete",text:"The old overseas empires have largely receded. A multipolar balance links nuclear restraint, regional monarchies and newly sovereign states across Africa and Asia."},
  {year:"2026",image:"./world-map-2026.png",countries:152,eyebrow:"THE POST–COLD PEACE ORDER",title:"Familiar continents. Different powers.",text:"The Commonwealth dominates the Baltic–Carpathian axis, Russia remains an imperial federation, and constitutional crowns endure across much of Europe."},
];

const typeMeta = { dynasty:{label:"Dynasty",icon:Crown}, war:{label:"Conflict",icon:Shield}, treaty:{label:"Settlement",icon:Landmark}, politics:{label:"Politics",icon:Globe2}, space:{label:"Space",icon:Sparkles} };

export default function Home() {
  const [era,setEra] = useState("all");
  const [query,setQuery] = useState("");
  const [selected,setSelected] = useState<TimelineEvent>(events[0]);
  const [mapYear,setMapYear] = useState("1936");
  const [leaderYear,setLeaderYear] = useState("2026");
  const [leaderRegion,setLeaderRegion] = useState("All regions");
  const [leaderQuery,setLeaderQuery] = useState("");
  const [leaderLimit,setLeaderLimit] = useState(12);
  const filtered = useMemo(() => events.filter(e => (era === "all" || e.era === era) && (!query.trim() || `${e.year} ${e.title} ${e.text} ${e.place}`.toLowerCase().includes(query.trim().toLowerCase()))),[era,query]);
  const currentEra = eras.find(e => e.id === selected.era) ?? eras[0];
  const SelectedIcon = typeMeta[selected.type].icon;
  const activeMap = mapRecords.find(map => map.year === mapYear) ?? mapRecords[0];
  const regions = useMemo(() => ["All regions", ...new Set(allLeaders.filter(item=>item.year===leaderYear).map(item=>item.region))],[leaderYear]);
  const filteredLeaders = useMemo(() => allLeaders.filter(item => item.year === leaderYear && (leaderRegion === "All regions" || item.region === leaderRegion) && (!leaderQuery.trim() || `${item.country} ${item.capital} ${item.leader} ${item.government} ${item.status}`.toLowerCase().includes(leaderQuery.trim().toLowerCase()))),[leaderYear,leaderRegion,leaderQuery]);
  const chooseLeaderYear = (value:string) => { setLeaderYear(value); setLeaderRegion("All regions"); setLeaderLimit(12); };
  const chooseEra = (value:string) => { setEra(value); const first = events.find(e => value === "all" || e.era === value); if(first) setSelected(first); };


  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash.startsWith("event-")) return;
      const match = events.find(item => eventSlug(item.title) === hash.slice(6));
      if (!match) return;
      setSelected(match); setEra(match.era);
      requestAnimationFrame(() => document.getElementById("timeline")?.scrollIntoView());
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    const context = (document as Document & { modelContext?: { registerTool:(tool:unknown,options?:{signal:AbortSignal})=>void|Promise<void> } }).modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    void Promise.resolve(context.registerTool({
      name:"explore_timeline",
      title:"Explore the Domus Iagiellonica timeline",
      description:"Filter the visible alternate-history timeline by era or search phrase and optionally open a matching event.",
      inputSchema:{type:"object",properties:{era:{type:"string",enum:["all",...eras.map(e=>e.id)]},query:{type:"string"},eventTitle:{type:"string"}},additionalProperties:false},
      annotations:{readOnlyHint:false,untrustedContentHint:false},
      execute(input:unknown){
        if (!input || typeof input !== "object") throw new Error("Input must be an object.");
        const data=input as {era?:string;query?:string;eventTitle?:string};
        if(data.era && data.era!=="all" && !eras.some(e=>e.id===data.era)) throw new Error("Unknown era.");
        if(data.era) chooseEra(data.era);
        if(typeof data.query==="string") setQuery(data.query);
        if(data.eventTitle){const found=events.find(e=>e.title.toLowerCase()===data.eventTitle!.toLowerCase());if(!found) throw new Error("Event not found.");setSelected(found);setEra(found.era);}
        return {era:data.era??"all",query:data.query??"",selectedEvent:data.eventTitle??null};
      }
    },{signal:lifecycle.signal})).catch(()=>undefined);
    return ()=>lifecycle.abort();
  },[]);

  return <main>
    <SiteHeader />

    <section className="intro" id="top">
      <div className="intro-copy"><span className="eyebrow"><Crown size={15}/> A HISTORY THAT TOOK ANOTHER TURN</span><h1>The house that<br/><em>changed the world.</em></h1><p>From the survival of the Jagiellonian dynasty to the fractures of the post–Cold Peace order: 477 years of alternate history, traced through crowns, wars, treaties and the conquest of space.</p><a className="primary-action" href="#timeline">Enter the timeline <ArrowDown size={17}/></a></div>
      <div className="intro-crest" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><img src="./domus-logo.png" alt=""/><span className="coordinate coordinate-a">51.9194° N</span><span className="coordinate coordinate-b">19.1451° E</span></div>
      <div className="intro-stats" aria-label="Timeline overview"><div><b>477</b><span>years of divergence</span></div><div><b>6</b><span>historical eras</span></div><div><b>1942</b><span>the Warsaw settlement</span></div></div>
    </section>

    <section className="timeline-section" id="timeline">
      <div className="section-heading"><div><span className="section-number">01</span><p className="eyebrow">THE LONG VIEW</p><h2>A world in motion</h2></div><p>Select an era, search the archive, then open any event for its place in the larger story.</p></div>
      <Tabs value={era} onValueChange={chooseEra} className="era-tabs"><TabsList className="era-list" aria-label="Historical eras"><TabsTrigger value="all" className="era-trigger"><span>00</span>All eras<small>1549–2026</small></TabsTrigger>{eras.map(e=><TabsTrigger key={e.id} value={e.id} className="era-trigger"><span>{e.short.padStart(2,"0")}</span>{e.label}<small>{e.years}</small></TabsTrigger>)}</TabsList></Tabs>
      <div className="timeline-toolbar"><label className="search-box"><Search size={18}/><span className="sr-only">Search the timeline</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a place, event or year…"/>{query&&<button onClick={()=>setQuery("")} aria-label="Clear search"><X size={16}/></button>}</label><span className="result-count">{filtered.length} {filtered.length===1?"event":"events"}</span></div>
      <div className="timeline-workspace">
        <div className="event-list" aria-label="Timeline events">{filtered.length?filtered.map(event=>{const m=typeMeta[event.type],Icon=m.icon,eEra=eras.find(e=>e.id===event.era)!;return <button key={`${event.sort}-${event.title}`} className={`event-row ${event===selected?"active":""}`} onClick={()=>setSelected(event)}><span className="event-year">{event.year}</span><span className="event-node" style={{"--event-color":eEra.color} as React.CSSProperties}><i/></span><span className="event-copy"><b>{event.title}</b><small><Icon size={14}/> {m.label} · {event.place}</small></span><ChevronRight className="event-arrow" size={19}/></button>}):<div className="empty-state"><Search size={24}/><b>No event found</b><span>Try another place, title or year.</span></div>}</div>
        <aside className="event-focus" style={{"--era-color":currentEra.color} as React.CSSProperties}><div className="focus-topline"><span>{currentEra.label}</span><span>{currentEra.years}</span></div><div className="focus-icon"><SelectedIcon size={23}/></div><time>{selected.year}</time><h3>{selected.title}</h3><p>{selected.text}</p><div className="place-line"><Globe2 size={16}/><span>{selected.place}</span></div><blockquote>“{currentEra.thesis}”</blockquote><div className="focus-index">{String(events.indexOf(selected)+1).padStart(2,"0")}<span>/</span>{events.length}</div></aside>
      </div>
    </section>

    <section className="world-section" id="world">
      <div className="map-copy"><span className="section-number light">03</span><p className="eyebrow">{activeMap.eyebrow}</p><p className="map-year">{activeMap.year}</p><h2>{activeMap.title}</h2><p>{activeMap.text}</p><div className="map-metric"><Map size={19}/><b>{activeMap.countries}</b><span>political entities represented</span></div></div>
      <div className="atlas-view">
        <Tabs value={mapYear} onValueChange={setMapYear}><TabsList className="map-tabs" aria-label="Political map years">{mapRecords.map(map=><TabsTrigger key={map.year} value={map.year} className="map-trigger">{map.year}</TabsTrigger>)}</TabsList></Tabs>
        <figure className="map-frame"><img key={activeMap.year} src={activeMap.image} alt={`Political map of the Domus Iagiellonica world in ${activeMap.year}`}/><figcaption><span>Political boundaries · {activeMap.year}</span><span>{mapRecords.findIndex(map=>map.year===activeMap.year)+1} / {mapRecords.length} · Domus Iagiellonica atlas</span></figcaption></figure>
      </div>
    </section>

    <section className="dossier-links" id="dossiers">
      <div className="section-heading"><div><span className="section-number">04</span><p className="eyebrow">THE LORE ARCHIVE</p><h2>Explore the dossiers</h2></div><p>Explore the Cold Peace and the nations that shaped the modern world.</p></div>
      <div className="dossier-link-grid">
        <a href="#cold-peace"><span>1945–1990 · ERA</span><h3>The Cold Peace</h3><p>Deterrence, decolonization and the space race.</p><ChevronRight size={21}/></a>
        <a href="#nation-plc"><span>2026 · EUROPE</span><h3>Poland–Lithuania</h3><p>The Jagiellonian Commonwealth.</p><ChevronRight size={21}/></a>
        <a href="#nation-fka"><span>2026 · AMERICAS</span><h3>Federal Kingdom of America</h3><p>The House of Washington.</p><ChevronRight size={21}/></a>
        <a href="#nation-russia"><span>2026 · EURASIA</span><h3>Russia</h3><p>The restored Romanov federation.</p><ChevronRight size={21}/></a>
        <a href="#nation-france"><span>2026 · EUROPE</span><h3>Orléans France</h3><p>A constitutional crown beneath the lilies.</p><ChevronRight size={21}/></a>
        <a href="#nation-germany"><span>2026 · EUROPE</span><h3>Federal German Empire</h3><p>The reconciled Hohenzollern monarchy.</p><ChevronRight size={21}/></a>
        <a href="#nation-china"><span>2026 · ASIA</span><h3>Republic of China</h3><p>The mainland republic after the Shanghai Accords.</p><ChevronRight size={21}/></a>
        <a href="#nation-korea"><span>2026 · ASIA</span><h3>Republic of Korea</h3><p>A unified peninsula since the postwar settlement.</p><ChevronRight size={21}/></a>
        <a href="#nation-italy"><span>2026 · EUROPE</span><h3>Kingdom of Italy</h3><p>The restored Savoy monarchy and federal parliament.</p><ChevronRight size={21}/></a>
        <a href="#nation-uk"><span>2026 · EUROPE</span><h3>England & Wales</h3><p>The reconstituted United Kingdom under Charles III.</p><ChevronRight size={21}/></a>
        <a href="#nation-iran"><span>2026 · ASIA</span><h3>Pahlavi Iran</h3><p>A parliamentary Crown after the 1980 settlement.</p><ChevronRight size={21}/></a>
        <a href="#nation-austria"><span>2026 · EUROPE</span><h3>Archduchy of Austria</h3><p>A neutral Habsburg monarchy at the heart of the Danube.</p><ChevronRight size={21}/></a>
      </div>
    </section>

    <section className="leaders-section" id="leaders">
      <div className="section-heading compact"><div><span className="section-number">05</span><p className="eyebrow">THE POLITICAL DIRECTORY</p><h2>Leaders across eras</h2></div><p>Browse heads of state, governments and political systems at eleven turning points from 1815 to the multipolar present.</p></div>
      <Tabs value={leaderYear} onValueChange={chooseLeaderYear} className="leader-years"><TabsList className="leader-year-list" aria-label="Leader directory years">{leaderYears.map(year=><TabsTrigger key={year} value={year} className="leader-year-trigger"><span>{year}</span><small>{allLeaders.filter(item=>item.year===year).length} states</small></TabsTrigger>)}</TabsList></Tabs>
      <div className="leader-toolbar">
        <label className="search-box leader-search"><Search size={18}/><span className="sr-only">Search leaders and countries</span><input value={leaderQuery} onChange={event=>{setLeaderQuery(event.target.value);setLeaderLimit(12)}} placeholder="Country, capital, leader or political system…"/>{leaderQuery&&<button onClick={()=>setLeaderQuery("")} aria-label="Clear leader search"><X size={16}/></button>}</label>
        <label className="region-select"><span className="sr-only">Filter by region</span><Globe2 size={17}/><select value={leaderRegion} onChange={event=>{setLeaderRegion(event.target.value);setLeaderLimit(12)}}>{regions.map(region=><option key={region}>{region}</option>)}</select><ChevronDown size={16}/></label>
        <span className="result-count">{filteredLeaders.length} {filteredLeaders.length===1?"record":"records"}</span>
      </div>
      {filteredLeaders.length ? <><div className="leader-grid">{filteredLeaders.slice(0,leaderLimit).map((leader,index)=><article className="leader-card" key={`${leader.year}-${leader.region}-${leader.country}`}><div className="leader-card-top"><span style={{background:`hsl(${(index*37+Number(leader.year))%360} 48% 38%)`}}/><small>{leader.region} · {String(index+1).padStart(2,"0")}</small></div><p>{leader.capital.toUpperCase()}</p><h3>{leader.country}</h3><dl><div><dt>Head of state</dt><dd>{leader.leader||"—"}</dd></div><div><dt>Government</dt><dd>{leader.government||"—"}</dd></div><div><dt>System</dt><dd>{leader.status||"—"}</dd></div>{leader.established&&<div><dt>Established</dt><dd>{leader.established}</dd></div>}</dl>{leader.year === "2026" && <a className="leader-detail-link" href={leader.country === "China (ROC)" ? "#nation-china" : leader.country === "Korea (ROK)" ? "#nation-korea" : `#nation-${encodeURIComponent(leader.country.toLowerCase())}`} aria-label={`Open ${leader.country} dossier`}>Open country dossier <ChevronRight size={16}/></a>}</article>)}</div>{leaderLimit<filteredLeaders.length&&<button className="load-more" onClick={()=>setLeaderLimit(limit=>limit+12)}>Show 12 more <ArrowDown size={17}/></button>}</> : <div className="leader-empty"><Search size={25}/><b>No matching government</b><span>Try another region, country or leader.</span></div>}
    </section>

    <section className="structures-section"><p className="eyebrow">THE FIVE ORDERS</p><div className="structure-line">{[["16th–19th c.","First Pax Jagiellonica"],["1918–1939","Versailles System"],["1942–1990","Warsaw System"],["1945–1990","Cold Peace"],["2016–present","Post–Cold Peace Crisis"]].map(([date,name],i)=><div key={name}><span>{String(i+1).padStart(2,"0")}</span><small>{date}</small><b>{name}</b></div>)}</div></section>
    <footer><div><img src="./domus-logo.png" alt=""/><span><b>Domus Iagiellonica</b><small>An Elfindel69 Timeline</small></span></div><p>Alternate history archive · 1549–2026</p><a href="#top">Back to top <CalendarDays size={15}/></a></footer>
  </main>;
}
