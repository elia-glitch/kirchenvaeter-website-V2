export type KonfessionKey = "KV" | "KA" | "OX" | "RE" | "PF" | "BA" | "AN";

export interface AntwortNeu {
  text: string;
  erklaerung: string;
  punkte: Record<KonfessionKey, number>;
}

export interface FrageNeu {
  id: string;
  text: string;
  antworten: AntwortNeu[];
}

export interface ResultProfil {
  key: KonfessionKey | "MIX";
  konfessionName: string;
  farbe: string;
  titel: string;
  text: string;
  besonders?: string;
  abgrenzung?: string;
  weiterdenken: string;
}

export const fragenNeu: FrageNeu[] = [
  {
    id: "f1",
    text: "Was ist die höchste Autorität im christlichen Glauben: Bibel, Tradition oder Lehramt?",
    antworten: [
      {
        text: "Bibel allein (Sola Scriptura)",
        erklaerung: "Die Heilige Schrift ist die einzige unfehlbare und letztgültige Autorität im Glauben. Alle Lehren, Traditionen und kirchlichen Aussagen müssen an ihr gemessen werden und können verworfen werden, wenn sie ihr widersprechen.",
        punkte: { KV: 0, KA: 0, OX: 0, RE: 1, PF: 0.7, BA: 1, AN: 0.4 },
      },
      {
        text: "Bibel + Tradition + Lehramt",
        erklaerung: "Die göttliche Offenbarung besteht aus Schrift und apostolischer Tradition, die gemeinsam durch das Lehramt der Kirche verbindlich ausgelegt werden. Die Kirche besitzt die Autorität, diese Wahrheit authentisch zu bewahren.",
        punkte: { KV: 0.8, KA: 1, OX: 0.6, RE: 0, PF: 0, BA: 0, AN: 0.4 },
      },
      {
        text: "Bibel innerhalb lebendiger Tradition",
        erklaerung: "Die Bibel ist Teil der lebendigen Überlieferung der Kirche. Wahrheit wird durch das kontinuierliche Leben der Kirche (Liturgie, Konzilien, Kirchenväter) bewahrt und weitergegeben.",
        punkte: { KV: 1, KA: 0.7, OX: 1, RE: 0, PF: 0.2, BA: 0, AN: 0.7 },
      },
      {
        text: "Bibel + direkte Geistführung",
        erklaerung: "Die Bibel ist zentral, aber der Heilige Geist wirkt auch heute unmittelbar und kann Gläubige individuell oder gemeinschaftlich leiten und neue Einsichten schenken.",
        punkte: { KV: 0.3, KA: 0.2, OX: 0.3, RE: 0.2, PF: 1, BA: 0.6, AN: 0.6 },
      },
    ],
  },
  {
    id: "f2",
    text: "Wer legt die Bibel verbindlich aus: der Einzelne, die Kirche oder eine autoritative Instanz?",
    antworten: [
      {
        text: "Das Individuum",
        erklaerung: "Jeder Gläubige kann die Bibel selbstständig verstehen, wenn er vom Heiligen Geist geleitet wird; keine Institution hat ein exklusives Auslegungsrecht.",
        punkte: { KV: 0, KA: 0, OX: 0, RE: 0.4, PF: 1, BA: 1, AN: 0.5 },
      },
      {
        text: "Die Gemeinschaft der Gläubigen",
        erklaerung: "Die Bibel wird in der Gemeinschaft der Gläubigen ausgelegt, wobei Austausch, Predigt und Tradition helfen, Fehlinterpretationen zu vermeiden.",
        punkte: { KV: 0.6, KA: 0.6, OX: 0.7, RE: 1, PF: 0.6, BA: 0.6, AN: 1 },
      },
      {
        text: "Ein kirchliches Lehramt",
        erklaerung: "Die Kirche besitzt eine autoritative Instanz, die verbindlich festlegt, wie die Bibel zu verstehen ist.",
        punkte: { KV: 0.7, KA: 1, OX: 0.5, RE: 0, PF: 0, BA: 0, AN: 0.3 },
      },
      {
        text: "Die Konzilien und Kirchenväter",
        erklaerung: "Die authentische Auslegung ergibt sich aus der kontinuierlichen Lehre der Kirche, besonders durch ökumenische Konzilien und die Kirchenväter.",
        punkte: { KV: 1, KA: 0.8, OX: 1, RE: 0, PF: 0.2, BA: 0, AN: 0.6 },
      },
    ],
  },
  {
    id: "f3",
    text: "Wer ist Gott, und wie wird die Dreieinigkeit verstanden?",
    antworten: [
      {
        text: "Als klar definiertes Dogma (Nicäa)",
        erklaerung: "Die Dreieinigkeit wird präzise formuliert: ein Gott in drei Personen (Vater, Sohn, Heiliger Geist), wie in den alten Glaubensbekenntnissen festgelegt.",
        punkte: { KV: 1, KA: 1, OX: 0.8, RE: 1, PF: 0.7, BA: 0.7, AN: 1 },
      },
      {
        text: "Als mystisches Geheimnis",
        erklaerung: "Die Dreieinigkeit wird als göttliches Mysterium verstanden, das nicht vollständig rational erklärt werden kann, sondern in Anbetung erfahren wird.",
        punkte: { KV: 0.9, KA: 0.7, OX: 1, RE: 0.4, PF: 0.6, BA: 0.3, AN: 0.7 },
      },
      {
        text: "Systematisch-theologisch erklärt",
        erklaerung: "Die Dreieinigkeit wird philosophisch und logisch-theologisch durchdacht und präzise definiert.",
        punkte: { KV: 0.6, KA: 0.5, OX: 0.4, RE: 1, PF: 0.5, BA: 0.6, AN: 0.8 },
      },
      {
        text: "Als persönlich erfahrbare Wirklichkeit",
        erklaerung: "Die Dreieinigkeit wird vor allem durch das Wirken des Heiligen Geistes im persönlichen Glaubensleben erfahrbar.",
        punkte: { KV: 0.5, KA: 0.4, OX: 0.6, RE: 0.4, PF: 1, BA: 0.6, AN: 0.6 },
      },
    ],
  },
  {
    id: "f4",
    text: "Wer ist Jesus Christus: wahrer Mensch, wahrer Gott oder beides?",
    antworten: [
      {
        text: "Wahrer Gott und wahrer Mensch (klassisch)",
        erklaerung: "Jesus Christus ist vollständig Gott und vollständig Mensch, vereint in einer Person – die klassische christologische Definition.",
        punkte: { KV: 1, KA: 1, OX: 1, RE: 1, PF: 1, BA: 1, AN: 1 },
      },
      {
        text: "Gott, der Vergöttlichung ermöglicht",
        erklaerung: "Christus wird als der verstanden, durch den der Mensch Anteil an der göttlichen Natur erhält (Theosis).",
        punkte: { KV: 0.9, KA: 0.6, OX: 0.9, RE: 0.3, PF: 0.5, BA: 0.3, AN: 0.6 },
      },
      {
        text: "Systematisch-theologisch beschrieben",
        erklaerung: "Christus wird vor allem in einem theologischen System erklärt (z. B. im Rahmen von Erlösungslehren).",
        punkte: { KV: 0.6, KA: 0.5, OX: 0.5, RE: 0.5, PF: 0.5, BA: 0.6, AN: 0.8 },
      },
      {
        text: "Mein persönlicher Retter",
        erklaerung: "Der Fokus liegt auf der persönlichen Beziehung zu Jesus als Retter und Herrn des individuellen Lebens.",
        punkte: { KV: 0.5, KA: 0.6, OX: 0.6, RE: 0.7, PF: 1, BA: 1, AN: 0.8 },
      },
    ],
  },
  {
    id: "f5",
    text: "Warum ist Christus gestorben, und welche Bedeutung hat sein Tod für den Menschen?",
    antworten: [
      {
        text: "Stellvertretende Strafe für meine Sünden",
        erklaerung: "Christus trägt stellvertretend die Strafe für die Sünden der Menschen und erfüllt so die göttliche Gerechtigkeit.",
        punkte: { KV: 0.2, KA: 0.4, OX: 0.2, RE: 1, PF: 0.8, BA: 1, AN: 0.6 },
      },
      {
        text: "Genugtuung und Versöhnung mit Gott",
        erklaerung: "Christus stellt die verletzte Ehre Gottes wieder her und bringt durch seinen Tod Versöhnung.",
        punkte: { KV: 0.5, KA: 1, OX: 0.5, RE: 0.6, PF: 0.4, BA: 0.5, AN: 0.7 },
      },
      {
        text: "Sieg über Sünde, Tod und das Böse",
        erklaerung: "Christus besiegt durch seinen Tod und seine Auferstehung die Mächte von Sünde, Tod und Teufel.",
        punkte: { KV: 1, KA: 0.7, OX: 1, RE: 0.4, PF: 0.6, BA: 0.4, AN: 0.6 },
      },
      {
        text: "Innere Erneuerung und Verwandlung",
        erklaerung: "Der Tod Christi ermöglicht die innere Erneuerung und Verwandlung des Menschen.",
        punkte: { KV: 0.6, KA: 0.6, OX: 0.7, RE: 0.5, PF: 1, BA: 0.7, AN: 0.7 },
      },
    ],
  },
  {
    id: "f6",
    text: "Wie wird der Mensch gerettet: durch Gnade, Glauben, Werke oder eine Verbindung davon?",
    antworten: [
      {
        text: "Allein durch Glauben (Sola Fide)",
        erklaerung: "Der Mensch wird allein durch den Glauben an Jesus Christus gerechtfertigt, unabhängig von eigenen Werken. Gute Werke sind eine Folge der Rettung, aber nicht deren Ursache.",
        punkte: { KV: 0.3, KA: 0, OX: 0, RE: 1, PF: 0.7, BA: 1, AN: 0.6 },
      },
      {
        text: "Durch Gnade und gelebtes Leben",
        erklaerung: "Die Erlösung geschieht durch Gottes Gnade, aber der Mensch muss aktiv mitwirken durch gute Werke, Sakramente und ein Leben im Gehorsam.",
        punkte: { KV: 0.8, KA: 1, OX: 0.9, RE: 0, PF: 0.3, BA: 0, AN: 0.7 },
      },
      {
        text: "Durch Vergöttlichung (Theosis)",
        erklaerung: "Rettung ist ein Prozess, in dem der Mensch durch Gottes Gnade Anteil am göttlichen Leben bekommt und innerlich verwandelt wird.",
        punkte: { KV: 1, KA: 0.6, OX: 1, RE: 0, PF: 0.3, BA: 0, AN: 0.5 },
      },
      {
        text: "Durch Bekehrung und Geistwirken",
        erklaerung: "Rettung beginnt mit einer bewussten Bekehrung und wird durch das fortlaufende Wirken des Heiligen Geistes im Leben des Gläubigen geprägt.",
        punkte: { KV: 0.5, KA: 0.5, OX: 0.5, RE: 0.6, PF: 1, BA: 1, AN: 0.7 },
      },
    ],
  },
  {
    id: "f7",
    text: "Verfügt der Mensch über einen freien Willen im Hinblick auf das Heil?",
    antworten: [
      {
        text: "Nein – stark durch Sünde eingeschränkt",
        erklaerung: "Der Mensch ist durch die Sünde so gebunden, dass er aus eigener Kraft nicht zu Gott kommen kann; Rettung ist vollständig Gottes Werk.",
        punkte: { KV: 0.4, KA: 0.3, OX: 0.2, RE: 1, PF: 0.4, BA: 0.5, AN: 0.6 },
      },
      {
        text: "Ja, aber durch Gnade befähigt",
        erklaerung: "Der Mensch hat einen freien Willen, aber dieser wird durch Gottes Gnade befähigt, sich für das Gute zu entscheiden.",
        punkte: { KV: 0.9, KA: 1, OX: 0.9, RE: 0.2, PF: 0.7, BA: 0.7, AN: 0.9 },
      },
      {
        text: "Gott und Mensch wirken zusammen (Synergie)",
        erklaerung: "Gott und Mensch wirken zusammen im Heilsprozess; der Mensch antwortet aktiv auf Gottes Gnade.",
        punkte: { KV: 1, KA: 0.9, OX: 1, RE: 0, PF: 0.6, BA: 0.5, AN: 0.8 },
      },
      {
        text: "Freie, persönliche Entscheidung",
        erklaerung: "Der Mensch kann sich aus freiem Willen für oder gegen Gott entscheiden; die Betonung liegt auf persönlicher Wahl.",
        punkte: { KV: 0.6, KA: 0.6, OX: 0.6, RE: 0.3, PF: 1, BA: 1, AN: 0.7 },
      },
    ],
  },
  {
    id: "f8",
    text: "Kann ein Mensch das Heil verlieren, oder ist es endgültig gesichert?",
    antworten: [
      {
        text: "Nein – wer gerettet ist, bleibt gerettet",
        erklaerung: "Wer wirklich gerettet ist, kann das Heil nicht mehr verlieren; Gottes Erwählung ist endgültig.",
        punkte: { KV: 0.3, KA: 0, OX: 0, RE: 1, PF: 0.5, BA: 0.7, AN: 0.5 },
      },
      {
        text: "Ja – durch Sünde oder Abfall möglich",
        erklaerung: "Ein Mensch kann durch Sünde oder Abfall vom Glauben das Heil verlieren.",
        punkte: { KV: 1, KA: 1, OX: 1, RE: 0.2, PF: 0.9, BA: 0.8, AN: 0.7 },
      },
      {
        text: "Offen – in schöpferischer Spannung",
        erklaerung: "Die Frage bleibt in gewisser Spannung; sowohl Warnungen als auch Zusagen werden ernst genommen.",
        punkte: { KV: 0.7, KA: 0.6, OX: 0.7, RE: 0.6, PF: 0.7, BA: 0.6, AN: 1 },
      },
      {
        text: "Hängt vom Lebenswandel ab",
        erklaerung: "Das Heil steht in enger Verbindung mit dem tatsächlichen Lebenswandel und Glaubensgehorsam.",
        punkte: { KV: 0.9, KA: 0.9, OX: 0.9, RE: 0.3, PF: 1, BA: 0.8, AN: 0.8 },
      },
    ],
  },
  {
    id: "f9",
    text: "Was ist die Kirche: Institution, geistliche Gemeinschaft oder beides?",
    antworten: [
      {
        text: "Sichtbare, hierarchische Institution",
        erklaerung: "Die Kirche ist eine konkrete, sichtbare Organisation mit klarer Struktur, Ämtern und Autorität.",
        punkte: { KV: 0.9, KA: 1, OX: 1, RE: 0.3, PF: 0.3, BA: 0.2, AN: 0.7 },
      },
      {
        text: "Mystischer Leib Christi",
        erklaerung: "Die Kirche ist eine geistliche Realität: der Leib Christi, in dem Gläubige durch Sakramente und Gnade verbunden sind.",
        punkte: { KV: 1, KA: 0.9, OX: 0.9, RE: 0.6, PF: 0.7, BA: 0.5, AN: 0.8 },
      },
      {
        text: "Gemeinschaft aller wahren Gläubigen",
        erklaerung: "Die Kirche besteht primär aus allen wahren Gläubigen, unabhängig von sichtbaren Strukturen.",
        punkte: { KV: 0.5, KA: 0.3, OX: 0.3, RE: 1, PF: 0.8, BA: 1, AN: 0.7 },
      },
      {
        text: "Gemeinschaft + erfahrbares Geistwirken",
        erklaerung: "Die Kirche ist sowohl Gemeinschaft als auch ein Ort, an dem der Heilige Geist aktiv wirkt und erfahrbar ist.",
        punkte: { KV: 0.7, KA: 0.6, OX: 0.7, RE: 0.6, PF: 1, BA: 0.8, AN: 0.8 },
      },
    ],
  },
  {
    id: "f10",
    text: "Welche Rolle spielt Maria von Nazareth im christlichen Glauben?",
    antworten: [
      {
        text: "Hochverehrt mit dogmatischer Sonderstellung",
        erklaerung: "Maria hat eine einzigartige Stellung mit definierten Dogmen (Unbefleckte Empfängnis, Aufnahme in den Himmel).",
        punkte: { KV: 0.8, KA: 1, OX: 0.8, RE: 0, PF: 0, BA: 0, AN: 0.4 },
      },
      {
        text: "Gottesgebärerin – ohne spätere westliche Dogmen",
        erklaerung: "Maria wird hoch geehrt als Mutter Gottes, aber ohne spätere westliche Dogmen wie die Unbefleckte Empfängnis.",
        punkte: { KV: 1, KA: 0.7, OX: 1, RE: 0.2, PF: 0.1, BA: 0.1, AN: 0.6 },
      },
      {
        text: "Respektierte biblische Person",
        erklaerung: "Maria ist ein Vorbild im Glauben, aber nicht Gegenstand besonderer Verehrung oder dogmatischer Aussagen.",
        punkte: { KV: 0.4, KA: 0.2, OX: 0.2, RE: 1, PF: 0.9, BA: 1, AN: 0.8 },
      },
      {
        text: "Kaum relevant für den Glaubensalltag",
        erklaerung: "Maria spielt im praktischen Glaubensleben keine bedeutende Rolle.",
        punkte: { KV: 0.2, KA: 0, OX: 0, RE: 0.7, PF: 1, BA: 1, AN: 0.6 },
      },
    ],
  },
  {
    id: "f11",
    text: "Welche Bedeutung hat die Taufe?",
    antworten: [
      {
        text: "Sakrament mit realer Gnadenwirkung",
        erklaerung: "Die Taufe bewirkt objektiv geistliche Wiedergeburt und Eingliederung in die Kirche.",
        punkte: { KV: 1, KA: 1, OX: 1, RE: 0.7, PF: 0.3, BA: 0, AN: 0.9 },
      },
      {
        text: "Bundeszeichen (auch für Kinder)",
        erklaerung: "Die Taufe ist ein Zeichen des Bundes Gottes mit dem Menschen, ohne automatisch rettende Wirkung.",
        punkte: { KV: 0.6, KA: 0.5, OX: 0.4, RE: 1, PF: 0.5, BA: 0.3, AN: 0.8 },
      },
      {
        text: "Glaubenstaufe – nur für bewusste Gläubige",
        erklaerung: "Nur bewusste Gläubige werden getauft; die Taufe folgt auf persönlichen Glauben.",
        punkte: { KV: 0.2, KA: 0, OX: 0, RE: 0.3, PF: 1, BA: 1, AN: 0.3 },
      },
      {
        text: "Symbol und geistliches Erlebnis",
        erklaerung: "Die Taufe ist ein öffentliches Zeichen und oft mit einer persönlichen geistlichen Erfahrung verbunden.",
        punkte: { KV: 0.4, KA: 0.3, OX: 0.4, RE: 0.5, PF: 1, BA: 0.9, AN: 0.6 },
      },
    ],
  },
  {
    id: "f12",
    text: "Was geschieht im Abendmahl?",
    antworten: [
      {
        text: "Realpräsenz – Christus ist wirklich gegenwärtig",
        erklaerung: "Christus ist wirklich und real im Abendmahl gegenwärtig – Leib und Blut werden empfangen.",
        punkte: { KV: 1, KA: 1, OX: 1, RE: 0, PF: 0, BA: 0, AN: 0 },
      },
      {
        text: "Geistliche Gegenwart Christi",
        erklaerung: "Christus ist geistlich gegenwärtig und wirkt real, aber nicht materiell.",
        punkte: { KV: 0, KA: 0, OX: 0, RE: 1, PF: 0, BA: 0, AN: 1 },
      },
      {
        text: "Symbolisches Gedächtnismahl",
        erklaerung: "Das Abendmahl ist vor allem ein symbolisches Erinnerungsmahl an den Tod Jesu.",
        punkte: { KV: 0, KA: 0, OX: 0, RE: 0, PF: 0, BA: 1, AN: 0 },
      },
      {
        text: "Geistliches Erlebnis mit Geistwirken",
        erklaerung: "Das Abendmahl ist eine geistliche Erfahrung, in der der Heilige Geist besonders wirkt.",
        punkte: { KV: 0, KA: 0, OX: 0, RE: 0, PF: 1, BA: 0, AN: 0 },
      },
    ],
  },
  {
    id: "f13",
    text: "Wie wird das Bußsakrament bzw. die Beichte verstanden und praktiziert?",
    antworten: [
      {
        text: "Sakrament mit priesterlicher Absolution",
        erklaerung: "Sünden werden vor einem Priester bekannt, der in Vollmacht Gottes Vergebung zuspricht.",
        punkte: { KV: 0.9, KA: 1, OX: 0.8, RE: 0, PF: 0, BA: 0, AN: 0.5 },
      },
      {
        text: "Geistliche Begleitung ohne juristischen Charakter",
        erklaerung: "Beichte geschieht mit geistlicher Begleitung, aber weniger formal und juristisch.",
        punkte: { KV: 1, KA: 0.8, OX: 1, RE: 0.2, PF: 0.4, BA: 0.3, AN: 0.7 },
      },
      {
        text: "Direkt zu Gott – ohne menschlichen Vermittler",
        erklaerung: "Sünden werden direkt Gott bekannt, ohne einen menschlichen Vermittler.",
        punkte: { KV: 0.4, KA: 0, OX: 0, RE: 1, PF: 1, BA: 1, AN: 0.8 },
      },
      {
        text: "Buße und persönliche Seelsorge",
        erklaerung: "Beichte umfasst persönliche Umkehr, Gebet und oft pastorale Begleitung.",
        punkte: { KV: 0.6, KA: 0.5, OX: 0.6, RE: 0.7, PF: 1, BA: 1, AN: 0.9 },
      },
    ],
  },
  {
    id: "f14",
    text: "Wie werden kirchliche Ämter theologisch begründet?",
    antworten: [
      {
        text: "Apostolische Sukzession und Weihesakrament",
        erklaerung: "Kirchliche Ämter werden durch Weitergabe von Autorität seit den Aposteln begründet.",
        punkte: { KV: 1, KA: 1, OX: 1, RE: 0.2, PF: 0.1, BA: 0, AN: 0.9 },
      },
      {
        text: "Ordiniertes Amt ohne sakramentale Bedeutung",
        erklaerung: "Es gibt geistliche Leiter, aber ohne starke sakramentale Bedeutung.",
        punkte: { KV: 0.7, KA: 0.6, OX: 0.6, RE: 1, PF: 0.6, BA: 0.5, AN: 1 },
      },
      {
        text: "Allgemeines Priestertum aller Gläubigen",
        erklaerung: "Alle Gläubigen haben direkten Zugang zu Gott und tragen geistliche Verantwortung.",
        punkte: { KV: 0.5, KA: 0.3, OX: 0.3, RE: 1, PF: 1, BA: 1, AN: 0.7 },
      },
      {
        text: "Charismatische Berufung durch den Geist",
        erklaerung: "Leitung entsteht durch geistliche Berufung und Gaben des Heiligen Geistes.",
        punkte: { KV: 0.6, KA: 0.4, OX: 0.5, RE: 0.5, PF: 1, BA: 0.8, AN: 0.7 },
      },
    ],
  },
  {
    id: "f15",
    text: "Was geschieht nach dem Tod: gibt es Himmel, Hölle oder Zwischenzustände wie ein Fegefeuer?",
    antworten: [
      {
        text: "Himmel, Hölle und Fegefeuer",
        erklaerung: "Neben Himmel und Hölle gibt es einen Reinigungszustand für Gläubige.",
        punkte: { KV: 0.7, KA: 1, OX: 0.3, RE: 0, PF: 0, BA: 0, AN: 0.4 },
      },
      {
        text: "Himmel und Hölle mit Zwischenzustand",
        erklaerung: "Es gibt einen Zwischenzustand nach dem Tod, aber kein Fegefeuer im westlichen Sinne.",
        punkte: { KV: 1, KA: 0.7, OX: 1, RE: 0.8, PF: 0.7, BA: 0.7, AN: 0.8 },
      },
      {
        text: "Himmel und Hölle – teilweise symbolisch",
        erklaerung: "Himmel und Hölle werden teilweise metaphorisch oder existenziell verstanden.",
        punkte: { KV: 0.6, KA: 0.4, OX: 0.5, RE: 1, PF: 0.7, BA: 0.7, AN: 1 },
      },
      {
        text: "Starker Fokus auf Wiederkunft und Endgericht",
        erklaerung: "Starker Fokus auf Wiederkunft Christi, Gericht und ewiges Schicksal.",
        punkte: { KV: 0.7, KA: 0.6, OX: 0.7, RE: 0.7, PF: 1, BA: 0.9, AN: 0.7 },
      },
    ],
  },
];

