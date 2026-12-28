// Eine Quelle für Timeline (Über mich) und "Zuletzt" (Startseite).
// Neuer Eintrag: Objekt anhängen, die Reihenfolge ergibt sich aus Jahr und Monat.

export type Category = 'druckerei' | 'digital' | 'leben';

export interface TimelineEntry {
  year: number;
  /** 1 bis 12. Fehlt der Monat, steht der Eintrag im Jahr unten. */
  month?: number;
  /** Jahr nur ungefähr bekannt, Anzeige mit "~". */
  approx?: boolean;
  cat: Category;
  title: string;
  text?: string;
  url?: string;
  urlLabel?: string;
}

export const categories: Record<Category, string> = {
  druckerei: 'Druckerei',
  digital: 'Digital',
  leben: 'Leben',
};

export interface Era {
  from: number;
  to: number;
  title: string;
  text: string;
}

export const eras: Era[] = [
  {
    from: 2024,
    to: 2026,
    title: 'Selbst bauen statt einkaufen',
    text: 'Mit KI als Werkzeug schreibe ich seit Ende 2024 die Software für den Betrieb selbst. Deshalb wird es ab hier eng.',
  },
  {
    from: 2003,
    to: 2023,
    title: 'Die Druckerei',
    text: 'Vom Einstieg in den Familienbetrieb bis zur kompletten Übernahme.',
  },
  {
    from: 1979,
    to: 2002,
    title: 'Anfänge',
    text: 'Lübeck, ein Amiga und die Kommandozeile.',
  },
];

