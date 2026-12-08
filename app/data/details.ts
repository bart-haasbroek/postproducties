import type { MediaItem } from "./media";

/**
 * Teksten voor de detailpagina's, per slug (het laatste deel van de url).
 *
 * LET OP: dit zijn VOORBEELDTEKSTEN om te laten zien hoe een detailpagina eruit kan zien.
 * Vervang ze door de echte informatie over de opdracht voordat de site live gaat.
 * Laat een veld weg om het onderdeel te verbergen.
 */
export type Details = Pick<
  MediaItem,
  "about" | "assignment" | "approach" | "result" | "quote" | "credits" | "client" | "year" | "role" | "tools"
>;

export const details: Record<string, Details> = {
  // ── Video's ──────────────────────────────────────────────────────────
  "plein10-2022": {
    role: "Montage, kleurcorrectie",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    about: ["Een video die in korte tijd laat zien waar Plein10 voor staat: de mensen, de plek en de sfeer."],
    assignment: [
      "De vraag was om van een flinke hoeveelheid beeldmateriaal één samenhangend verhaal te maken dat zowel op de website als op social media werkt.",
    ],
    approach: [
      "Ik ben begonnen met het uitschrijven van de verhaallijn: wat moet de kijker als eerste zien, en waar wil je ze aan het eind laten? Pas daarna ben ik gaan monteren.",
      "Na de eerste opzet hebben we samen gekeken welke momenten echt iets toevoegen. Een aantal mooie shots is gesneuveld omdat ze het verhaal niet verder hielpen.",
    ],
  },
  "landal-campagne-waterparken": {
    client: "Landal GreenParks",
    role: "Montage",
    tools: ["Premiere Pro"],
    about: ["Een korte campagnevideo voor de waterparken van Landal, gemaakt voor online advertenties."],
    assignment: [
      "In vijftien seconden het gevoel van een dag op het water overbrengen, met de boodschap en het logo duidelijk in beeld.",
    ],
    approach: [
      "Bij zo'n korte video telt elke seconde. We hebben verschillende openingen geprobeerd om te zien welke het snelst de aandacht pakt, en het ritme afgestemd op de muziek.",
    ],
  },
  "vcl-sea": {
    client: "VCL",
    role: "Montage, kleurcorrectie",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    about: ["Een sfeervolle video van VCL@SEA: muziek, mensen en zee in één minuut."],
    assignment: ["Een video die de energie van het evenement vangt en zin geeft in een volgende editie."],
    approach: [
      "De montage volgt de opbouw van een dag: van de eerste bezoekers tot het hoogtepunt op het podium. Zo voelt de minuut als een complete beleving.",
    ],
  },
  "salto-familievideo": {
    client: "SALTO",
    role: "Montage",
    tools: ["Premiere Pro"],
    about: ["Een persoonlijke video over een familie, waarin hun eigen verhaal centraal staat."],
    assignment: ["Laten zien wat SALTO in het dagelijks leven betekent, verteld door de mensen zelf."],
    approach: [
      "Uit de interviews heb ik de momenten gehaald die het verhaal dragen. De beelden ondersteunen wat er gezegd wordt, in plaats van ervan af te leiden.",
      "Over de volgorde van de quotes hebben we een paar keer gesparrd. Een kleine verschuiving maakte het einde een stuk sterker.",
    ],
    quote: {
      text: "Voorbeeldquote: hier komt een korte reactie van de opdrachtgever over de samenwerking.",
      author: "Naam, functie (voorbeeld)",
    },
  },
  "salto-interview": {
    client: "SALTO",
    role: "Montage, ondertiteling",
    tools: ["Premiere Pro"],
    about: ["Een interviewvideo met Engelse ondertiteling, bedoeld voor een internationaal publiek."],
    assignment: ["Een lang interview terugbrengen tot een helder en prettig te volgen verhaal."],
    approach: [
      "Bij een interview zit het verhaal in de keuzes: wat laat je weg? Ik heb de kern eruit gelicht en de overgangen zo gemaakt dat het als één doorlopend gesprek voelt.",
    ],
  },
  "landal-valentijnscampagne": {
    client: "Landal GreenParks",
    role: "Montage",
    tools: ["Premiere Pro"],
    about: ["Een campagnevideo rond Valentijnsdag, met een knipoog."],
    assignment: ["Een korte, opvallende video voor online advertenties rond Valentijnsdag."],
    approach: [
      "De grap moet in een paar seconden landen. We hebben gespeeld met timing en muziek tot het moment precies goed viel.",
    ],
  },
  "bvm-tompoezenfestival": {
    client: "BVM",
    role: "Montage",
    tools: ["Premiere Pro"],
    about: ["De aftrapvideo voor het Tompoezenfestival: vrolijk, kleurrijk en met een duidelijke uitnodiging."],
    assignment: ["Aandacht trekken voor het festival en mensen enthousiast maken om te komen."],
    approach: [
      "De presentator en de kleuren doen al veel; de montage houdt het tempo hoog en laat de boodschap duidelijk terugkomen aan het eind.",
    ],
  },
  "ssr23-aftermovie": {
    role: "Montage, kleurcorrectie",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    about: ["De aftermovie van SSR23: een terugblik op het evenement."],
    assignment: [
      "Van een heel evenement een aftermovie maken die zowel deelnemers als nieuwe bezoekers aanspreekt.",
    ],
    approach: [
      "Een aftermovie is meer dan een rij hoogtepunten. Ik heb gezocht naar een rode draad, zodat de video een begin, een midden en een eind heeft.",
    ],
  },
  "his-glory-revealed": {
    role: "Montage",
    tools: ["Premiere Pro"],
    about: ["Een muziekvideo, opgenomen in de studio."],
    assignment: ["Een video die de muziek ondersteunt en de muzikanten laat zien zoals ze zijn."],
    approach: [
      "De montage volgt de opbouw van het nummer. Rustige delen krijgen de ruimte, en in de refreinen gaat het tempo omhoog.",
    ],
  },

  // ── Animaties ────────────────────────────────────────────────────────
  "alutech-logo-animatie": {
    client: "Alutech",
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een logo-animatie voor Aluminized, het merk van Alutech."],
    assignment: ["Een korte animatie die het logo een stoere, technische uitstraling geeft, voor gebruik in video's en presentaties."],
  },
  "telefoon-transfer": {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een korte animatie die uitlegt hoe gegevens van de ene telefoon naar de andere gaan."],
    assignment: ["Een technisch proces in een paar seconden begrijpelijk maken, zonder tekst."],
  },
  "3d-pen": {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een speelse animatie van een pen, als korte loop."],
  },
  vogel: {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een geïllustreerde animatie met een vogel in een kleurrijk bos."],
  },
  "bonbon-promo": {
    client: "BonBon",
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een promotievideo voor BonBon."],
    assignment: ["Een vrolijke animatie die het product en de boodschap in korte tijd neerzet."],
  },
  "logo-animatie-dots": {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een logo-animatie opgebouwd uit stippen."],
  },
  "de-watering-logo": {
    client: "De Watering",
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een logo-animatie waarin de lagen van het logo één voor één samenkomen."],
  },
  "lumc-logo": {
    client: "LUMC",
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een logo-animatie voor het LUMC."],
  },
  "match-cut-1": {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een korte animatie met een match cut: twee beelden die vloeiend in elkaar overgaan."],
  },
  "match-cut-2": {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een tweede match-cut-animatie."],
  },
  "google-balletjes": {
    role: "Animatie",
    tools: ["After Effects"],
    about: ["Een korte loop met stuiterende balletjes in de kleuren van Google."],
  },
};
