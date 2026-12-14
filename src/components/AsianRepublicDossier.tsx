import { SiteHeader } from "@/components/SiteHeader";

type Republic = "china" | "korea";

const dossiers = {
  china: {
    name: "Republic of China", short: "China (ROC)", mark: "中華", lead: "A republic that held the mainland and became an independent pole of the Cold Peace.",
    facts: [["Capital", "Beijing"], ["President", "Ma Ying-jeou"], ["Premier", "Chen Chien-jen"], ["Founded", "1912"]],
    chapters: [
      { year: "1912", title: "The republic begins", text: "The Republic of China traces its modern statehood to 1912. Its institutions weathered war, revolution and the struggle to reunify the country." },
      { year: "1945", title: "The Pacific settlement", text: "At the Treaty of Tokyo, the ROC represented Chinese sovereignty among the Allied powers. Taiwan returned to Chinese administration, and Japan renounced its claims in China." },
      { year: "1949", title: "The Shanghai Accords", text: "The surrender of the Communist revolutionary challenge ended large-scale civil conflict. The republic consolidated its authority on the mainland." },
      { year: "1964–67", title: "A nuclear power", text: "The republic conducted its first nuclear test in 1964 and a thermonuclear test in 1967, securing an independent place in the multipolar balance." },
      { year: "1975–2023", title: "The long democratic transition", text: "Provincial autonomy, legal opposition and competitive elections expanded over decades. A 2023 constitutional settlement completed the shift to democratic federal semi-presidential government." },
      { year: "2024–26", title: "Cohabitation in Beijing", text: "Ma Ying-jeou returned to the presidency in 2024. Premier Chen Chien-jen retained the confidence of a reformist and provincial coalition in the Legislative Yuan, requiring the two leaders to share executive authority." },
    ],
    note: "The ROC governs mainland China, Manchuria, Hainan and Taiwan. Tibet and Mongolia are independent. Its federal institutions retain Sun Yat-sen’s Five-Yuan constitutional model.",
  },
  korea: {
    name: "Republic of Korea", short: "Korea (ROK)", mark: "韓國", lead: "A single Korean republic shaped by liberation, reconstruction and the Cold Peace.",
    facts: [["Capital", "Seoul"], ["President", "Lee Jae-myung"], ["Head of government", "Han Seong-sook"], ["Established", "1947"]],
    chapters: [
      { year: "1945", title: "Liberation", text: "The Treaty of Tokyo ended Japanese rule in Korea. The Allies recognized a single sovereign Korean state and arranged a transitional administration." },
      { year: "1947", title: "A unified republic", text: "The Republic of Korea was established as one state. Its postwar settlement avoided a lasting partition of the peninsula." },
      { year: "1950–2000", title: "Changing leadership", text: "The historical directory follows Syngman Rhee in 1950, Park Chung-hee in 1975, Roh Tae-woo in 1990 and Kim Dae-jung in 2000, tracing the republic across successive political eras." },
      { year: "2026", title: "The modern republic", text: "Seoul remains the capital of the unified Republic of Korea. The revised 2026 directory lists Lee Jae-myung as president and Han Seong-sook as head of government." },
    ],
    note: "The 2026 directory lists Lee Jae-myung as president and Han Seong-sook as head of government.",
  },
} as const;

