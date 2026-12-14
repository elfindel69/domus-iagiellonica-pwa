import { SiteHeader } from "@/components/SiteHeader";

const chapters = [
  ["1805", "Napoleonic unification", "Napoleon's Italian empire unified the peninsula and established a common legal and administrative framework. The Bonapartist monarchy endured until the turn of the century."],
  ["1900–23", "Republican interlude", "The fall of the Bonapartes opened a parliamentary era weakened by factionalism and uneven development."],
  ["1922–43", "Dictatorship and collapse", "Mussolini's Fascist regime expanded abroad and joined the Axis. Military defeat and domestic revolt brought the dictatorship down."],
  ["1943", "The Savoy restoration", "A constitutional settlement restored the monarchy under Umberto II. The Crown accepted parliamentary supremacy, regional autonomy and the exclusion of personal royal rule."],
  ["1980–2024", "Europe and federalism", "Italy helped found the European Confederation, retained the Lira and expanded regional self-government. Victor Emmanuel IV presided over a monarchy normalized as a neutral institution."],
  ["3 Feb 2024", "A new king", "Emmanuel Filiberto succeeded his father as Emmanuel I and swore to uphold the federal constitution before Parliament in Rome."],
] as const;

const monarchs = [
  ["1943–83", "Umberto II", "Umberto of Savoy · restoration and reconstruction"],
  ["1983–2024", "Victor Emmanuel IV", "Victor Emmanuel of Savoy · European integration"],
  ["Since 2024", "Emmanuel I", "Emmanuel Filiberto of Savoy · constitutional continuity"],
] as const;

const governments = [
  ["1943–53", "Badoglio · Bonomi · Parri · De Gasperi", "Transition from dictatorship to parliamentary government"],
  ["1953–79", "Pella · Fanfani · Moro · Rumor · Andreotti and others", "Centrist coalitions, centre-left reforms and frequent cabinet changes"],
  ["1979–92", "Cossiga · Forlani · Spadolini · Craxi and successors", "Broader coalitions and the end of the old party system"],
  ["1992–2011", "Amato · Ciampi · Berlusconi · Prodi and others", "Technical cabinets and alternating centre-right and centre-left governments"],
  ["2011–22", "Monti · Letta · Renzi · Gentiloni · Conte · Draghi", "Technocracy, reform and party realignment"],
  ["Since 2022", "Giorgia Meloni", "Elected government across the succession of 2024"],
] as const;

export function ItalyDossier() {
  return <main><SiteHeader/><article className="asian-dossier italy-dossier">
    <div className="asian-wrap"><a className="page-back" href="#leaders">← Back to 2026 nations</a>
      <header className="asian-hero"><div><p className="eyebrow">THE POLITICAL DIRECTORY · EUROPE · 2026</p><h1>Kingdom of Italy</h1><p className="asian-lead">A federal parliamentary monarchy at the heart of the Mediterranean and the European Confederation.</p></div><img className="italy-hero-arms" src="./images/italy/arms.webp" alt="Royal coat of arms of Italy"/></header>
      <dl className="asian-facts"><div><dt>Capital</dt><dd>Rome</dd></div><div><dt>King</dt><dd>Emmanuel I</dd></div><div><dt>Prime Minister</dt><dd>Giorgia Meloni</dd></div><div><dt>Restoration</dt><dd>1943</dd></div></dl>
      <div className="roc-identity"><img src="./images/italy/flag.webp" alt="Crowned flag of the Kingdom of Italy"/><span>Regno d’Italia · Federal parliamentary monarchy · Lira · FERT</span></div>
      <div className="asian-body"><div><p className="eyebrow">A COUNTRY THROUGH TIME</p><h2>From empire to federation</h2><p className="asian-intro">The modern kingdom joins a restored Savoy Crown to elected government, regional autonomy and European integration. Its monarch serves as a constitutional head of state; the Prime Minister governs with parliamentary confidence.</p></div><div className="asian-chapters">{chapters.map(([year,title,text])=><section key={year}><time>{year}</time><div><h3>{title}</h3><p>{text}</p></div></section>)}</div></div>
      <div className="roc-details">
        <section className="roc-feature"><div><p className="eyebrow">THE FEDERAL MONARCHY</p><h2>The Crown and Parliament</h2><p>The King appoints a Prime Minister capable of commanding confidence in the Chamber of Deputies, promulgates laws and represents the state. Government policy belongs to the Prime Minister and Council of Ministers; royal acts generally require ministerial countersignature.</p><p>The Senate of the Kingdom represents regional interests. Regions retain responsibilities for health, education, transport, culture and local development, while federal law governs defence, foreign affairs, currency and constitutional rights.</p></div><aside><strong>2026</strong><span>Parliament · Chamber of Deputies and Senate</span><span>Currency · Italian Lira</span><span>Anthem · Marcia Reale d’Ordinanza</span><span>Population · approximately 59 million</span></aside></section>
        <section className="roc-leadership"><p className="eyebrow">LEADERSHIP · 1943–2026</p><h2>A steady Crown, changing cabinets</h2><p>Three Savoy reigns span the restored kingdom. The parliamentary premiership has passed through many coalitions; the selected eras below summarize the attached leadership register.</p><div className="roc-leader-columns"><div><h3>Monarchs</h3>{monarchs.map(([period,name,role])=><div className="roc-leader-row" key={period}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div><div><h3>Prime ministers and political eras</h3>{governments.map(([period,name,role])=><div className="roc-leader-row" key={period}><time>{period}</time><div><b>{name}</b><small>{role}</small></div></div>)}</div></div></section>
        <section className="roc-profile"><img src="./images/italy/emmanuel-i.jpg" alt="Photograph of Emmanuel Filiberto of Savoy, styled Emmanuel I in this timeline"/><div><p className="eyebrow">LEADER PROFILE · EMMANUEL I</p><h2>A public-facing king</h2><p>Born in Geneva in 1972 and raised between Turin, Rome and Geneva, Emmanuel Filiberto spent decades representing the Crown through cultural, charitable and regional duties. He married Clotilde Courau in 2003; their daughters are Crown Princess Vittoria and Princess Luisa.</p><p>Since his accession on 3 February 2024, he has favored visible civic service and restrained constitutional practice. He holds audiences with the Prime Minister and performs state duties while keeping the Palace apart from party disputes.</p><small className="italy-photo-note">Portrait supplied with the dossier, photographed in 2009.</small></div></section>
        <section className="roc-position"><p className="eyebrow">ITALY IN 2026</p><h2>Mediterranean reach, federal pressures</h2><div><p>Italy is a founding member of the European Confederation and a major southern partner in European defence, industry and space programs. It retains the Lira, a national defence establishment and a maritime strategy centered on Mediterranean routes, energy and North Africa.</p><p>The government faces the north–south economic divide, migration and maritime security, an ageing population and fiscal demands. The Crown’s challenge is to remain accessible across Italy’s regions while preserving political neutrality.</p></div></section>
      </div>
      <nav className="asian-siblings" aria-label="Explore more nations"><a href="#nation-france">Explore France →</a><a href="#leaders">All 2026 nations →</a></nav>
    </div></article></main>;
}
