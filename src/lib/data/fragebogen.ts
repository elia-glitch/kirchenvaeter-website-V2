import type { Frage } from "@/types";

export const fragen: Frage[] = [
  {
    id: "f1",
    text: "Woher kommt für dich die Autorität im Glauben?",
    kategorie: "tradition",
    antworten: [
      {
        text: "Aus der Bibel allein – sie ist die höchste Richtschnur",
        werte: { schrift: 30, tradition: -10 },
        konfessionPunkte: { lutherisch: 20, reformiert: 20, baptistisch: 15 },
      },
      {
        text: "Aus Bibel und kirchlicher Überlieferung zusammen",
        werte: { tradition: 20, schrift: 10 },
        konfessionPunkte: { katholisch: 20, orthodox: 18, anglikanisch: 15 },
      },
      {
        text: "Aus meiner persönlichen Begegnung mit Gott",
        werte: { mystik: 20, gemeinschaft: -5 },
        konfessionPunkte: { methodistisch: 18, baptistisch: 12 },
      },
      {
        text: "Aus dem, was Vernunft und Glaube gemeinsam erkennen",
        werte: { vernunft: 25 },
        konfessionPunkte: { anglikanisch: 15, lutherisch: 10, reformiert: 10 },
      },
    ],
  },
  {
    id: "f2",
    text: "Was ist für dich das Abendmahl / die Eucharistie?",
    kategorie: "gemeinschaft",
    antworten: [
      {
        text: "Christus ist wirklich und leibhaftig gegenwärtig",
        werte: { tradition: 20, gemeinschaft: 15 },
        konfessionPunkte: { katholisch: 22, orthodox: 22, lutherisch: 15 },
      },
      {
        text: "Ein heiliges Gedächtnis und Zeichen – mehr symbolisch",
        werte: { schrift: 10, vernunft: 10 },
        konfessionPunkte: { reformiert: 20, baptistisch: 18, methodistisch: 12 },
      },
      {
        text: "Ein Gemeinschaftsmahl, das uns als Gläubige verbindet",
        werte: { gemeinschaft: 25 },
        konfessionPunkte: { methodistisch: 15, baptistisch: 15, anglikanisch: 12 },
      },
      {
        text: "Ein Geheimnis, das ich nicht vollständig erklären kann",
        werte: { mystik: 25 },
        konfessionPunkte: { orthodox: 20, katholisch: 12, anglikanisch: 12 },
      },
    ],
  },
  {
    id: "f3",
    text: "Wie erreichst du Heil und Erlösung?",
    kategorie: "gnade",
    antworten: [
      {
        text: "Allein durch Gottes Gnade – ich kann nichts dazu beitragen",
        werte: { gnade: 30 },
        konfessionPunkte: { lutherisch: 22, reformiert: 25, baptistisch: 15 },
      },
      {
        text: "Durch Gnade und die freie Entscheidung, sie anzunehmen",
        werte: { gnade: 20, vernunft: 10 },
        konfessionPunkte: { methodistisch: 22, anglikanisch: 15, katholisch: 15 },
      },
      {
        text: "Durch Gnade, Sakramente und ein Leben in der Kirche",
        werte: { tradition: 15, gemeinschaft: 15, gnade: 10 },
        konfessionPunkte: { katholisch: 22, orthodox: 20, anglikanisch: 12 },
      },
      {
        text: "Durch die innere Verwandlung und Heiligung des Lebens",
        werte: { mystik: 20, gnade: 15 },
        konfessionPunkte: { orthodox: 20, methodistisch: 18, katholisch: 10 },
      },
    ],
  },
  {
    id: "f4",
    text: "Was bedeutet 'Kirche' für dich?",
    kategorie: "gemeinschaft",
    antworten: [
      {
        text: "Eine weltweite Institution mit klarer Struktur und Leitung",
        werte: { tradition: 25, gemeinschaft: 15 },
        konfessionPunkte: { katholisch: 25, anglikanisch: 15 },
      },
      {
        text: "Die Gemeinschaft aller Glaubenden, sichtbar und unsichtbar",
        werte: { gemeinschaft: 25, schrift: 10 },
        konfessionPunkte: { lutherisch: 20, reformiert: 18, anglikanisch: 15 },
      },
      {
        text: "Meine Ortsgemeinde – überschaubar, persönlich, autonom",
        werte: { gemeinschaft: 20 },
        konfessionPunkte: { baptistisch: 25, methodistisch: 18 },
      },
      {
        text: "Der Weg der Heiligung – eine Gemeinschaft, die sich wandelt",
        werte: { mystik: 15, gemeinschaft: 15 },
        konfessionPunkte: { orthodox: 22, methodistisch: 15 },
      },
    ],
  },
  {
    id: "f5",
    text: "Welche Rolle spielt Tradition in deinem Glauben?",
    kategorie: "tradition",
    antworten: [
      {
        text: "Sie ist unverzichtbar – die Kirche hat Wahrheit bewahrt",
        werte: { tradition: 30 },
        konfessionPunkte: { katholisch: 22, orthodox: 22 },
      },
      {
        text: "Wichtig, aber Schrift steht darüber",
        werte: { tradition: 10, schrift: 20 },
        konfessionPunkte: { lutherisch: 18, anglikanisch: 15, reformiert: 15 },
      },
      {
        text: "Hilfreich als Orientierung, aber kein Selbstzweck",
        werte: { vernunft: 15, tradition: 5 },
        konfessionPunkte: { methodistisch: 15, baptistisch: 12, anglikanisch: 12 },
      },
      {
        text: "Weniger wichtig – jede Generation muss neu suchen",
        werte: { schrift: 15, vernunft: 10, tradition: -10 },
        konfessionPunkte: { baptistisch: 18, methodistisch: 12 },
      },
    ],
  },
  {
    id: "f6",
    text: "Wie wichtig ist stille Kontemplation oder Gebet in deinem Glauben?",
    kategorie: "mystik",
    antworten: [
      {
        text: "Zentral – Gottsuche ist ein innerer Weg der Stille",
        werte: { mystik: 30 },
        konfessionPunkte: { orthodox: 22, katholisch: 18 },
      },
      {
        text: "Wichtig, aber Gemeinschaft und Handeln sind genauso zentral",
        werte: { mystik: 15, gemeinschaft: 15 },
        konfessionPunkte: { methodistisch: 18, anglikanisch: 15 },
      },
      {
        text: "Das Wort Gottes ist wichtiger als innere Erfahrung",
        werte: { schrift: 20, mystik: -5 },
        konfessionPunkte: { lutherisch: 15, reformiert: 18, baptistisch: 12 },
      },
      {
        text: "Glaube zeigt sich vor allem im Tun und im Engagement",
        werte: { vernunft: 10, gemeinschaft: 15 },
        konfessionPunkte: { methodistisch: 20, baptistisch: 15 },
      },
    ],
  },
  {
    id: "f7",
    text: "Was denkst du über Philosophie und Wissenschaft im Verhältnis zum Glauben?",
    kategorie: "vernunft",
    antworten: [
      {
        text: "Vernunft und Glaube ergänzen sich – kein Widerspruch",
        werte: { vernunft: 30 },
        konfessionPunkte: { katholisch: 18, anglikanisch: 20, lutherisch: 15 },
      },
      {
        text: "Vernunft ist hilfreich, aber Glaube geht darüber hinaus",
        werte: { vernunft: 15, schrift: 10 },
        konfessionPunkte: { reformiert: 15, methodistisch: 15, orthodox: 12 },
      },
      {
        text: "Der Glaube hat seine eigene Logik – Vernunft hat Grenzen",
        werte: { mystik: 15, schrift: 15 },
        konfessionPunkte: { lutherisch: 12, orthodox: 18, baptistisch: 12 },
      },
      {
        text: "Glaube steht über der Vernunft – Offenbarung ist Fundament",
        werte: { tradition: 15, gnade: 10 },
        konfessionPunkte: { reformiert: 18, baptistisch: 15 },
      },
    ],
  },
  {
    id: "f8",
    text: "Welche Aussage über Gott trifft am besten auf dich zu?",
    kategorie: "mystik",
    antworten: [
      {
        text: "Gott ist nah und persönlich – ich erfahre ihn direkt",
        werte: { mystik: 25, gnade: 15 },
        konfessionPunkte: { methodistisch: 20, baptistisch: 18, lutherisch: 12 },
      },
      {
        text: "Gott ist heilig und groß – weit über mein Verstehen",
        werte: { mystik: 20, tradition: 10 },
        konfessionPunkte: { orthodox: 22, reformiert: 20, katholisch: 12 },
      },
      {
        text: "Gott handelt durch Geschichte und Gemeinschaft",
        werte: { gemeinschaft: 20, tradition: 15 },
        konfessionPunkte: { katholisch: 18, anglikanisch: 18 },
      },
      {
        text: "Gott begegnet mir im Wort der Bibel",
        werte: { schrift: 25 },
        konfessionPunkte: { lutherisch: 22, reformiert: 20, baptistisch: 15 },
      },
    ],
  },
  {
    id: "f9",
    text: "Wie siehst du soziales Engagement und Glauben?",
    kategorie: "gemeinschaft",
    antworten: [
      {
        text: "Untrennbar – Glaube ohne Taten ist tot",
        werte: { gemeinschaft: 25, vernunft: 10 },
        konfessionPunkte: { methodistisch: 25, anglikanisch: 18, baptistisch: 15 },
      },
      {
        text: "Wichtig, aber Glaube kommt zuerst – er motiviert das Handeln",
        werte: { gnade: 15, gemeinschaft: 15 },
        konfessionPunkte: { lutherisch: 18, katholisch: 15, reformiert: 15 },
      },
      {
        text: "Die Kirche hat eine prophetische Rolle in der Gesellschaft",
        werte: { tradition: 10, gemeinschaft: 20 },
        konfessionPunkte: { katholisch: 18, orthodox: 15, methodistisch: 15 },
      },
      {
        text: "Innere Transformation bringt äußere Veränderung",
        werte: { mystik: 20, gnade: 10 },
        konfessionPunkte: { orthodox: 18, methodistisch: 15, baptistisch: 12 },
      },
    ],
  },
  {
    id: "f10",
    text: "Was ist deine Sicht auf die Taufe?",
    kategorie: "gemeinschaft",
    antworten: [
      {
        text: "Sie ist heilswirksam – ein echtes Sakrament der Wiedergeburt",
        werte: { tradition: 20, gemeinschaft: 15 },
        konfessionPunkte: { katholisch: 22, orthodox: 22, lutherisch: 15 },
      },
      {
        text: "Ein äußeres Zeichen einer inneren Entscheidung – nur für Gläubige",
        werte: { schrift: 15, gemeinschaft: 10 },
        konfessionPunkte: { baptistisch: 25, methodistisch: 15 },
      },
      {
        text: "Ein Bundeszeichen, das Gott setzt – auch für Kinder von Gläubigen",
        werte: { tradition: 15, schrift: 15 },
        konfessionPunkte: { reformiert: 22, lutherisch: 18, anglikanisch: 15 },
      },
      {
        text: "Sie ist wichtig, aber nicht das Entscheidende",
        werte: { vernunft: 10, gnade: 10 },
        konfessionPunkte: { methodistisch: 15, anglikanisch: 15 },
      },
    ],
  },
  {
    id: "f11",
    text: "Was bewegt dich am meisten, wenn du an den Glauben denkst?",
    kategorie: "gnade",
    antworten: [
      {
        text: "Die bedingungslose Liebe und Gnade Gottes",
        werte: { gnade: 30 },
        konfessionPunkte: { lutherisch: 20, methodistisch: 20, baptistisch: 15 },
      },
      {
        text: "Die Tiefe der Überlieferung und die Weisheit der Generationen",
        werte: { tradition: 25 },
        konfessionPunkte: { orthodox: 22, katholisch: 22 },
      },
      {
        text: "Die Einheit und Verbundenheit mit anderen Gläubigen",
        werte: { gemeinschaft: 25 },
        konfessionPunkte: { methodistisch: 18, anglikanisch: 18, baptistisch: 15 },
      },
      {
        text: "Die Suche nach Wahrheit durch Schrift und Vernunft",
        werte: { schrift: 20, vernunft: 15 },
        konfessionPunkte: { reformiert: 18, lutherisch: 15, anglikanisch: 15 },
      },
    ],
  },
  {
    id: "f12",
    text: "Wie stellst du dir die Beziehung zwischen Kirche und Gesellschaft vor?",
    kategorie: "vernunft",
    antworten: [
      {
        text: "Die Kirche sollte eine prophetische Stimme in der Gesellschaft sein",
        werte: { gemeinschaft: 20, vernunft: 10 },
        konfessionPunkte: { methodistisch: 22, anglikanisch: 18, reformiert: 15 },
      },
      {
        text: "Staat und Kirche klar trennen – jeder in seinem Bereich",
        werte: { vernunft: 15, schrift: 10 },
        konfessionPunkte: { baptistisch: 25, lutherisch: 18 },
      },
      {
        text: "Kirche prägt Kultur und Gesellschaft von innen heraus",
        werte: { tradition: 20, gemeinschaft: 15 },
        konfessionPunkte: { katholisch: 22, anglikanisch: 18, orthodox: 15 },
      },
      {
        text: "Die beste Gemeinschaft entsteht, wenn Menschen sich wandeln",
        werte: { mystik: 15, gnade: 15 },
        konfessionPunkte: { orthodox: 18, methodistisch: 15, baptistisch: 12 },
      },
    ],
  },
];
