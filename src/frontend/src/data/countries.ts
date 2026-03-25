export interface CountryInfo {
  id: string;
  name: string;
  capital: string;
  tags: string[];
  description: string;
  culturalHighlights: string[];
  // SVG map position (approximate geographic)
  mapX: number;
  mapY: number;
  radius: number;
}

export const COUNTRIES: CountryInfo[] = [
  {
    id: "belize",
    name: "Belize",
    capital: "Belmopan",
    tags: ["MAYA HERITAGE", "GARIFUNA CULTURE", "CREOLE TRADITIONS"],
    description:
      "Belize is home to ancient Maya temples and the Garifuna people, whose language, music, and dance were declared UNESCO Intangible Cultural Heritage in 2001.",
    culturalHighlights: [
      "Ancient Maya ruins at Caracol and Xunantunich",
      "Garifuna Settlement Day — November 19th national celebration",
      "Kriol Creole language and storytelling traditions",
    ],
    mapX: 39,
    mapY: 242,
    radius: 14,
  },
  {
    id: "bahamas",
    name: "Bahamas",
    capital: "Nassau",
    tags: ["JUNKANOO FESTIVAL", "LUCAYAN HERITAGE", "BAHAMIAN MUSIC"],
    description:
      "The Bahamas' Junkanoo festival — an explosion of color, music, and costume — traces its roots to the freedom celebrations of enslaved Africans.",
    culturalHighlights: [
      "Junkanoo parade on Boxing Day and New Year's Day",
      "Lucayan Taíno — the original people of the islands",
      "Bahamian rake and scrape folk music",
    ],
    mapX: 300,
    mapY: 82,
    radius: 16,
  },
  {
    id: "cuba",
    name: "Cuba",
    capital: "Havana",
    tags: ["SALSA & SON", "TAÍNO ROOTS", "REVOLUTION HISTORY"],
    description:
      "Cuba pulses with music born from African rhythms and Spanish colonial influence. Home of son, salsa, and rumba, it is one of the most musically influential nations on Earth.",
    culturalHighlights: [
      "Son Cubano — UNESCO Intangible Cultural Heritage",
      "Havana's historic Old Quarter — a World Heritage Site",
      "The Cuban Revolution and Che Guevara's enduring legacy",
    ],
    mapX: 248,
    mapY: 145,
    radius: 28,
  },
  {
    id: "jamaica",
    name: "Jamaica",
    capital: "Kingston",
    tags: ["REGGAE & DANCEHALL", "MAROON HERITAGE", "RASTAFARI"],
    description:
      "Jamaica gave the world reggae and Bob Marley — a cultural force that carries messages of resistance, spirituality, and Caribbean identity across the globe.",
    culturalHighlights: [
      "Reggae music — UNESCO recognized world cultural treasure",
      "Maroon communities — freedom fighters who never surrendered",
      "Rastafari spiritual movement born in the Blue Mountains",
    ],
    mapX: 290,
    mapY: 210,
    radius: 18,
  },
  {
    id: "haiti",
    name: "Haiti",
    capital: "Port-au-Prince",
    tags: ["VODOU TRADITIONS", "FIRST BLACK REPUBLIC", "CREOLE CULTURE"],
    description:
      "Haiti was the first Black republic in the world, born from a revolutionary slave uprising in 1804. Its culture — vibrant, resilient, and deeply spiritual — is unlike anywhere else.",
    culturalHighlights: [
      "Haitian Revolution — first successful slave revolt in history",
      "Haitian Vodou — a complex spiritual system and cultural identity",
      "Haitian art — one of the most vibrant visual traditions in the Americas",
    ],
    mapX: 410,
    mapY: 190,
    radius: 20,
  },
  {
    id: "dominican-republic",
    name: "Dominican Republic",
    capital: "Santo Domingo",
    tags: ["MERENGUE & BACHATA", "TAÍNO HERITAGE", "COLONIAL HISTORY"],
    description:
      "The Dominican Republic vibrates with the rhythms of merengue and bachata, both UNESCO-recognized cultural treasures rooted in African and Taíno heritage.",
    culturalHighlights: [
      "Merengue and bachata — UNESCO Intangible Cultural Heritage",
      "Santo Domingo — the oldest continuously inhabited European city in the Americas",
      "Taíno petroglyphs and indigenous heritage",
    ],
    mapX: 460,
    mapY: 190,
    radius: 22,
  },
  {
    id: "puerto-rico",
    name: "Puerto Rico",
    capital: "San Juan",
    tags: ["BOMBA & PLENA", "TAÍNO CULTURE", "DIASPORA IDENTITY"],
    description:
      "Puerto Rico's culture is a powerful blend of Taíno, African, and Spanish traditions, expressed through music, food, and a proud identity that transcends borders.",
    culturalHighlights: [
      "Bomba and plena — Afro-Puerto Rican musical traditions",
      "Old San Juan — a UNESCO-listed colonial fortress city",
      "Boricua diaspora — cultural identity spanning the globe",
    ],
    mapX: 560,
    mapY: 210,
    radius: 16,
  },
  {
    id: "antigua-barbuda",
    name: "Antigua & Barbuda",
    capital: "St. John's",
    tags: ["365 BEACHES", "ENGLISH HARBOUR", "ANTIGUA CARNIVAL"],
    description:
      "Antigua's English Harbour was once a strategic British naval base. Today the island celebrates its history through sailing regattas and one of the Caribbean's most colorful carnivals.",
    culturalHighlights: [
      "English Harbour and Nelson's Dockyard — historic naval heritage",
      "Antigua Carnival — the Caribbean's biggest street party",
      "Wadadli — the indigenous Arawak name meaning 'Our Own'",
    ],
    mapX: 700,
    mapY: 248,
    radius: 13,
  },
  {
    id: "guadeloupe",
    name: "Guadeloupe",
    capital: "Basse-Terre",
    tags: ["GWOKÁ MUSIC", "CREOLE TRADITIONS", "FRENCH ANTILLES"],
    description:
      "Guadeloupe's Gwoká music, a UNESCO Intangible Heritage, is the heartbeat of a culture that has resisted erasure and celebrates African memory through rhythm.",
    culturalHighlights: [
      "Gwoká drumming — UNESCO Intangible Cultural Heritage",
      "Creole language and cuisine blending African and French influences",
      "Mémorial ACTe — museum of slavery and memory",
    ],
    mapX: 726,
    mapY: 268,
    radius: 13,
  },
  {
    id: "dominica",
    name: "Dominica",
    capital: "Roseau",
    tags: ["KALINAGO TERRITORY", "NATURE ISLAND", "CREOLE MUSIC"],
    description:
      "Dominica is home to the last surviving pre-Columbian people in the Eastern Caribbean — the Kalinago — guardians of indigenous knowledge and the original people of the region.",
    culturalHighlights: [
      "Kalinago Territory — last indigenous Caribbean people",
      "World Creole Music Festival — a global roots celebration",
      "Morne Trois Pitons — UNESCO Natural World Heritage Site",
    ],
    mapX: 736,
    mapY: 288,
    radius: 12,
  },
  {
    id: "martinique",
    name: "Martinique",
    capital: "Fort-de-France",
    tags: ["CRÉOLITÉ MOVEMENT", "AIMÉ CÉSAIRE", "FRENCH CARIBBEAN"],
    description:
      "Martinique is the birthplace of the Négritude literary movement, founded by Aimé Césaire — one of the most important intellectual voices in the African diaspora.",
    culturalHighlights: [
      "Aimé Césaire — poet, philosopher, father of Négritude",
      "Créolité literary movement — affirming Creole identity",
      "Saint-Pierre — the Caribbean city destroyed by Mont Pelée in 1902",
    ],
    mapX: 742,
    mapY: 306,
    radius: 13,
  },
  {
    id: "st-lucia",
    name: "St. Lucia",
    capital: "Castries",
    tags: ["CREOLE HERITAGE", "NOBEL LAUREATES", "JOUNEN KWÉYÒL"],
    description:
      "St. Lucia has produced two Nobel Prize winners — more per capita than any nation on Earth — reflecting a culture that prizes intellect, creativity, and Creole identity.",
    culturalHighlights: [
      "Derek Walcott & Sir Arthur Lewis — two Nobel Prize laureates",
      "Jounen Kwéyòl (Creole Day) — national cultural celebration",
      "The Piton Mountains — a UNESCO World Heritage twin-peak landmark",
    ],
    mapX: 748,
    mapY: 322,
    radius: 12,
  },
  {
    id: "st-vincent",
    name: "St. Vincent",
    capital: "Kingstown",
    tags: ["GARIFUNA ORIGINS", "VINCY MAS", "BLACK CARIB HISTORY"],
    description:
      "St. Vincent is the birthplace of the Garifuna people, who blended Arawak, Carib, and African heritage into a culture that now spans the entire Caribbean coast of Central America.",
    culturalHighlights: [
      "Garifuna origins — the 'Black Carib' resistance fighters",
      "Vincy Mas Carnival — two days of pure soca energy",
      "La Soufrière volcano — active and defining the island's identity",
    ],
    mapX: 738,
    mapY: 336,
    radius: 11,
  },
  {
    id: "barbados",
    name: "Barbados",
    capital: "Bridgetown",
    tags: ["BAJAN CULTURE", "CROP OVER FESTIVAL", "CARIBBEAN CRICKET"],
    description:
      "Barbados blends British colonial history with deep African roots to create a unique Bajan culture celebrated each year in the vibrant Crop Over harvest festival.",
    culturalHighlights: [
      "Crop Over Festival — Barbados' iconic harvest celebration",
      "Bridgetown — UNESCO World Heritage colonial city",
      "Rihanna — Barbados' most famous cultural ambassador",
    ],
    mapX: 790,
    mapY: 338,
    radius: 12,
  },
  {
    id: "grenada",
    name: "Grenada",
    capital: "St. George's",
    tags: ["SPICE ISLAND", "JABLESSE FOLKLORE", "CARIBBEAN CUISINE"],
    description:
      "Known as the Spice Island, Grenada is rich in nutmeg, folklore, and culinary tradition. Its Jablesse spirits and storytelling traditions are deeply woven into island life.",
    culturalHighlights: [
      "Nutmeg capital of the world — spice trade heritage",
      "Jablesse and La Diablesse — rich oral folklore traditions",
      "Pure Grenada Chocolate Festival — artisan cacao culture",
    ],
    mapX: 744,
    mapY: 355,
    radius: 11,
  },
  {
    id: "trinidad-tobago",
    name: "Trinidad & Tobago",
    capital: "Port of Spain",
    tags: ["CALYPSO & SOCA", "CARNIVAL", "STEEL PAN"],
    description:
      "Trinidad & Tobago invented the steel pan — the only acoustic instrument created in the 20th century — and hosts one of the world's greatest carnivals.",
    culturalHighlights: [
      "Steel pan — only acoustic instrument invented in the 20th century",
      "Trinidad Carnival — mother of all Caribbean carnivals",
      "Calypso and soca — musical traditions that speak truth to power",
    ],
    mapX: 748,
    mapY: 388,
    radius: 16,
  },
  {
    id: "guyana",
    name: "Guyana",
    capital: "Georgetown",
    tags: ["AMERINDIAN HERITAGE", "CARNIVAL CULTURE", "DIVERSE TRADITIONS"],
    description:
      "Guyana is the only English-speaking country in South America, home to Amerindian nations, African, Indian, and European traditions creating one of the most diverse cultures in the region.",
    culturalHighlights: [
      "Nine Amerindian indigenous nations — guardians of ancient knowledge",
      "Kaieteur Falls — one of the world's most powerful waterfalls",
      "Mashramani (Mash) Carnival — celebrating republic independence",
    ],
    mapX: 790,
    mapY: 480,
    radius: 16,
  },
];
