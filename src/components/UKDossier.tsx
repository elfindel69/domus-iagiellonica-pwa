import { SiteHeader } from "@/components/SiteHeader";

const milestones = [
  ["1707", "The first Union", "England, including Wales, unites with Scotland to create the Kingdom of Great Britain."],
  ["1801–1927", "An expanding, then contracting state", "Union with Ireland creates a larger kingdom. After most of Ireland leaves, the state becomes the United Kingdom of Great Britain and Northern Ireland."],
  ["2014–15", "Scottish independence", "Scotland votes to leave in 2014 and becomes sovereign in 2015. The continuing British state retains England, Wales and Northern Ireland."],
  ["2020", "An Anglo-Welsh kingdom", "Irish reunification ends the old territorial Union. England and Wales retain the Crown, Westminster, currency, armed forces and treaty commitments under a reconstituted United Kingdom."],
  ["2022–24", "New reign and government", "Charles III succeeds Elizabeth II on 8 September 2022 and is crowned in May 2023. Keir Starmer becomes Prime Minister in 2024."],
] as const;

const earlierPremiers = [
  ["1952–55", "Winston Churchill", "Conservative"], ["1955–57", "Anthony Eden", "Conservative"],
  ["1957–63", "Harold Macmillan", "Conservative"], ["1963–64", "Alec Douglas-Home", "Conservative"],
  ["1964–70 · 1974–76", "Harold Wilson", "Labour"], ["1970–74", "Edward Heath", "Conservative"],
  ["1976–79", "James Callaghan", "Labour"], ["1979–90", "Margaret Thatcher", "Conservative"],
  ["1990–97", "John Major", "Conservative"],
] as const;
const recentPremiers = [
  ["1997–2007", "Tony Blair", "Labour"], ["2007–10", "Gordon Brown", "Labour"],
  ["2010–16", "David Cameron", "Conservative"], ["2016–19", "Theresa May", "Conservative"],
  ["2019–22", "Boris Johnson", "Conservative"], ["2022", "Liz Truss", "Conservative"],
  ["2022–24", "Rishi Sunak", "Conservative"], ["Since 2024", "Keir Starmer", "Labour"],
] as const;

export function UKDossier() {
  return <main><SiteHeader/><article className="asian-dossier uk-dossier"><div className="asian-wrap">
    <a className="page-back" href="#leaders">← Back to 2026 nations</a>
    <header className="asian-hero"><div><p className="eyebrow">THE POLITICAL DIRECTORY · EUROPE · 2026</p><h1>United Kingdom of England and Wales</h1><p className="asian-lead">A continuing Crown and Parliament for a smaller union, rebuilt after Scottish independence and Irish reunification.</p></div><img className="uk-hero-arms" src="./images/uk/arms.png" alt="Royal arms of the United Kingdom of England and Wales"/></header>
    <dl className="asian-facts"><div><dt>Capital</dt><dd>London</dd></div><div><dt>King</dt><dd>Charles III</dd></div><div><dt>Prime Minister</dt><dd>Keir Starmer</dd></div><div><dt>Reconstituted</dt><dd>2020</dd></div></dl>
    <div className="roc-identity"><img src="./images/uk/flag.png" alt="Green, red and gold flag of the United Kingdom of England and Wales"/><span>Rywvaneth Unys Lloegr a Chymru · Parliamentary monarchy · Pound sterling</span></div>
    <div className="asian-body"><div><p className="eyebrow">A COUNTRY THROUGH TIME</p><h2>The Union remade</h2><p className="asian-intro">The 2020 settlement preserved the British state’s institutions and international obligations while ending the Crown’s jurisdiction over Scotland and Ireland. The present kingdom is a partnership of England and Wales.</p></div><div className="asian-chapters">{milestones.map(([year,title,body])=><section key={year}><time>{year}</time><div><h3>{title}</h3><p>{body}</p></div></section>)}</div></div>
    <div className="roc-details">
      <section className="roc-feature"><div><p className="eyebrow">CONSTITUTIONAL ORDER</p><h2>Westminster and Wales</h2><p>The monarch appoints the Prime Minister who commands confidence in the House of Commons and performs constitutional and ceremonial duties. The Prime Minister and Cabinet direct policy and answer to Parliament. The House of Lords reviews legislation.</p><p>The Senedd and Welsh Government exercise devolved authority in health, education, culture and local administration. Protecting that authority, while considering stronger English regional government, is a central question for the smaller union.</p></div><aside><strong>2026</strong><span>Parliament · Commons and Lords</span><span>Languages · English and Welsh</span><span>Currency · Pound sterling</span><span>Motto · Dieu et mon Droit</span><span>Anthem · God Save the King</span></aside></section>
      <section className="roc-leadership"><p className="eyebrow">LEADERSHIP · 1952–2026</p><h2>Continuity through constitutional change</h2><p>Elizabeth II reigned from 1952 to 2022. Charles III acceded on 8 September 2022, after the kingdom had been reconstituted. The premiership continued through each territorial settlement.</p><div className="roc-leader-columns"><div><h3>Prime ministers · 1952–1997</h3>{earlierPremiers.map(([period,name,party])=><div className="roc-leader-row" key={period+name}><time>{period}</time><div><b>{name}</b><small>{party}</small></div></div>)}</div><div><h3>Prime ministers · 1997–2026</h3>{recentPremiers.map(([period,name,party])=><div className="roc-leader-row" key={period+name}><time>{period}</time><div><b>{name}</b><small>{party}</small></div></div>)}</div></div></section>
      <section className="roc-profile"><img src="./images/uk/charles-iii.webp" alt="Photograph of King Charles III"/><div><p className="eyebrow">LEADER PROFILE · CHARLES III</p><h2>A king of the smaller union</h2><p>Charles spent decades as Prince of Wales supporting youth opportunity, the environment and cultural heritage. After Scottish independence in 2015 and Irish reunification in 2020, he accepted that the Crown had no constitutional role in either sovereign neighbor.</p><p>He became king in 2022 and was crowned at Westminster Abbey on 6 May 2023. His reign emphasizes continuity, a visible place for Welsh language and institutions, and political restraint alongside Prime Minister Keir Starmer. William, Prince of Wales, is heir apparent.</p><small className="italy-photo-note">Portrait supplied with the dossier, photographed in July 2023.</small></div></section>
      <section className="roc-position"><p className="eyebrow">THE KINGDOM IN 2026</p><h2>Influence after the Union</h2><div><p>London remains a global financial and diplomatic center. The state retains its nuclear deterrent, permanent United Nations Security Council seat, NATO commitments and a strong transatlantic partnership with the Federal Kingdom of America.</p><p>The government must build a durable Anglo-Welsh partnership, cooperate with sovereign Scotland and Ireland, rebalance investment beyond London and adapt maritime and energy infrastructure to its changed geography.</p></div></section>
    </div><nav className="asian-siblings" aria-label="Explore more nations"><a href="#nation-france">Explore France →</a><a href="#leaders">All 2026 nations →</a></nav>
  </div></article></main>;
}
