import type { Kirchenvater } from "@/types";

export const kirchenvaeter: Kirchenvater[] = [
  {
    id: "clemens-von-rom",
    name: "Clemens von Rom",
    kurzname: "Clemens",
    todesjahr: 100,
    gestorben: "† ca. 100",
    herkunft: "Rom",
    epoche: "Apostolisch",
    tradition: "West",
    bild: "/bilder/Clemens von Rom.png",
    kurzbeschreibung:
      "Früher Bischof von Rom und Apostolischer Vater. Sein Brief an die Korinther ist eines der ältesten christlichen Dokumente außerhalb des NT.",
    biografie:
      "Clemens von Rom war ein früher Bischof von Rom und gilt als Apostolischer Vater. Sein Brief an die Korinther ist eines der ältesten erhaltenen christlichen Dokumente außerhalb des Neuen Testaments und zeigt frühe Strukturen der kirchlichen Autorität.",
    hauptwerke: ["Erster Brief an die Korinther"],
    kernthemen: ["Kirchliche Ordnung", "Apostolische Autorität", "Einheit"],
    errungenschaften: [
      "Verfasste das älteste erhaltene Papstschreiben",
      "Begründete das Prinzip kirchlicher Ordnung und Hierarchie",
      "Frühester Zeuge für die Autorität der römischen Gemeinde",
    ],
    radarwerte: { tradition: 80, schrift: 65, gnade: 50, gemeinschaft: 85, mystik: 30, vernunft: 55 },
    konfessionAffinität: { katholisch: 85, orthodox: 70, lutherisch: 40, reformiert: 35, anglikanisch: 60, baptistisch: 30, methodistisch: 35 },
  },
  {
    id: "ignatius-von-antiochien",
    name: "Ignatius von Antiochien",
    kurzname: "Ignatius",
    todesjahr: 107,
    gestorben: "† ca. 107",
    herkunft: "Antiochien (Syrien)",
    epoche: "Apostolisch",
    tradition: "Beide",
    bild: "/bilder/Ignatius von Antiochien.png",
    kurzbeschreibung:
      "Bischof von Antiochien und Schüler der Apostel. Verfasste auf dem Weg zum Martyrium sieben prägende Briefe über Einheit und Eucharistie.",
    biografie:
      "Ignatius war Bischof von Antiochien und ein Schüler der Apostel Petrus und Johannes. Auf dem Weg zu seinem Martyrium in Rom verfasste er mehrere Briefe an Gemeinden. Darin betonte er besonders die Einheit der Kirche, die Rolle des Bischofs sowie die reale Gegenwart Christi in der Eucharistie. Seine Schriften gehören zu den frühesten Zeugnissen der nachapostolischen Kirche.",
    hauptwerke: [
      "Brief an die Epheser",
      "Brief an die Römer",
      "Brief an die Smyrnäer",
    ],
    kernthemen: ["Ekklesiologie", "Eucharistie", "Episkopat", "Martyrium"],
    errungenschaften: [
      "Erster Theologe, der den Begriff 'katholische Kirche' verwendete",
      "Prägte das Verständnis des Bischofsamtes als Einheitssymbol",
      "Bezeugte frühchristliches Eucharistieverständnis als Realpräsenz",
    ],
    zitat: "Ich bin Gottes Weizen und werde durch die Zähne der Tiere gemahlen.",
    radarwerte: { tradition: 85, schrift: 60, gnade: 60, gemeinschaft: 90, mystik: 55, vernunft: 40 },
    konfessionAffinität: { katholisch: 90, orthodox: 88, lutherisch: 45, reformiert: 35, anglikanisch: 65, baptistisch: 25, methodistisch: 30 },
  },
  {
    id: "polykarp-von-smyrna",
    name: "Polykarp von Smyrna",
    kurzname: "Polykarp",
    todesjahr: 155,
    gestorben: "† ca. 155",
    herkunft: "Smyrna (heutiges Izmir, Türkei)",
    epoche: "Apostolisch",
    tradition: "Beide",
    bild: "/bilder/Polykarp von Smyrna.png",
    kurzbeschreibung:
      "Bischof von Smyrna, direkter Schüler des Apostels Johannes. Erlitt den Märtyrertod und verband apostolische Lehre mit gelebtem Glauben.",
    biografie:
      "Polykarp war Bischof von Smyrna und ebenfalls ein direkter Schüler des Apostels Johannes. Er verband apostolische Lehre mit gelebtem Glauben und erlitt den Märtyrertod. Sein Brief an die Philipper zeigt eine klare Bindung an die apostolische Überlieferung und das Neue Testament.",
    hauptwerke: ["Brief an die Philipper", "Martyrium des Polykarp"],
    kernthemen: ["Apostolische Tradition", "Martyrium", "Treue"],
    errungenschaften: [
      "Lebendiges Bindeglied zwischen Aposteln und der nachfolgenden Kirche",
      "Sein Martyriumsbericht ist das älteste außerbiblische Martyriumsdokument",
      "Bewahrte und vermittelte apostolische Lehre mündlich wie schriftlich",
    ],
    radarwerte: { tradition: 90, schrift: 70, gnade: 55, gemeinschaft: 80, mystik: 40, vernunft: 35 },
    konfessionAffinität: { katholisch: 80, orthodox: 82, lutherisch: 50, reformiert: 45, anglikanisch: 60, baptistisch: 40, methodistisch: 42 },
  },
  {
    id: "justin-der-maertyrer",
    name: "Justin der Märtyrer",
    kurzname: "Justin",
    todesjahr: 165,
    gestorben: "† ca. 165",
    herkunft: "Flavia Neapolis (heutiges Nablus)",
    epoche: "Apologeten",
    tradition: "Beide",
    bild: "/bilder/Justin der Märtyrer.png",
    kurzbeschreibung:
      "Christlicher Philosoph und erster großer Apologet. Verteidigte den Glauben mit philosophischen Argumenten gegenüber Heiden und Juden.",
    biografie:
      "Justin war ein christlicher Philosoph und Apologet. In seinen Schriften verteidigte er das Christentum gegenüber Heiden und Juden und erklärte den christlichen Glauben mit philosophischen Begriffen. Er liefert wertvolle frühe Beschreibungen des christlichen Gottesdienstes.",
    hauptwerke: ["Erste Apologie", "Zweite Apologie", "Dialog mit Tryphon"],
    kernthemen: ["Apologetik", "Logos-Theologie", "Philosophie & Glaube"],
    errungenschaften: [
      "Erster bedeutender Denker, der Christentum und griechische Philosophie verband",
      "Früheste detaillierte Beschreibung der christlichen Eucharistiefeier",
      "Wegbereiter der Theologie als wissenschaftlicher Disziplin",
    ],
    radarwerte: { tradition: 60, schrift: 65, gnade: 50, gemeinschaft: 55, mystik: 40, vernunft: 90 },
    konfessionAffinität: { katholisch: 70, orthodox: 65, lutherisch: 60, reformiert: 58, anglikanisch: 70, baptistisch: 50, methodistisch: 55 },
  },
  {
    id: "irenaues-von-lyon",
    name: "Irenäus von Lyon",
    kurzname: "Irenäus",
    todesjahr: 202,
    gestorben: "† ca. 202",
    herkunft: "Lyon (Gallien)",
    epoche: "Apostolisch",
    tradition: "Beide",
    bild: "/bilder/Irenäus von Lyon.png",
    kurzbeschreibung:
      "Bischof von Lyon und wichtigster Verteidiger des Glaubens gegen die Gnosis. Begründer einer systematischen christlichen Theologie.",
    biografie:
      "Irenäus wirkte als Bischof von Lyon und ist vor allem für sein Werk Adversus haereses bekannt. Er verteidigte den apostolischen Glauben gegen gnostische Lehren und betonte die Bedeutung der apostolischen Sukzession und der kirchlichen Einheit.",
    hauptwerke: ["Adversus haereses (Gegen die Häresien)", "Epideixis"],
    kernthemen: ["Antignostik", "Apostolische Sukzession", "Rekapitulation", "Schriftkanon"],
    errungenschaften: [
      "Erster Systematiker einer christlichen Gesamttheologie",
      "Definierte den neutestamentlichen Kanon maßgeblich mit",
      "Entwickelte die Rekapitulationslehre: Christus erneuert die gesamte Schöpfung",
    ],
    radarwerte: { tradition: 88, schrift: 80, gnade: 65, gemeinschaft: 85, mystik: 45, vernunft: 65 },
    konfessionAffinität: { katholisch: 88, orthodox: 85, lutherisch: 55, reformiert: 50, anglikanisch: 70, baptistisch: 40, methodistisch: 42 },
  },
  {
    id: "tertullian",
    name: "Tertullian",
    kurzname: "Tertullian",
    todesjahr: 220,
    gestorben: "† ca. 220",
    herkunft: "Karthago (heutiges Tunesien)",
    epoche: "Lateinisch",
    tradition: "West",
    bild: "/bilder/Tertullian.png",
    kurzbeschreibung:
      "Erster bedeutender Theologe in lateinischer Sprache. Prägte den Begriff Trinitas und entwickelte eine strenge christliche Ethik.",
    biografie:
      "Tertullian war der erste bedeutende christliche Theologe, der auf Lateinisch schrieb. Er prägte theologische Grundbegriffe wie Trinitas (Dreieinigkeit) und Substantia. In seinen späteren Jahren schloss er sich dem Montanismus an.",
    hauptwerke: [
      "Apologeticum",
      "Adversus Praxean",
      "De Praescriptione Haereticorum",
    ],
    kernthemen: ["Trinität", "Christologie", "Lateinische Theologie", "Ethik"],
    errungenschaften: [
      "Erfand den Begriff Trinitas – das lateinische Fundament der Trinitätslehre",
      "Vater der lateinischen Theologie und kirchlichen Rechtssprache",
      "Schuf präzise dogmatische Formulierungen für Christus als eine Person in zwei Naturen",
    ],
    radarwerte: { tradition: 70, schrift: 75, gnade: 55, gemeinschaft: 65, mystik: 30, vernunft: 75 },
    konfessionAffinität: { katholisch: 72, orthodox: 60, lutherisch: 65, reformiert: 62, anglikanisch: 68, baptistisch: 55, methodistisch: 50 },
  },
  {
    id: "origenes",
    name: "Origenes",
    kurzname: "Origenes",
    todesjahr: 254,
    gestorben: "† ca. 254",
    herkunft: "Alexandria (Ägypten)",
    epoche: "Alexandrinisch",
    tradition: "Ost",
    bild: "/bilder/Origenes.png",
    kurzbeschreibung:
      "Bedeutendster Theologe der alexandrinischen Schule. Entwickelte eine dreifache Schriftauslegung und verfasste die erste systematische Theologie.",
    biografie:
      "Origenes war einer der bedeutendsten Theologen der alexandrinischen Schule. Er verfasste umfangreiche Bibelkommentare und entwickelte eine differenzierte Schriftinterpretation (wörtlich, moralisch, geistlich). Trotz späterer Kontroversen bleibt sein Einfluss auf Theologie und Bibelauslegung enorm.",
    hauptwerke: ["De Principiis (Über die Grundlagen)", "Contra Celsum", "Hexapla"],
    kernthemen: ["Bibelauslegung", "Allegorese", "Trinitätslehre", "Präexistenz"],
    errungenschaften: [
      "Entwickelte das dreifache Schriftsinn-Modell (wörtlich, moralisch, geistlich)",
      "Verfasste mit De Principiis das erste systematische Lehrbuch der Theologie",
      "Schuf die Hexapla – erste wissenschaftliche Bibelsynopse",
    ],
    radarwerte: { tradition: 55, schrift: 85, gnade: 60, gemeinschaft: 50, mystik: 80, vernunft: 92 },
    konfessionAffinität: { katholisch: 65, orthodox: 70, lutherisch: 55, reformiert: 52, anglikanisch: 60, baptistisch: 48, methodistisch: 50 },
  },
  {
    id: "cyprian-von-karthago",
    name: "Cyprian von Karthago",
    kurzname: "Cyprian",
    todesjahr: 258,
    gestorben: "† 258",
    herkunft: "Karthago (heutiges Tunesien)",
    epoche: "Lateinisch",
    tradition: "West",
    bild: "/bilder/Cyprian von Karthago.png",
    kurzbeschreibung:
      "Bischof von Karthago und Märtyrer. Prägte die Ekklesiologie mit dem Satz: 'Wer die Kirche nicht zur Mutter hat, kann Gott nicht zum Vater haben.'",
    biografie:
      "Cyprian war Bischof von Karthago und erlitt den Märtyrertod. Er entwickelte eine tiefe Theologie der Kirche und behandelte drängende Fragen zum Umgang mit Abgefallenen nach den Verfolgungen.",
    hauptwerke: ["De Unitate Ecclesiae", "De Lapsis", "Epistulae"],
    kernthemen: ["Ekklesiologie", "Taufe", "Kirchenzucht", "Martyrium"],
    errungenschaften: [
      "Formulierte das Prinzip: 'Extra ecclesiam nulla salus' (Außerhalb der Kirche kein Heil)",
      "Entwickelte eine kohärente Theologie der Kircheneinheit und Bischofsverfassung",
      "Schuf einen pastoralen Rahmen für den Umgang mit Abgefallenen nach Verfolgungen",
    ],
    radarwerte: { tradition: 82, schrift: 65, gnade: 60, gemeinschaft: 92, mystik: 35, vernunft: 55 },
    konfessionAffinität: { katholisch: 88, orthodox: 80, lutherisch: 40, reformiert: 35, anglikanisch: 62, baptistisch: 25, methodistisch: 30 },
  },
  {
    id: "athanasius-von-alexandrien",
    name: "Athanasius von Alexandrien",
    kurzname: "Athanasius",
    todesjahr: 373,
    gestorben: "† 373",
    herkunft: "Alexandria (Ägypten)",
    epoche: "Alexandrinisch",
    tradition: "Beide",
    bild: "/bilder/Athanasius von Alexandrien.png",
    kurzbeschreibung:
      "Verteidiger der Göttlichkeit Christi gegen den Arianismus. Prägte das Konzil von Nicäa und wurde fünfmal verbannt.",
    biografie:
      "Athanasius war Bischof von Alexandrien und der wichtigste Verteidiger der Göttlichkeit Christi gegen den Arianismus. Seine Lehre prägte das Konzil von Nicäa (325). Er betonte die Erlösung des Menschen durch die Menschwerdung Gottes.",
    hauptwerke: [
      "De Incarnatione (Über die Menschwerdung)",
      "Vita Antonii",
      "Orationes contra Arianos",
    ],
    kernthemen: ["Trinitätslehre", "Christologie", "Kampf gegen Arianismus"],
    errungenschaften: [
      "Rettete das Nicänische Glaubensbekenntnis gegen kaiserlichen und politischen Druck",
      "Formulierte: 'Gott wurde Mensch, damit der Mensch Gott werde' – Theosis-Gedanke",
      "Schrieb das erste Osterbrief mit dem endgültigen neutestamentlichen Kanon (367)",
    ],
    konzile: ["Konzil von Nicäa (325)"],
    radarwerte: { tradition: 85, schrift: 78, gnade: 70, gemeinschaft: 80, mystik: 55, vernunft: 65 },
    konfessionAffinität: { katholisch: 88, orthodox: 92, lutherisch: 70, reformiert: 68, anglikanisch: 78, baptistisch: 60, methodistisch: 65 },
  },
  {
    id: "basilius-der-grosse",
    name: "Basilius der Große",
    kurzname: "Basilius",
    todesjahr: 379,
    gestorben: "† 379",
    herkunft: "Cäsarea (heutiges Kayseri, Türkei)",
    epoche: "Kappadokisch",
    tradition: "Ost",
    bild: "/bilder/Basilius der Große.png",
    kurzbeschreibung:
      "Bischof von Cäsarea und kappadokischer Vater. Entwickelte die Trinitätslehre und legte die Grundlagen des östlichen Mönchtums.",
    biografie:
      "Basilius, Bischof von Cäsarea, gehörte zu den kappadokischen Vätern. Er entwickelte die Trinitätslehre weiter, förderte das klösterliche Leben und setzte sich für soziale Gerechtigkeit ein. Seine Regelwerke beeinflussen das Mönchtum bis heute.",
    hauptwerke: ["Asketikon (Mönchsregel)", "De Spiritu Sancto", "Hexaemeron"],
    kernthemen: ["Trinitätslehre", "Pneumatologie", "Mönchtum", "Soziale Gerechtigkeit"],
    errungenschaften: [
      "Begründete das gemeinschaftliche Mönchtum im Osten – Vater des orthodoxen Klosterlebens",
      "Formulierte das Verhältnis des Heiligen Geistes zur Trinität klar und verbindlich",
      "Gründete das 'Basilias' – das erste umfassende Sozialwerk (Krankenhaus, Unterkunft, Schule)",
    ],
    konzile: ["Konzil von Konstantinopel (381)"],
    radarwerte: { tradition: 85, schrift: 72, gnade: 68, gemeinschaft: 88, mystik: 75, vernunft: 68 },
    konfessionAffinität: { katholisch: 82, orthodox: 95, lutherisch: 55, reformiert: 48, anglikanisch: 68, baptistisch: 38, methodistisch: 55 },
  },
  {
    id: "gregor-von-nyssa",
    name: "Gregor von Nyssa",
    kurzname: "Gregor",
    todesjahr: 395,
    gestorben: "† ca. 395",
    herkunft: "Nyssa (Kappadokien, heutige Türkei)",
    epoche: "Kappadokisch",
    tradition: "Ost",
    bild: "/bilder/Gregor von Nyssa.png",
    kurzbeschreibung:
      "Bruder des Basilius, bedeutender Mystiker und Theologe. Vertiefte die trinitarische Lehre und entwickelte eine Theologie der geistlichen Sehnsucht.",
    biografie:
      "Gregor war der Bruder Basilius' und ein bedeutender Mystiker und Theologe. Er vertiefte die trinitarische und anthropologische Theologie und betonte das geistliche Wachstum des Menschen hin zu Gott (Epektase).",
    hauptwerke: [
      "Das Leben des Mose",
      "Contra Eunomium",
      "De Hominis Opificio",
    ],
    kernthemen: ["Mystik", "Epektase", "Trinitätslehre", "Anthropologie"],
    errungenschaften: [
      "Entwickelte das Konzept der Epektase – ewiges Wachsen in Gott als Ziel des Lebens",
      "Schrieb die erste systematische christliche Anthropologie",
      "Prägte die mystische Theologie des christlichen Ostens nachhaltig",
    ],
    radarwerte: { tradition: 78, schrift: 70, gnade: 72, gemeinschaft: 65, mystik: 95, vernunft: 80 },
    konfessionAffinität: { katholisch: 78, orthodox: 92, lutherisch: 48, reformiert: 42, anglikanisch: 65, baptistisch: 35, methodistisch: 50 },
  },
  {
    id: "ambrosius-von-mailand",
    name: "Ambrosius von Mailand",
    kurzname: "Ambrosius",
    todesjahr: 397,
    gestorben: "† 397",
    herkunft: "Mailand (Italien)",
    epoche: "Lateinisch",
    tradition: "West",
    bild: "/bilder/Ambrosius von Mailand.png",
    kurzbeschreibung:
      "Bischof von Mailand und Lehrer des Augustinus. Stärkte die kirchliche Unabhängigkeit gegenüber der Staatsgewalt.",
    biografie:
      "Ambrosius wurde als Gouverneur zum Bischof von Mailand gewählt. Er war Lehrer des Augustinus und setzte sich mutig gegen Kaiser Theodosius durch. Er verfasste Hymnen und prägte die westliche Liturgie nachhaltig.",
    hauptwerke: ["De Officiis", "De Spiritu Sancto", "Hymnen"],
    kernthemen: ["Kirche & Staat", "Mariologie", "Hymnendichtung", "Ethik"],
    errungenschaften: [
      "Erzwang die öffentliche Buße Kaiser Theodosius' – Meilenstein der Kirche-Staat-Trennung",
      "Begründete das christliche Hymnengesang im Westen (Ambrosianischer Gesang)",
      "Prägte Augustinus entscheidend – damit mittelbar die gesamte westliche Theologie",
    ],
    radarwerte: { tradition: 80, schrift: 68, gnade: 62, gemeinschaft: 82, mystik: 50, vernunft: 70 },
    konfessionAffinität: { katholisch: 88, orthodox: 72, lutherisch: 60, reformiert: 52, anglikanisch: 75, baptistisch: 40, methodistisch: 55 },
  },
  {
    id: "hieronymus",
    name: "Hieronymus",
    kurzname: "Hieronymus",
    todesjahr: 420,
    gestorben: "† 420",
    herkunft: "Stridon (Dalmatien)",
    epoche: "Lateinisch",
    tradition: "West",
    bild: "/bilder/Hieronymus.png",
    kurzbeschreibung:
      "Gelehrter, Bibelübersetzer und Asket. Übersetzte die Bibel ins Lateinische (Vulgata) – die maßgebliche Bibelübersetzung des Westens.",
    biografie:
      "Hieronymus war ein bedeutender Bibelgelehrter und übersetzte die Bibel ins Lateinische, die sogenannte Vulgata. Er lebte als Asket in Bethlehem und führte umfangreiche Korrespondenz. Sein Werk prägte die westliche Bibelwissenschaft über Jahrhunderte.",
    hauptwerke: ["Vulgata (Bibelübersetzung)", "De Viris Illustribus", "Kommentare zu den Propheten"],
    kernthemen: ["Bibelübersetzung", "Askese", "Exegese", "Hebräisch-Studium"],
    errungenschaften: [
      "Übersetzte die gesamte Bibel ins Lateinische – die Vulgata prägte 1000 Jahre Christentum",
      "Erster Kirchenvater mit Kenntnissen des Hebräischen – pionier der Bibelwissenschaft",
      "Schrieb das erste Lexikon christlicher Schriftsteller (De Viris Illustribus)",
    ],
    radarwerte: { tradition: 72, schrift: 95, gnade: 50, gemeinschaft: 55, mystik: 60, vernunft: 82 },
    konfessionAffinität: { katholisch: 85, orthodox: 68, lutherisch: 72, reformiert: 70, anglikanisch: 74, baptistisch: 62, methodistisch: 60 },
  },
  {
    id: "augustinus-von-hippo",
    name: "Augustinus von Hippo",
    kurzname: "Augustinus",
    todesjahr: 430,
    gestorben: "† 430",
    herkunft: "Hippo Regius (heutiges Annaba, Algerien)",
    epoche: "Lateinisch",
    tradition: "West",
    bild: "/bilder/Augustinus von Hippo.png",
    kurzbeschreibung:
      "Einflussreichster Kirchenvater des Westens. Seine Werke prägten Theologie, Ethik und Kirche in Fragen von Gnade, Sünde und Erlösung nachhaltig.",
    biografie:
      "Augustinus war Bischof von Hippo in Nordafrika und einer der einflussreichsten Kirchenväter des Westens. Seine Werke, darunter Bekenntnisse und Der Gottesstaat, prägten Theologie, Ethik und Kirchenverständnis nachhaltig, besonders in Fragen von Gnade, Sünde und Erlösung.",
    hauptwerke: [
      "Confessiones (Bekenntnisse)",
      "De civitate Dei (Der Gottesstaat)",
      "De Trinitate",
    ],
    kernthemen: ["Gnadenlehre", "Erbsünde", "Prädestination", "Kirchenverständnis"],
    errungenschaften: [
      "Schrieb mit den Confessiones die erste Autobiographie der Weltliteratur",
      "Entwickelte die Gnadenlehre, die Reformation und Kalvinismus direkt beeinflusste",
      "Mit De civitate Dei legte er das Fundament westlicher politischer Theologie",
    ],
    zitat: "Unruhig ist unser Herz, bis es Ruhe findet in dir.",
    radarwerte: { tradition: 78, schrift: 82, gnade: 97, gemeinschaft: 75, mystik: 70, vernunft: 88 },
    konfessionAffinität: { katholisch: 90, orthodox: 65, lutherisch: 88, reformiert: 92, anglikanisch: 85, baptistisch: 70, methodistisch: 72 },
  },
];

export function getKirchenvaterById(id: string): Kirchenvater | undefined {
  return kirchenvaeter.find((k) => k.id === id);
}

export function getKirchenvaeterByEpoche(epoche: string): Kirchenvater[] {
  return kirchenvaeter.filter((k) => k.epoche === epoche);
}

export function getAllEpochen(): string[] {
  return [...new Set(kirchenvaeter.map((k) => k.epoche))];
}

export const epochenFarben: Record<string, string> = {
  Apostolisch: "#c96c12",
  Apologeten: "#a87c0d",
  Alexandrinisch: "#7a5c2a",
  Kappadokisch: "#4a6e6a",
  Lateinisch: "#6a3a5a",
};
