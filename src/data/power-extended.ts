type Nation = "plc" | "fka" | "russia" | "france" | "germany";
type Entry = [string, string, string];
type Extended = { heading: string; intro: string; timeline: Entry[]; institutions: string[]; identity: string[]; leaders: Entry[]; outlook: string[] };

export const powerExtended: Record<Nation, Extended> = {
  plc: {
    heading: "Union through the centuries", intro: "The Commonwealth's 2026 federal order grew from dynastic continuity and repeated bargains among its constituent peoples.",
    timeline: [
      ["1386", "The Jagiellon line", "Władysław II Jagiełło establishes the dynasty that binds Poland and Lithuania."],
      ["1549–72", "A succession secured", "The survival of Barbara Radziwiłł and the birth of Stefan preserve the dynasty; Stefan I inherits the unified throne in 1572."],
      ["1914–45", "Two world wars", "The Commonwealth survives the century's wars and becomes a cornerstone of the continental settlement."],
      ["1980", "Marek I", "The young sovereign succeeds Michael IV and comes to embody constitutional restraint and regional autonomy."],
      ["2026", "Federal leadership", "King Marek I serves alongside Prime Minister Rafał Trzaskowski in a state of more than 70 million people."],
    ],
    institutions: ["The Sejm represents citizens and the Senate represents the regions. Elected government makes policy while the Jagiellonian Crown supplies continuity across the federation.", "The federal compact accommodates Polish, Lithuanian, Belarusian, Latvian, Ruthenian and German-speaking communities; Warsaw is the capital."],
    identity: ["Capital · Warsaw", "System · federal constitutional monarchy", "Currency · Polish złoty", "Motto · Pro Lege, Fide et Rege"],
    leaders: [["1815", "Michael II", "Adam Jerzy Czartoryski · head of government"], ["1900", "Michael III", "Jan Kucharzewski · head of government"], ["1950–75", "Michael IV", "The postwar reign"], ["Since 1980", "Marek I", "Rafał Trzaskowski · prime minister in 2026"]],
    outlook: ["The Commonwealth anchors the Warsaw System and shapes common European defence and space policy. Its nuclear and aerospace capabilities give it weight beyond its population.", "Preserving regional autonomy while acting as a single European power remains the central political task of the modern federation."],
  },
  fka: {
    heading: "Independence under a crown", intro: "America's monarchy began in revolution and gradually shared executive authority with ministers and an elected Congress.",
    timeline: [
      ["1789", "George I Washington", "The first monarch is crowned and gives the new federal kingdom a dynastic link to independence."],
      ["19th century", "A continental federation", "The kingdom expands its federal institutions and transoceanic reach."],
      ["1945–90", "Atlantic and space power", "The kingdom anchors the Atlantic sphere, enters the nuclear balance and takes Apollo to the Moon."],
      ["1990", "John III", "John III succeeds John II and favors constitutional neutrality through a changing political era."],
      ["2026", "Government and Crown", "King John III remains head of state; Prime Minister Kamala Harris leads the elected government."],
    ],
    institutions: ["The Senate and House of Representatives form the Congress of the Kingdom. The Crown symbolizes constitutional unity; ministers and elected representatives conduct ordinary politics.", "The Royal House in Washington, D.C., remains a visible link between the founding dynasty and a federation of mainland states and Atlantic and Pacific territories."],
    identity: ["Capital · Washington, D.C.", "System · federal constitutional monarchy", "Currency · American dollar", "Motto · E Pluribus Unum"],
    leaders: [["1789", "George I", "Founder of the Washington dynasty"], ["1936", "John I", "Franklin D. Roosevelt · head of government"], ["1950–75", "John II", "The postwar royal era"], ["Since 1990", "John III", "Kamala Harris · prime minister in 2026"]],
    outlook: ["The kingdom retains global naval, nuclear and space capability. Its Atlantic relationships with Britain, France and Poland–Lithuania coexist with competition in the Pacific.", "John III's role is to hold a politically diverse federation together while the elected government manages the pressures of security, technology and economic change."],
  },
  russia: {
    heading: "Restoration and federal power", intro: "The Romanov restoration created a constitutional monarchy whose continental scale continues to test the balance between regional government and central authority.",
    timeline: [
      ["1917–25", "The old monarchy falls", "Revolution ends Romanov rule and opens a civil war that lasts until 1925."],
      ["1925–30", "Return and constitution", "The White victory permits Michael II to restore the Crown in 1926; the Constitution of 1930 provides the parliamentary framework."],
      ["1993", "A federal compact", "Russia federalizes and keeps its permanent seat on the UN Security Council."],
      ["1957–90", "Strategic reach", "The space age and nuclear deterrence establish Russia as a central power of the Cold Peace."],
      ["2001", "Nicholas IV", "The child tsar succeeds Nicholas III, initially governing under a regency."],
      ["2026", "A contested federation", "Nicholas IV reigns alongside Prime Minister Mikhail Mishustin amid centralization and European rivalry."],
    ],
    institutions: ["The State Duma is elected and the Imperial Council represents the federation's regions. The tsar embodies continuity under the 1930 constitutional settlement.", "The state spans the Arctic, Siberia, the Caucasus and Central Asia; Moscow is both imperial and federal capital."],
    identity: ["Capital · Moscow", "System · federal constitutional monarchy", "Currency · Russian ruble", "Motto · С нами Бог"],
    leaders: [["1926–48", "Michael II", "Restorer of the Romanov throne"], ["1950", "Alexander IV", "Konstantin Andreyev · head of government"], ["1975–2000", "Nicholas III", "The late Cold Peace and transition"], ["Since 2001", "Nicholas IV", "Mikhail Mishustin · prime minister in 2026"]],
    outlook: ["Nuclear forces, Arctic and Pacific fleets, energy resources and the space program underpin Russian strategic autonomy.", "The 2026 government is waging the war against Ukraine that began on 24 February 2022, out of the 2016 Sevastopol crisis; Kyiv and Odesa held and Crimea remains Ukrainian. Preserving the federal compact as war, security demands and a more centralized political culture pull authority toward Moscow is its central challenge."],
  },
  france: {
    heading: "Liberty beneath the lilies", intro: "The Orléans monarchy joins France's revolutionary inheritance to a parliamentary crown and a durable European role.",
    timeline: [
      ["1792–1821", "Revolution and restoration", "The Bourbons fall; Louis XVIII returns in 1802 before the Assembly chooses Louis-Philippe d’Orléans in 1821."],
      ["1848–71", "Republic, empire, monarchy", "Louis-Philippe is deposed. After a further republic and empire, Philippe VII restores the Orléans crown in 1871."],
      ["1914–45", "Continental wars", "France recovers Alsace–Lorraine after the First World War and helps establish the postwar Warsaw System."],
      ["1980", "European Confederation", "France becomes a founding member and advances joint defence and space programs."],
      ["2019–26", "Jean IV", "Jean IV succeeds Henri VII in 2019; Sébastien Lecornu heads the government in 2026."],
    ],
    institutions: ["The elected National Assembly and Senate of the Kingdom exercise legislative authority. The Prime Minister leads a government responsible to Parliament; Jean IV is the constitutional head of state.", "Paris is the capital. The rebuilt Palais des Tuileries is the royal residence, while the Prime Minister works from the Élysée."],
    identity: ["Capital · Paris", "System · constitutional parliamentary monarchy", "Currency · French franc", "Motto · Liberté, Ordre, Continuité"],
    leaders: [["1821–48", "Louis-Philippe I", "First Orléans reign"], ["1871", "Philippe VII", "Restoration of the modern monarchy"], ["2000", "Henri VII", "Lionel Jospin · prime minister"], ["Since 2019", "Jean IV", "Sébastien Lecornu · prime minister in 2026"]],
    outlook: ["France combines a nuclear deterrent, blue-water navy and aerospace industries with a leading role in the European Confederation.", "Its partnership with Poland–Lithuania anchors continental security, while Atlantic ties and Mediterranean responsibilities give the kingdom a wider diplomatic reach."],
  },
  germany: {
    heading: "A federal crown rebuilt", intro: "Germany's postwar monarchy rests on parliamentary accountability, Länder autonomy and a public reckoning with the failures of the old imperial state.",
    timeline: [
      ["1918–33", "A nominal emperor", "Wilhelm III remains on the throne after the First World War, but the constitutional order proves vulnerable."],
      ["1933–42", "Dictatorship and defeat", "Hugenberg's nationalist government and Röhm's DAP sideline the Kaiser. Defeat brings Allied transition, the dismantling of the DAP and SA, and federal reconstruction."],
      ["18 Sep 1943", "Federal restoration", "The monarchy returns within a parliamentary framework that limits the Crown and empowers the Länder."],
      ["1951–94", "Louis Ferdinand I", "A long reign accompanies reconstruction and European integration."],
      ["1994–2026", "Georg I Friedrich", "The Kaiser takes a constitutional oath in 1994; Friedrich Merz serves as Chancellor in 2026."],
    ],
    institutions: ["The Bundestag legislates alongside the Bundesrat, which represents the Länder. The Chancellor directs the elected government; the Kaiser has no operational command of the armed forces.", "The constitutional Crown represents a united federal state while remembrance and scrutiny of the dictatorship remain public duties."],
    identity: ["Capital · Berlin", "System · federal constitutional monarchy", "Currency · Deutsche Mark", "Motto · Einigkeit und Recht und Freiheit"],
    leaders: [["1943–51", "Wilhelm III", "Constitutional restoration"], ["1951–94", "Louis Ferdinand I", "Reconstruction and European integration"], ["Since 1994", "Georg I Friedrich", "Friedrich Merz · Chancellor in 2026"]],
    outlook: ["Germany's engineering and industrial capacity make it a founding economic pillar of the European Confederation. France and Poland–Lithuania are its central continental partners.", "The Bundeswehr contributes to collective defence under elected leadership. The Crown's role in 2026 remains commemorative and humanitarian, especially as European security pressures rise."],
  },
};