export const entries: TimelineEntry[] = [
  // 2026
  {
    year: 2026,
    month: 10,
    cat: 'digital',
    title: '3D-Modell per Beschreibung',
    text: 'Kunden beschreiben ein Bauteil, die KI liefert ein druckbares Modell. Läuft direkt im Shop.',
  },
  {
    year: 2026,
    month: 9,
    cat: 'digital',
    title: 'Hygieneberatung Lübeck geht online',
    text: 'Neues Angebot für Pflegedienste, Praxen und Studios. Konzept und Website aus eigener Hand.',
    url: 'https://hygiene-luebeck.de',
    urlLabel: 'hygiene-luebeck.de',
  },
  {
    year: 2026,
    month: 8,
    cat: 'digital',
    title: 'E-Tasche ersetzt die Papier-Auftragstasche',
    text: 'Ein digitales Board direkt am ERP. Die Produktion sieht auf einen Blick, was ansteht.',
  },
  {
    year: 2026,
    month: 7,
    cat: 'digital',
    title: 'KI-Assistent für Kundenmails',
    text: 'Schreibt Antwortentwürfe im Helpdesk. Abschicken tut weiterhin ein Mensch.',
  },
  {
    year: 2026,
    month: 4,
    cat: 'digital',
    title: '3D-Druck-Konfigurator',
    text: 'Datei hochladen, 3D-Vorschau ansehen, Preis sofort sehen.',
  },
  {
    year: 2026,
    month: 3,
    cat: 'leben',
    title: 'hinzke.rocks',
    text: 'Diese Seite geht online.',
  },
  {
    year: 2026,
    month: 3,
    cat: 'digital',
    title: 'FlowBoost begleitet',
    text: 'Mitarbeit an einem Werkzeug für KI-Content: Anbindungen an Shop und Newsletter. Abgeschlossen.',
    url: 'https://www.flowboost.ai/',
    urlLabel: 'flowboost.ai',
  },
  {
    year: 2026,
    month: 3,
    cat: 'druckerei',
    title: 'Copyshop eingestellt',
    text: 'Weglassen ist auch eine Entscheidung. Der Fokus liegt auf Druck und Digital.',
  },
  {
    year: 2026,
    month: 3,
    cat: 'druckerei',
    title: 'Raus aus Microsoft 365',
    text: 'Die E-Mail zieht zu einem deutschen Hoster um, die Dienste auf eigene Server.',
  },
  {
    year: 2026,
    month: 3,
    cat: 'druckerei',
    title: 'Neuer Online-Shop',
    text: 'hinzke.de läuft auf Shopware 6 mit eigenen Plugins. Der erste Newsletter geht raus.',
    url: 'https://hinzke.de',
    urlLabel: 'hinzke.de',
  },
  {
    year: 2026,
    month: 2,
    cat: 'digital',
    title: 'Hinzke Digital startet',
    text: 'Was im eigenen Betrieb funktioniert, gibt es jetzt auch für andere.',
    url: 'https://hinzke.digital',
    urlLabel: 'hinzke.digital',
  },
  {
    year: 2026,
    month: 2,
    cat: 'digital',
    title: 'Eigene Server-Plattform',
    text: 'Alle Dienste ziehen auf eigene Server um. Seitdem liegt alles in Git.',
  },

  // 2025
  {
    year: 2025,
    cat: 'digital',
    title: 'Plot-Service online',
    text: 'Pläne hochladen und bestellen: ein eigenes Bestellportal für Architekten und Büros.',
    url: 'https://plot.hinzke.de',
    urlLabel: 'plot.hinzke.de',
  },

  // 2024
  {
    year: 2024,
    month: 11,
    cat: 'digital',
    title: 'Erste eigene Software',
    text: 'Statt weiter Software zu mieten, fange ich an, sie selbst zu schreiben. Den Anfang macht der Plot-Service.',
  },
  {
    year: 2024,
    month: 5,
    cat: 'druckerei',
    title: 'Hanse Graphics übernommen',
    text: 'Online-Shop und Kundenstamm der Lübecker Werbeagentur gehen in die Druckerei über.',
  },
  {
    year: 2024,
    cat: 'druckerei',
    title: 'Textildruck im Haus',
    text: 'Neue Sparte, komplett in Eigenproduktion.',
  },

  // 2003 bis 2023
  {
    year: 2022,
    month: 10,
    cat: 'druckerei',
    title: 'Alleingesellschafter',
    text: '100 Prozent. Mein Laden, meine Verantwortung.',
  },
  {
    year: 2022,
    month: 1,
    cat: 'druckerei',
    title: 'Druckerei aus Ahrensburg integriert',
    text: 'Der Inhaber gibt seinen Betrieb auf und kommt mit seinen Kunden ins Team.',
  },
  {
    year: 2019,
    month: 11,
    cat: 'druckerei',
    title: 'Geschäftsführer',
    text: 'Jetzt auch offiziell: Ich löse meinen Vater als Geschäftsführer ab.',
  },
  {
    year: 2019,
    cat: 'leben',
    title: 'Kind Nummer drei',
    text: 'Jetzt ist die Mannschaft komplett.',
  },
  {
    year: 2014,
    cat: 'leben',
    title: 'Kind Nummer zwei',
    text: 'Das Haus wird lauter, das Leben voller.',
  },
  {
    year: 2010,
    cat: 'leben',
    title: 'Kind Nummer eins',
    text: 'Ab jetzt wird alles anders (und besser).',
  },
  {
    year: 2009,
    cat: 'druckerei',
    title: 'Leitung übernommen',
    text: 'Als Prokurist führe ich den Betrieb ab jetzt faktisch.',
  },
  {
    year: 2009,
    cat: 'leben',
    title: 'RC-Park Lübeck e.V. gegründet',
    text: 'Gründungsvorsitzender eines Modellbau-Vereins. Weil man ja sonst nichts zu tun hat.',
    url: 'https://rc-park-hl.de/',
    urlLabel: 'rc-park-hl.de',
  },
  {
    year: 2007,
    month: 1,
    cat: 'druckerei',
    title: 'Prokura',
    text: 'Ab jetzt unterschreibe ich mit.',
  },
  {
    year: 2005,
    cat: 'leben',
    title: 'Heirat',
    text: 'Geheiratet. Seitdem ein Team.',
  },
  {
    year: 2003,
    month: 6,
    cat: 'druckerei',
    title: 'Einstieg in die Druckerei',
    text: 'Nach der Ausbildung geht es in den Familienbetrieb, zuerst als Assistenz der Geschäftsführung.',
  },
  {
    year: 2003,
    approx: true,
    cat: 'digital',
    title: 'Galactic Tales',
    text: 'MMO-Browsergame: Server betreut, Versionsverwaltung eingeführt, das Entwicklerteam zusammengebracht.',
    url: 'https://galactic-tales.eu',
    urlLabel: 'galactic-tales.eu',
  },

  // 1979 bis 2002
  {
    year: 2000,
    month: 3,
    cat: 'leben',
    title: 'Ausbildung zum Bürokaufmann',
    text: 'Das kaufmännische Handwerk. Die Technik läuft nebenher weiter.',
  },
  {
    year: 1999,
    cat: 'leben',
    title: 'Wehrdienst',
    text: 'Disziplin, Struktur und die Erkenntnis, dass Befehle nicht immer Sinn ergeben.',
  },
  {
    year: 1998,
    cat: 'digital',
    title: 'Praktikum beim Internet-Provider',
    text: 'Linux, HTML, die ersten richtigen Server. Der Grundstein für alles danach.',
  },
  {
    year: 1994,
    approx: true,
    cat: 'digital',
    title: 'Erste PCs und Linux',
    text: 'Ein 486er, dann SuSE und RedHat. Seitdem lässt mich die Kommandozeile nicht mehr los.',
  },
  {
    year: 1989,
    approx: true,
    cat: 'digital',
    title: 'Amiga 2000 und BASIC',
    text: 'Erst Spiele, dann die Frage „Wie funktioniert das?“ und die ersten eigenen Programme.',
  },
  {
    year: 1981,
    cat: 'druckerei',
    title: 'Der Vater gründet die Druckerei',
    text: 'Volker Hinzke eröffnet in Lübeck einen Reprografie-Betrieb. Gut 20 Jahre später steige ich ein.',
  },
  {
    year: 1979,
    cat: 'leben',
    title: 'Geboren in Lübeck',
    text: 'Hansestadt, Marzipan, Ostsee. Hier aufgewachsen, hier geblieben.',
  },
];

/** Neueste zuerst. Einträge ohne Monat stehen im Jahr unten. */
export const sorted = [...entries].sort(
  (a, b) => b.year - a.year || (b.month ?? 0) - (a.month ?? 0),
);

export const monthNames = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
