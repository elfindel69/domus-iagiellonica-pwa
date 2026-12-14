import { SiteHeader } from "@/components/SiteHeader";

const milestones = [
  ["1867–1918", "The imperial heartland", "The Austrian hereditary lands form the Habsburg core of the Dual Monarchy. After the Great War, Austria-Hungary capitulates on 17 February 1918."],
  ["1919–33", "A reduced republic", "The Treaty of Saint-Germain establishes a smaller Austrian republic. Economic weakness and political polarization mark the interwar years."],
  ["1933–42", "Dictatorship and annexation", "Dollfuss and Schuschnigg build an authoritarian corporatist state. Germany annexes Austria in 1938; Allied liberation ends the Anschluss in 1942."],
  ["1943–55", "The archducal restoration", "Under Allied supervision, Otto I becomes constitutional Archduke in 1943. The federal institutions are rebuilt, and the Vienna State Treaty restores sovereignty and permanent neutrality in 1955."],
  ["1980–2011", "A European neutral", "Austria is a founding member of the European Confederation in 1980. Neutrality and social partnership anchor its role as a diplomatic center during the Cold Peace."],
  ["Since 2011", "Karl II's reign", "Karl II succeeds Otto I, pledges himself to the federal constitution and governs through elected chancellors. Christian Stocker has headed the government since 2025."],
] as const;

const earlyChancellors = [
  ["1943–45", "Karl Renner", "SPÖ · provisional reconstruction"],
  ["1945–53", "Leopold Figl", "ÖVP · democratic consolidation"],
  ["1953–61", "Julius Raab", "ÖVP · sovereignty and State Treaty"],
  ["1961–64", "Alfons Gorbach", "ÖVP"],
  ["1964–70", "Josef Klaus", "ÖVP"],
  ["1970–83", "Bruno Kreisky", "SPÖ · reform and active neutrality"],
  ["1983–86", "Fred Sinowatz", "SPÖ"],
  ["1986–97", "Franz Vranitzky", "SPÖ · European realignment"],
  ["1997–2000", "Viktor Klima", "SPÖ"],
] as const;
const recentChancellors = [
  ["2000–07", "Wolfgang Schüssel", "ÖVP"],
  ["2007–08", "Alfred Gusenbauer", "SPÖ"],
  ["2008–16", "Werner Faymann", "SPÖ"],
  ["2016–17", "Christian Kern", "SPÖ"],
  ["2017–19 · 2020–21", "Sebastian Kurz", "ÖVP"],
  ["2019–20", "Brigitte Bierlein", "Independent · transition"],
  ["2021", "Alexander Schallenberg", "ÖVP"],
  ["2021–25", "Karl Nehammer", "ÖVP"],
  ["Since 2025", "Christian Stocker", "ÖVP · federal stability"],
] as const;