export function AsianRepublicDossier({ nation }: { nation: Republic }) {
  const dossier = dossiers[nation];
  return <main><SiteHeader/><article className={`asian-dossier asian-${nation}`}>
    <div className="asian-wrap"><a className="page-back" href="#leaders">← Back to 2026 nations</a>
      <header className="asian-hero"><div><p className="eyebrow">THE POLITICAL DIRECTORY · ASIA · 2026</p><h1>{dossier.name}</h1><p className="asian-lead">{dossier.lead}</p></div>{nation === "china" ? <img className="asian-hero-emblem" src="./images/roc/emblem.webp" alt="Emblem of the Republic of China"/> : <div className="asian-mark" aria-hidden="true">{dossier.mark}</div>}</header>
      <dl className="asian-facts">{dossier.facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {nation === "china" && <div className="roc-identity"><img src="./images/roc/flag.webp" alt="Flag of the Republic of China"/><span>Zhōnghuá Mínguó · 中華民國 · Federal semi-presidential republic</span></div>}
      <div className="asian-body"><div><p className="eyebrow">A COUNTRY THROUGH TIME</p><h2>From settlement to the present</h2><p className="asian-intro">{dossier.note}</p></div><div className="asian-chapters">{dossier.chapters.map(chapter=><section key={chapter.year}><time>{chapter.year}</time><div><h3>{chapter.title}</h3><p>{chapter.text}</p></div></section>)}</div></div>
      {nation === "china" && <RocDetails/>}
      <nav className="asian-siblings" aria-label="Other Asian dossier"><a href={nation === "china" ? "#nation-korea" : "#nation-china"}>Explore {nation === "china" ? "Korea (ROK)" : "China (ROC)"} →</a><a href="#leaders">All 2026 nations →</a></nav>
    </div></article></main>;
}

const rocPresidents = [
  ["1949–50", "Li Zongren", "Acting president; Shanghai settlement"],
  ["1950–75", "Chiang Kai-shek", "Reunification and reconstruction"],
  ["1975–78", "Yen Chia-kan", "Constitutional continuity"],
  ["1978–88", "Chiang Ching-kuo", "Early liberalization"],
  ["1988–2000", "Lee Teng-hui", "Federal and electoral reform"],
  ["2000–08", "Chen Shui-bian", "First opposition presidency"],
  ["2008–16", "Ma Ying-jeou", "Administrative modernization"],
  ["2016–24", "Tsai Ing-wen", "Democratic constitutional transition"],
  ["2024–", "Ma Ying-jeou", "Returned in cohabitation"],
] as const;
const rocPremiers = [
  ["1949–85", "Yan Xishan", "Reconstruction and industrialization"],
  ["1985–97", "Zhao Ziyang", "Market reform and provincial autonomy"],
  ["1997–2010", "Li Peng", "Constitutional transition"],
  ["2010–15", "Hu Jintao", "Competitive local elections"],
  ["2015–22", "Wang Yang", "Regional democratization"],
  ["2022–23", "Tsai Wenjing", "Constitutional drafting"],
  ["2023–", "Chen Chien-jen", "Parliamentary government"],
] as const;

function RocDetails() {
  return <div className="roc-details">
    <section className="roc-feature"><div><p className="eyebrow">THE FIVE-YUAN FEDERATION</p><h2>A republic built to share power</h2><p>The Executive Yuan administers the government under the Premier, while the Legislative Yuan passes laws and holds the cabinet to account. The Judicial Yuan reviews the constitution; the Examination Yuan protects the professional civil service; and the Control Yuan audits public authority.</p><p>Provinces and autonomous regions govern education, culture, regional transport and parts of policing. The federation controls defence, foreign affairs, currency and constitutional rights. Taiwan is a leading federal province and a source of the republic’s democratic practice.</p></div><aside><strong>2026</strong><span>Beijing · federal capital</span><span>Nanjing · historic republican capital</span><span>Shanghai · largest city</span><span>Taiwan · federal island province</span></aside></section>
    <section className="roc-leadership"><p className="eyebrow">NATIONAL LEADERSHIP · 1949–2026</p><h2>Two offices, one federation</h2><p>The presidency and the Executive Yuan followed different paths through reconstruction and democratization. These chronologies follow the supplied consolidated leadership list.</p><div className="roc-leader-columns"><div><h3>Presidents of the Republic</h3>{rocPresidents.map(([period,name,role])=><div className="roc-leader-row" key={period+name}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div><div><h3>Presidents of the Executive Yuan</h3>{rocPremiers.map(([period,name,role])=><div className="roc-leader-row" key={period+name}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div></div></section>
    <section className="roc-profile"><img src="./images/roc/ma-ying-jeou.jpg" alt="Portrait of President Ma Ying-jeou"/><div><p className="eyebrow">LEADER PROFILE</p><h2>Ma Ying-jeou</h2><p>Born in Kowloon in 1950 and raised in Taipei, Ma studied law before serving as Minister of Justice and mayor of Taipei. He held the presidency from 2008 to 2016 and returned in 2024 on a platform of constitutional stability and cautious foreign policy.</p><p>In 2026, Ma leads diplomacy and defence while Chen Chien-jen directs the cabinet with legislative support. Their cohabitation tests the balance between a nationally elected president and a parliamentary government.</p></div></section>
    <section className="roc-position"><p className="eyebrow">THE REPUBLIC IN 2026</p><h2>Power and pressure</h2><div><p>China’s industrial economy, nuclear deterrent and maritime reach give it a central role in the multipolar order. It tested its first nuclear device in 1964 and a thermonuclear weapon in 1967; its declared doctrine calls for minimum credible deterrence and no first use.</p><p>Federal politics must reconcile coastal and interior development, regional autonomy and national integration, environmental repair and an ageing population. The Pacific Settlement remains a foundation of its security even as naval competition with America produces recurring tension.</p></div></section>
  </div>;
}
