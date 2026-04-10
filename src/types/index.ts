export type Epoche = "Apostolisch" | "Apologeten" | "Alexandrinisch" | "Kappadokisch" | "Lateinisch";
export type Tradition = "Ost" | "West" | "Beide";
export type KonfessionId = "katholisch" | "orthodox" | "lutherisch" | "reformiert" | "anglikanisch" | "baptistisch" | "methodistisch";

export interface RadarWerte {
  tradition: number;     // Gewicht der Überlieferung/Lehramt (0-100)
  schrift: number;       // Gewicht der Heiligen Schrift (0-100)
  gnade: number;         // Betonung göttlicher Gnade (0-100)
  gemeinschaft: number;  // Bedeutung von Kirche/Gemeinschaft (0-100)
  mystik: number;        // Mystische/kontemplative Dimension (0-100)
  vernunft: number;      // Verhältnis Glaube & Vernunft/Philosophie (0-100)
}

export interface Kirchenvater {
  id: string;
  name: string;
  kurzname: string;
  geburtsjahr?: number;
  todesjahr: number;
  gestorben: string;
  herkunft: string;
  epoche: Epoche;
  tradition: Tradition;
  bild: string;
  kurzbeschreibung: string;
  biografie: string;
  hauptwerke: string[];
  kernthemen: string[];
  errungenschaften: string[];
  zitat?: string;
  konzile?: string[];
  radarwerte: RadarWerte;
  konfessionAffinität: Partial<Record<KonfessionId, number>>; // 0-100
}

export interface Thema {
  id: string;
  titel: string;
  beschreibung: string;
  kirchenvaeter: string[];
}

export interface Konfession {
  id: KonfessionId;
  name: string;
  kurzname: string;
  farbe: string;
  beschreibung: string;
  entstehung: string;
  kernprinzipien: string[];
  themaGewichte: Record<string, number>; // Thema → 0-100
}

export interface Frage {
  id: string;
  text: string;
  kategorie: keyof RadarWerte;
  antworten: Antwort[];
}

export interface Antwort {
  text: string;
  werte: Partial<RadarWerte>;
  konfessionPunkte?: Partial<Record<KonfessionId, number>>;
}