// ── Konfessions-Metadaten ──────────────────────────────────────────────────

export const konfessionsMeta: Record<KonfessionKey, { name: string; farbe: string }> = {
  KV: { name: "Kirchenväter",          farbe: "#c96c12" },
  KA: { name: "Römisch-Katholisch",    farbe: "#c9813a" },
  OX: { name: "Griechisch-Orthodox",   farbe: "#4a7cba" },
  RE: { name: "Reformiert",            farbe: "#7a6aaa" },
  PF: { name: "Pfingstl./Charismat.",  farbe: "#c04a4a" },
  BA: { name: "Baptistisch",           farbe: "#5a9a8a" },
  AN: { name: "Anglikanisch",          farbe: "#ba7a4a" },
};

// ── Ergebnisprofile ──────────────────────────────────────────────────────

export const resultProfile: Record<KonfessionKey | "MIX", ResultProfil> = {
  KV: {
    key: "KV",
    konfessionName: "Kirchenväter",
    farbe: "#c96c12",
    titel: "Stark kirchenväterlich geprägt",
    text: "Deine Antworten zeigen eine hohe Übereinstimmung mit den Überzeugungen der frühen Christen, wie sie etwa von Irenäus von Lyon oder Augustinus von Hippo vertreten wurden. Du verstehst den Glauben als etwas, das in einer lebendigen Tradition weitergegeben wird – nicht nur als individuelle Überzeugung. Themen wie Kirche, Sakramente und Einheit spielen für dich eine zentrale Rolle.",
    besonders: "Viele heutige Christen entfernen sich unbewusst von den frühen Wurzeln. Du hingegen liegst erstaunlich nah dran.",
    weiterdenken: "Was würde es konkret bedeuten, diesen frühkirchlichen Ansatz heute konsequent zu leben?",
  },
  KA: {
    key: "KA",
    konfessionName: "Römisch-Katholisch",
    farbe: "#c9813a",
    titel: "Katholisch geprägt",
    text: "Deine Antworten zeigen eine starke Übereinstimmung mit der Theologie der katholischen Kirche und ihrer historischen Entwicklung aus der frühen Kirche. Du betonst die Bedeutung von Tradition und Kirche, die Rolle der Sakramente sowie einen Glauben, der Gnade und gelebtes Leben verbindet. Du liegst damit auch nahe an zentralen Gedanken der Kirchenväter wie Augustinus von Hippo.",
    weiterdenken: "Wo unterscheidet sich die heutige katholische Lehre von der frühen Kirche – und wo ist sie ihr besonders treu geblieben?",
  },
  OX: {
    key: "OX",
    konfessionName: "Griechisch-Orthodox",
    farbe: "#4a7cba",
    titel: "Orthodox geprägt",
    text: "Deine Antworten zeigen eine starke Nähe zur Theologie der orthodoxen Kirchen – und damit oft auch besonders nah an der Denkweise der frühen Christen. Du betonst den Glauben als mystische und geistliche Wirklichkeit, die Verwandlung des Menschen (Theosis) sowie die Bedeutung von Liturgie und Tradition. Viele deiner Antworten liegen sehr nahe bei den Kirchenvätern – teilweise sogar näher als westliche Entwicklungen.",
    weiterdenken: "Warum hat sich die östliche Kirche in manchen Punkten anders entwickelt als die westliche?",
  },
  RE: {
    key: "RE",
    konfessionName: "Reformiert",
    farbe: "#7a6aaa",
    titel: "Reformatorisch geprägt",
    text: "Deine Antworten zeigen eine klare Nähe zur Theologie der Reformation, wie sie im 16. Jahrhundert entwickelt wurde. Du betonst die Bibel als höchste Autorität, die Rechtfertigung durch Glauben sowie eine kritischere Sicht auf kirchliche Strukturen. Damit unterscheidest du dich in einigen Punkten deutlich von den Kirchenvätern, insbesondere bei Tradition, Sakramentenverständnis und Kirchenverständnis.",
    weiterdenken: "Welche dieser Unterschiede sind bewusste Korrekturen – und wo könnten ursprüngliche Aspekte verloren gegangen sein?",
  },
  PF: {
    key: "PF",
    konfessionName: "Pfingstlerisch / Charismatisch",
    farbe: "#c04a4a",
    titel: "Pfingstlerisch / charismatisch geprägt",
    text: "Deine Antworten zeigen eine Nähe zu freikirchlichen oder evangelikalen Strömungen. Du betonst den persönlichen Glauben und die Entscheidung, die direkte Beziehung zu Gott sowie eine eher freie, nicht institutionelle Kirche. Damit entfernst du dich teilweise deutlich von der frühen Kirche, die stärker gemeinschaftlich und strukturiert dachte.",
    besonders: "Du legst großen Wert auf persönliche Überzeugung – ein Aspekt, der in der frühen Kirche weniger im Zentrum stand.",
    weiterdenken: "Wie könnte eine Verbindung aussehen zwischen persönlichem Glauben und historischer Verwurzelung?",
  },
  BA: {
    key: "BA",
    konfessionName: "Baptistisch",
    farbe: "#5a9a8a",
    titel: "Baptistisch geprägt",
    text: "Deine Antworten zeigen eine klare Nähe zur baptistischen Tradition und zu freikirchlichen Strömungen, die den Glauben bewusst und persönlich leben. Im Zentrum steht für dich die eigene Entscheidung für den Glauben. Du verstehst Christsein als einen bewussten Schritt, der nicht automatisch, sondern aus Überzeugung geschieht. Du betonst die persönliche Glaubensentscheidung, die Bedeutung der Gläubigentaufe, die Eigenverantwortung im Glauben sowie eine vom Staat unabhängige Gemeinde.",
    besonders: "Du legst großen Wert auf Authentizität und darauf, dass Glaube wirklich \"dir gehört\" – nicht nur übernommen wird.",
    abgrenzung: "Im Unterschied zu stärker traditionsgebundenen Kirchen spielt für dich die historische Kontinuität eine geringere Rolle als die persönliche Überzeugung.",
    weiterdenken: "Wie lässt sich persönliche Glaubensfreiheit mit einer verbindlichen gemeinsamen Lehre verbinden?",
  },
  AN: {
    key: "AN",
    konfessionName: "Anglikanisch",
    farbe: "#ba7a4a",
    titel: "Anglikanisch geprägt",
    text: "Deine Antworten zeigen eine Nähe zur anglikanischen Tradition, die versucht, verschiedene Strömungen des Christentums miteinander zu verbinden. Du bewegst dich in einem Spannungsfeld aus Tradition, Schrift und Vernunft und suchst bewusst nach einem ausgewogenen Zugang zum Glauben. Du betonst die Balance zwischen Tradition und Erneuerung, die Bedeutung von Liturgie und kirchlicher Ordnung sowie die Offenheit für unterschiedliche theologische Perspektiven.",
    besonders: "Du vereinst oft scheinbare Gegensätze – etwa katholische Formen und reformatorische Inhalte – und suchst einen vermittelnden Weg.",
    abgrenzung: "Im Vergleich zu stärker festgelegten Traditionen bist du offener für Vielfalt, ohne dabei die historische Verwurzelung aufzugeben.",
    weiterdenken: "Wie viel Vielfalt verträgt eine gemeinsame Glaubensbasis – und wo braucht es klare Grenzen?",
  },
  MIX: {
    key: "MIX",
    konfessionName: "Gemischtes Profil",
    farbe: "#8a8070",
    titel: "Gemischtes Profil",
    text: "Deine Antworten lassen sich keiner einzelnen Tradition eindeutig zuordnen – du vereinst Elemente aus verschiedenen konfessionellen Richtungen. Du denkst eigenständig und differenziert, kombinierst Tradition und persönliche Überzeugung und bewegst dich zwischen verschiedenen theologischen Ansätzen.",
    besonders: "Du kannst bewusst entscheiden, welche Elemente du übernehmen willst – statt einfach einer Tradition zu folgen.",
    abgrenzung: "Wo fehlen dir vielleicht klare Grundlagen oder ein roter Faden?",
    weiterdenken: "Warum glaubst du, was du glaubst?",
  },
};