export function AustriaDossier() {
  return <main><SiteHeader/><article className="asian-dossier austria-dossier"><div className="asian-wrap">
    <a className="page-back" href="#leaders">← Back to 2026 nations</a>
    <header className="asian-hero"><div><p className="eyebrow">THE POLITICAL DIRECTORY · EUROPE · 2026</p><h1>Archduchy of Austria</h1><p className="asian-lead">A federal Habsburg monarchy whose neutrality and democratic institutions give Vienna a distinctive place in Europe.</p></div><img className="austria-hero-arms" src="./images/austria/arms.png" alt="Coat of arms of Austria"/></header>
    <dl className="asian-facts"><div><dt>Capital</dt><dd>Vienna</dd></div><div><dt>Archduke</dt><dd>Karl II</dd></div><div><dt>Federal Chancellor</dt><dd>Christian Stocker</dd></div><div><dt>Restoration</dt><dd>1943</dd></div></dl>
    <div className="roc-identity"><img src="./images/austria/flag.webp" alt="Red, white and red Austrian flag"/><span>Erzherzogtum Österreich · Federal constitutional monarchy · Austrian schilling</span></div>
    <div className="asian-body"><div><p className="eyebrow">A COUNTRY THROUGH TIME</p><h2>From empire to neutral archduchy</h2><p className="asian-intro">The restoration did not revive Austria-Hungary. It paired a hereditary head of state with parliamentary government, nine federal Länder and a permanent commitment to neutrality.</p></div><div className="asian-chapters">{milestones.map(([year,title,body])=><section key={year}><time>{year}</time><div><h3>{title}</h3><p>{body}</p></div></section>)}</div></div>
    <div className="roc-details">
      <section className="roc-feature"><div><p className="eyebrow">CONSTITUTIONAL ORDER</p><h2>Crown, parliament and Länder</h2><p>The archduke represents constitutional continuity, promulgates legislation and formally appoints a chancellor who commands the Nationalrat’s confidence. Executive policy belongs to the chancellor and cabinet. Reserve powers are narrowly defined, and the monarch is expected to remain above party politics.</p><p>The directly elected Nationalrat is the principal legislative chamber; the Bundesrat represents the nine Länder. Regional autonomy protects Alpine identities and the Slovene, Croatian and Hungarian minority communities. Vienna is both the capital and a Land.</p></div><aside><strong>2026</strong><span>Legislature · Nationalrat and Bundesrat</span><span>Language · German</span><span>Currency · Austrian schilling</span><span>Motto · Viribus Unitis</span><span>Anthem · Land der Berge, Land am Strome</span></aside></section>
      <section className="roc-leadership"><p className="eyebrow">LEADERSHIP · 1943–2026</p><h2>Two archdukes, parliamentary governments</h2><p>Otto I reigned from the restoration in 1943 until 2011, guiding democratic continuity and neutrality. Karl II succeeded him in 2011. Chancellors, answerable to parliament, directed successive governments.</p><div className="roc-leader-columns"><div><h3>Federal chancellors · 1943–2000</h3>{earlyChancellors.map(([period,name,role])=><div className="roc-leader-row" key={period}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div><div><h3>Federal chancellors · 2000–2026</h3>{recentChancellors.map(([period,name,role])=><div className="roc-leader-row" key={period}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div></div></section>
      <section className="roc-profile"><img src="./images/austria/karl-ii.jpg" alt="Photograph of Karl von Habsburg-Lothringen, styled Archduke Karl II in this timeline"/><div><p className="eyebrow">LEADER PROFILE · KARL II</p><h2>A pragmatic constitutional sovereign</h2><p>Karl Thomas von Habsburg-Lothringen became the second sovereign archduke in 2011. Before the Nationalrat and Bundesrat, he affirmed the constitution and the neutrality settlement, without claiming the former Habsburg lands or an imperial coronation.</p><p>His public agenda emphasizes civil protection, Alpine conservation, Danubian cooperation and the preservation of Habsburg heritage. He and Francesca von Thyssen-Bornemisza have three children: Eleonore, Ferdinand Zvonimir and Gloria. Ferdinand Zvonimir is heir to the archducal crown.</p><small className="italy-photo-note">Portrait supplied with the dossier, photographed in 2022.</small></div></section>
      <section className="roc-position"><p className="eyebrow">AUSTRIA IN 2026</p><h2>Neutrality in a connected Europe</h2><div><p>A founding member of the European Confederation, Austria supports European cooperation while guarding federal subsidiarity. Vienna hosts diplomacy and arms control talks; the country links German speaking Europe, the Balkans and the Danube basin.</p><p>The Bundesheer focuses on territorial and Alpine defense, air policing, disaster response and internationally mandated peacekeeping. Permanent foreign combat forces and offensive military alliances remain outside Austria’s neutrality doctrine.</p></div></section>
    </div><nav className="asian-siblings" aria-label="Explore more nations"><a href="#nation-germany">Explore Germany →</a><a href="#leaders">All 2026 nations →</a></nav>
  </div></article></main>;
}
