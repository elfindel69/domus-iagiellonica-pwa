import { SiteHeader } from "@/components/SiteHeader";

const milestones = [
  ["1925", "The Pahlavi dynasty", "Reza Shah establishes a new monarchy and pursues centralization and state-led modernization."],
  ["1941–78", "Reform and autocracy", "Mohammad Reza Shah succeeds his father. The White Revolution accelerates development, while inequality, repression and abuses by SAVAK erode legitimacy."],
  ["1978–80", "Revolution and compromise", "Mass protest nearly ends the monarchy. Shapour Bakhtiar's constitutional government, moderate religious figures and much of the regular army prevent any faction from monopolizing the revolution."],
  ["1980", "A parliamentary Crown", "Mohammad Reza Shah dies and Reza II accedes. A new constitution transfers executive government to a cabinet answerable to the Majles."],
  ["1990", "Institutional revision", "Prime Minister Hassan Habibi strengthens parliamentary oversight, judicial independence and predominantly elected provincial representation in the Senate."],
  ["2025–26", "Conservative government", "Ali Larijani takes office in 2025. The Shah remains a neutral head of state under mature parliamentary conventions."],
] as const;

const premiers = [
  ["1979–83", "Shapour Bakhtiar", "Liberal constitutionalist · founding settlement"],
  ["1983–88", "Mehdi Bazargan", "Religious liberal · civilian government"],
  ["1988–90", "Ali Amini", "Centrist · stabilization"],
  ["1990–98", "Hassan Habibi", "Centrist constitutionalist · 1990 revision"],
  ["1998–2000", "Mir Hossein Mousavi", "Social reformist · welfare and education"],
  ["2000–06", "Dariush Farzan", "Centrist reformist · administrative modernization"],
  ["2006–13", "Mohammad Khatami", "Liberal reformist · civil liberties"],
  ["2013–21", "Hassan Rouhani", "Centrist pragmatist · diplomacy and energy"],
  ["2021–25", "Mohammad Bagher Ghalibaf", "Conservative technocrat · infrastructure"],
  ["Since 2025", "Ali Larijani", "Constitutional conservative · institutional stability"],
] as const;

export function IranDossier() {
  return <main><SiteHeader/><article className="asian-dossier iran-dossier"><div className="asian-wrap">
    <a className="page-back" href="#leaders">← Back to 2026 nations</a>
    <header className="asian-hero"><div><p className="eyebrow">THE POLITICAL DIRECTORY · ASIA · 2026</p><h1>Imperial State of Iran</h1><p className="asian-lead">A Pahlavi Crown that survived revolution by accepting parliamentary government.</p></div><img className="iran-hero-arms" src="./images/iran/arms.png" alt="Lion and Sun arms beneath the Pahlavi crown"/></header>
    <dl className="asian-facts"><div><dt>Capital</dt><dd>Tehran</dd></div><div><dt>Shahanshah</dt><dd>Reza II</dd></div><div><dt>Prime Minister</dt><dd>Ali Larijani</dd></div><div><dt>Parliamentary settlement</dt><dd>1980</dd></div></dl>
    <div className="roc-identity"><img src="./images/iran/flag.webp" alt="Green, white and red Lion and Sun flag of Iran"/><span>Keshvar-e Shahanshahi-ye Iran · Constitutional parliamentary monarchy · Iranian rial</span></div>
    <div className="asian-body"><div><p className="eyebrow">A COUNTRY THROUGH TIME</p><h2>The Crown within the constitution</h2><p className="asian-intro">The decisive divergence came in 1979–80: constitutionalists kept the state together, ended royal autocracy and made the elected parliament the source of government. Reza II inherited a throne with national significance and limited political power.</p></div><div className="asian-chapters">{milestones.map(([year,title,body])=><section key={year}><time>{year}</time><div><h3>{title}</h3><p>{body}</p></div></section>)}</div></div>
    <div className="roc-details">
      <section className="roc-feature"><div><p className="eyebrow">CONSTITUTIONAL ORDER</p><h2>The Shah, Majles and Senate</h2><p>The Shah appoints the Prime Minister who commands confidence in the Majles, promulgates laws and represents Iran abroad. Government directs policy, finance, security and the armed forces; royal acts require ministerial countersignature. The Imperial Senate represents provinces and reviews legislation.</p><p>Independent courts and parliamentary oversight constrain security agencies. Twelver Shiism remains a historical religion of the Crown, while religious and secular parties compete without a supreme clerical office or veto over elected institutions.</p></div><aside><strong>2026</strong><span>Parliament · Majles and Imperial Senate</span><span>Official language · Persian</span><span>Currency · Iranian rial</span><span>Dynasty · House of Pahlavi, since 1925</span><span>National emblem · Lion and Sun</span></aside></section>
      <section className="roc-leadership"><p className="eyebrow">LEADERSHIP · 1925–2026</p><h2>Three Shahs, ten premiers</h2><p>Reza Shah founded the dynasty in 1925; Mohammad Reza Shah reigned from 1941 to 1980. Reza II has served as a constitutional sovereign since 1980 while successive prime ministers governed through Parliament.</p><div className="roc-leader-columns"><div><h3>Constitutional premiership · 1979–2000</h3>{premiers.slice(0,5).map(([period,name,role])=><div className="roc-leader-row" key={period}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div><div><h3>Constitutional premiership · 2000–2026</h3>{premiers.slice(5).map(([period,name,role])=><div className="roc-leader-row" key={period}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div></div></section>
      <section className="roc-profile"><img src="./images/iran/reza-ii.jpg" alt="Photograph of Reza Pahlavi, styled Reza II in this timeline"/><div><p className="eyebrow">LEADER PROFILE · REZA II</p><h2>A sovereign of restraint</h2><p>Born in Tehran in 1960, Reza Cyrus Pahlavi became Shah on 27 July 1980 after his father’s death. At nineteen, he accepted a monarchy under parliamentary audit, civilian control of the armed forces and competitive elections.</p><p>He married Yasmine Etemad-Amini in 1986; their eldest daughter, Princess Noor, is heir under equal primogeniture. His public work emphasizes Persian heritage, environmental restoration and reconciliation, while policy remains the responsibility of elected ministers.</p></div></section>
      <section className="roc-position"><p className="eyebrow">IRAN IN 2026</p><h2>Independent and interconnected</h2><div><p>Iran links the Persian Gulf, Central Asia and South Asia through energy, industry and trade. Oil and gas remain important alongside manufacturing, transport, technology and a civilian nuclear program under public oversight.</p><p>Larijani’s government balances conservative social politics with parliamentary institutions and pragmatic diplomacy. The monarchy’s long-term test is whether the habits of restraint established under Reza II endure through future elections and succession.</p></div></section>
    </div><nav className="asian-siblings" aria-label="Explore more nations"><a href="#nation-russia">Explore Russia →</a><a href="#leaders">All 2026 nations →</a></nav>
  </div></article></main>;
}