// ── Auswertungslogik ──────────────────────────────────────────────────────

export const KONFESSION_KEYS: KonfessionKey[] = ["KV", "KA", "OX", "RE", "PF", "BA", "AN"];
export const MAX_SCORE = fragenNeu.length; // 15 × 1.0 max
export const GEMISCHT_SCHWELLE = MAX_SCORE * 0.05; // 5% Abstand

export function berechneErgebnis(answers: Record<string, number>): {
  scores: Record<KonfessionKey, number>;
  ranked: { key: KonfessionKey; score: number }[];
  winner: KonfessionKey | "MIX";
} {
  const scores: Record<KonfessionKey, number> = { KV: 0, KA: 0, OX: 0, RE: 0, PF: 0, BA: 0, AN: 0 };

  fragenNeu.forEach((frage) => {
    const idx = answers[frage.id];
    if (idx === undefined) return;
    const antwort = frage.antworten[idx];
    KONFESSION_KEYS.forEach((k) => {
      scores[k] += antwort.punkte[k] ?? 0;
    });
  });

  const ranked = KONFESSION_KEYS
    .map((k) => ({ key: k, score: scores[k] }))
    .sort((a, b) => b.score - a.score);

  const gap = ranked[0].score - ranked[1].score;
  const winner: KonfessionKey | "MIX" = gap < GEMISCHT_SCHWELLE ? "MIX" : ranked[0].key;

  return { scores, ranked, winner };
}
