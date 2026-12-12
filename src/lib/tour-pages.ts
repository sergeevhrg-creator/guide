import type { ImageId } from "@/lib/image-credits";

export type TourPageLang = "en" | "be" | "uk" | "ru" | "de" | "fr";
type PrimaryTourPageLang = Extract<TourPageLang, "en" | "ru" | "de" | "fr">;

export type TourPageId =
  | "sunrise"
  | "balcoes"
  | "family-west"
  | "east-north"
  | "funchal"
  | "rum-surf"
  | "screen-free"
  | "wine"
  | "food"
  | "curral"
  | "fanal"
  | "camara"
  | "blandys"
  | "cruise-one"
  | "cruise-two"
  | "photo-tour"
  | "levada-25-fontes"
  | "pico-ruivo"
  | "caldeirao-verde"
  | "whole-island"
  | "christmas-lights"
  | "porto-santo";

export type TourPageConfig = {
  tourId: TourPageId;
  slug: string;
  imageId: ImageId;
  kind?: "standard" | "cruise" | "photo" | "island";
  h1: Record<PrimaryTourPageLang, string>;
  /** Search title without the brand suffix; the route adds " | Madeira Mosaic" when it fits. */
  seoTitle: Record<PrimaryTourPageLang, string>;
  keywords: Record<PrimaryTourPageLang, string>;
  durationLabel?: Record<TourPageLang, string>;
};

export const tourPages = [
  {
    tourId: "sunrise",
    slug: "pico-do-areeiro-sunrise",
    imageId: "own-pico-arieiro",
    h1: {
      en: "Pico do Areeiro Sunrise Private Tour",
      de: "Private Sonnenaufgangstour am Pico do Areeiro",
      fr: "Excursion privée au lever du soleil au Pico do Areeiro",
      ru: "Рассвет на Пику-ду-Арейру — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Pico do Areeiro Sunrise Private Tour",
      de: "Private Sonnenaufgangstour am Pico do Areeiro",
      fr: "Excursion privée au lever du soleil au Pico do Areeiro",
      ru: "Рассвет на Пику-ду-Арейру — экскурсия на русском",
    },
    keywords: {
      en: "Pico do Areeiro sunrise tour, private Madeira tour, Madeira mountain tour",
      de: "Pico do Areeiro Sonnenaufgang Tour, private Tour Madeira, Bergtour Madeira",
      fr: "excursion lever du soleil Pico do Areeiro, excursion privée Madère, excursion montagne Madère",
      ru: "рассвет на Пику-ду-Арейру, индивидуальная экскурсия Мадейра, экскурсия в горы Мадейры",
    },
  },
  {
    tourId: "balcoes",
    slug: "ribeiro-frio-balcoes",
    imageId: "balcoes",
    h1: {
      en: "Ribeiro Frio and Balcões Private Tour",
      de: "Private Tour nach Ribeiro Frio und Balcões",
      fr: "Excursion privée à Ribeiro Frio et Balcões",
      ru: "Ribeiro Frio и Balcões — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Ribeiro Frio & Balcões Levada Private Tour",
      de: "Private Levada-Tour Ribeiro Frio & Balcões",
      fr: "Excursion privée levada Ribeiro Frio & Balcões",
      ru: "Рибейру-Фриу и Балкоэш — экскурсия на русском",
    },
    keywords: {
      en: "Ribeiro Frio tour, Balcoes viewpoint tour, Madeira Laurissilva walk",
      de: "Ribeiro Frio Tour, Aussichtspunkt Balcões, Laurissilva Wanderung Madeira",
      fr: "excursion Ribeiro Frio, belvédère de Balcões, randonnée Laurissilva Madère",
      ru: "Ribeiro Frio экскурсия, Balcões Мадейра, лавровый лес Мадейры экскурсия",
    },
  },
  {
    tourId: "family-west",
    slug: "porto-moniz-seixal",
    imageId: "porto-moniz",
    h1: {
      en: "Porto Moniz and Seixal Private Tour",
      de: "Private Tour nach Porto Moniz und Seixal",
      fr: "Excursion privée à Porto Moniz et Seixal",
      ru: "Порту-Мониш и Сейшал — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Porto Moniz Natural Pools & Seixal Private Tour",
      de: "Private Tour: Naturpools Porto Moniz & Seixal",
      fr: "Excursion privée : piscines naturelles de Porto Moniz & Seixal",
      ru: "Порту-Мониш и Сейшал — экскурсия на русском",
    },
    keywords: {
      en: "Porto Moniz Seixal tour, private west Madeira tour, Madeira volcanic pools tour",
      de: "Porto Moniz Seixal Tour, private Tour West-Madeira, Lavapools Madeira Tour",
      fr: "excursion Porto Moniz Seixal, excursion privée ouest de Madère, piscines volcaniques Madère",
      ru: "экскурсия Порту-Мониш и Сейшал, запад Мадейры экскурсия, лавовые бассейны Мадейры",
    },
  },
  {
    tourId: "east-north",
    slug: "east-madeira-sao-lourenco-faial",
    imageId: "own-sao-lourenco-cliffs",
    h1: {
      en: "East Madeira: São Lourenço, Machico and Faial",
      de: "Ost-Madeira: São Lourenço, Machico und Faial",
      fr: "L’est de Madère : São Lourenço, Machico et Faial",
      ru: "Восток Мадейры: São Lourenço, Машику и Фаял",
    },
    seoTitle: {
      en: "East Madeira & São Lourenço Private Tour",
      de: "Private Tour Ost-Madeira & São Lourenço",
      fr: "Excursion privée : est de Madère & São Lourenço",
      ru: "Восток Мадейры и São Lourenço — экскурсия на русском",
    },
    keywords: {
      en: "east Madeira private tour, Sao Lourenco tour, Machico Porto da Cruz tour",
      de: "Ost-Madeira private Tour, São Lourenço Tour, Machico Porto da Cruz Tour",
      fr: "excursion privée est de Madère, excursion São Lourenço, excursion Machico Porto da Cruz",
      ru: "восток Мадейры экскурсия, São Lourenço экскурсия, Машику Порту-да-Круш",
    },
  },
  {
    tourId: "funchal",
    slug: "funchal-private-tour",
    imageId: "santa-catarina-exterior",
    h1: {
      en: "Private Funchal Old Town and Viewpoints Tour",
      de: "Private Tour durch die Altstadt von Funchal und zu Aussichtspunkten",
      fr: "Visite privée de la vieille ville de Funchal et de ses belvédères",
      ru: "Фуншал — индивидуальная экскурсия по старому городу",
    },
    seoTitle: {
      en: "Private Funchal Tour: Old Town & Viewpoints",
      de: "Private Funchal-Tour: Altstadt & Aussichtspunkte",
      fr: "Visite privée de Funchal : vieille ville & belvédères",
      ru: "Экскурсия по Фуншалу на русском — старый город",
    },
    keywords: {
      en: "private Funchal tour, Funchal old town tour, Funchal viewpoints tour",
      de: "private Funchal Tour, Altstadt Funchal Führung, Aussichtspunkte Funchal",
      fr: "visite privée Funchal, visite vieille ville Funchal, belvédères Funchal",
      ru: "экскурсия по Фуншалу, индивидуальная экскурсия Фуншал, старый город Фуншала",
    },
  },
  {
    tourId: "rum-surf",
    slug: "porto-da-cruz-engenhos-do-norte",
    imageId: "own-rum",
    h1: {
      en: "Porto da Cruz and Engenhos do Norte Private Tour",
      de: "Private Tour nach Porto da Cruz und zu Engenhos do Norte",
      fr: "Excursion privée à Porto da Cruz et Engenhos do Norte",
      ru: "Porto da Cruz и Engenhos do Norte — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Porto da Cruz & Rum Distillery Private Tour",
      de: "Private Tour: Porto da Cruz & Rumbrennerei",
      fr: "Excursion privée : Porto da Cruz & distillerie de rhum",
      ru: "Порту-да-Круш и ромовая фабрика — экскурсия на русском",
    },
    keywords: {
      en: "Porto da Cruz tour, Engenhos do Norte tour, Madeira rum tour",
      de: "Porto da Cruz Tour, Engenhos do Norte Tour, Madeira Rum Tour",
      fr: "excursion Porto da Cruz, visite Engenhos do Norte, route du rhum Madère",
      ru: "Porto da Cruz экскурсия, Engenhos do Norte, ром Мадейры экскурсия",
    },
  },
  {
    tourId: "screen-free",
    slug: "levada-dos-tornos-north-coast",
    imageId: "own-tornos",
    h1: {
      en: "Levada dos Tornos and North Coast Private Tour",
      de: "Private Tour Levada dos Tornos und Nordküste",
      fr: "Excursion privée Levada dos Tornos et côte nord",
      ru: "Levada dos Tornos и северное побережье Мадейры",
    },
    seoTitle: {
      en: "Levada dos Tornos Private Walking Tour",
      de: "Private Wandertour an der Levada dos Tornos",
      fr: "Randonnée privée sur la Levada dos Tornos",
      ru: "Левада дуж Торнуш — экскурсия на русском с гидом",
    },
    keywords: {
      en: "Levada dos Tornos tour, Madeira levada walk, north coast Madeira tour",
      de: "Levada dos Tornos Tour, Levada-Wanderung Madeira, Nordküste Madeira Tour",
      fr: "excursion Levada dos Tornos, randonnée levada Madère, excursion côte nord Madère",
      ru: "Levada dos Tornos экскурсия, прогулка по леваде Мадейра, север Мадейры",
    },
  },
  {
    tourId: "wine",
    slug: "quinta-do-barbusano-wine-tour",
    imageId: "vineyard",
    h1: {
      en: "São Vicente, Barbusano and Seixal Wine Tour",
      de: "Weintour São Vicente, Barbusano und Seixal",
      fr: "Route des vins São Vicente, Barbusano et Seixal",
      ru: "São Vicente, Barbusano и Сейшал — винный маршрут",
    },
    seoTitle: {
      en: "Madeira Private Wine Tour: São Vicente & Barbusano",
      de: "Private Weintour auf Madeira: São Vicente & Barbusano",
      fr: "Route des vins privée à Madère : São Vicente & Barbusano",
      ru: "Винный тур по Мадейре на русском: Сан-Висенте",
    },
    keywords: {
      en: "Madeira wine tour, Sao Vicente vineyard tour, Barbusano wine tour",
      de: "Madeira Weintour, Weinberg São Vicente Tour, Barbusano Weintour",
      fr: "route des vins Madère, visite vignoble São Vicente, dégustation Barbusano",
      ru: "винный тур Мадейра, виноградники São Vicente, Barbusano экскурсия",
    },
  },
  {
    tourId: "food",
    slug: "funchal-food-market-tour",
    imageId: "food",
    h1: {
      en: "Funchal Market and Old Town Food Tour",
      de: "Kulinarische Tour über den Markt und durch die Altstadt von Funchal",
      fr: "Visite gourmande du marché et de la vieille ville de Funchal",
      ru: "Рынок Фуншала и старый город — гастрономическая экскурсия",
    },
    seoTitle: {
      en: "Funchal Food & Market Private Tour",
      de: "Private Food- & Markttour in Funchal",
      fr: "Visite gourmande privée : marché de Funchal",
      ru: "Гастрономическая экскурсия по Фуншалу на русском",
    },
    keywords: {
      en: "Funchal food tour, Mercado dos Lavradores tour, Madeira gastronomy tour",
      de: "Funchal Food Tour, Mercado dos Lavradores Tour, Madeira Gastronomie Tour",
      fr: "visite gourmande Funchal, visite Mercado dos Lavradores, gastronomie Madère",
      ru: "гастрономическая экскурсия Фуншал, Mercado dos Lavradores, еда на Мадейре",
    },
  },
  {
    tourId: "curral",
    slug: "eira-do-serrado-curral-das-freiras",
    imageId: "own-curral",
    h1: {
      en: "Eira do Serrado and Curral das Freiras Private Tour",
      de: "Private Tour nach Eira do Serrado und Curral das Freiras",
      fr: "Excursion privée à Eira do Serrado et Curral das Freiras",
      ru: "Eira do Serrado и Curral das Freiras — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Nuns Valley (Curral das Freiras) Private Tour",
      de: "Private Tour ins Nonnental (Curral das Freiras)",
      fr: "Excursion privée dans la Vallée des Nonnes (Curral das Freiras)",
      ru: "Долина монахинь — экскурсия на русском",
    },
    keywords: {
      en: "Curral das Freiras tour, Eira do Serrado tour, Nuns Valley Madeira tour",
      de: "Curral das Freiras Tour, Eira do Serrado Tour, Nonnental Madeira Tour",
      fr: "excursion Curral das Freiras, belvédère Eira do Serrado, Vallée des Nonnes Madère",
      ru: "Долина монахинь экскурсия, Curral das Freiras, Eira do Serrado",
    },
  },
  {
    tourId: "fanal",
    slug: "fanal-northwest",
    imageId: "own-fanal",
    h1: {
      en: "Fanal Forest and Northwest Madeira Private Tour",
      de: "Private Tour in den Wald von Fanal und in den Nordwesten Madeiras",
      fr: "Excursion privée dans la forêt de Fanal et le nord-ouest de Madère",
      ru: "Фанал и северо-запад Мадейры — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Fanal Forest & Northwest Madeira Private Tour",
      de: "Private Tour: Wald von Fanal & Nordwest-Madeira",
      fr: "Excursion privée : forêt de Fanal & nord-ouest de Madère",
      ru: "Лес Фанал и северо-запад Мадейры — экскурсия на русском",
    },
    keywords: {
      en: "Fanal forest tour, northwest Madeira private tour, Madeira laurel forest tour",
      de: "Fanal Wald Tour, Nordwest-Madeira private Tour, Lorbeerwald Madeira Tour",
      fr: "excursion forêt de Fanal, excursion privée nord-ouest Madère, forêt de lauriers Madère",
      ru: "экскурсия в Фанал, северо-запад Мадейры экскурсия, лавровый лес Мадейры",
    },
  },
  {
    tourId: "camara",
    slug: "camara-de-lobos-cabo-girao",
    imageId: "camara-de-lobos",
    h1: {
      en: "Câmara de Lobos and Cabo Girão Private Tour",
      de: "Private Tour nach Câmara de Lobos und Cabo Girão",
      fr: "Excursion privée à Câmara de Lobos et Cabo Girão",
      ru: "Câmara de Lobos и Cabo Girão — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Câmara de Lobos & Cabo Girão Private Tour",
      de: "Private Tour: Câmara de Lobos & Cabo Girão",
      fr: "Excursion privée : Câmara de Lobos & Cabo Girão",
      ru: "Камара-ди-Лобуш и Кабу-Жиран — экскурсия на русском",
    },
    keywords: {
      en: "Camara de Lobos tour, Cabo Girao tour, private Madeira shore tour",
      de: "Câmara de Lobos Tour, Cabo Girão Tour, private Landausflug Madeira",
      fr: "excursion Câmara de Lobos, excursion Cabo Girão, excursion d’escale privée Madère",
      ru: "Câmara de Lobos экскурсия, Cabo Girão, индивидуальная экскурсия Мадейра",
    },
  },
  {
    tourId: "blandys",
    slug: "blandys-funchal-wine-tour",
    imageId: "blandys-wine-lodge",
    h1: {
      en: "Historic Funchal and Madeira Wine Private Tour",
      de: "Private Tour durch das historische Funchal und zum Madeirawein",
      fr: "Excursion privée : Funchal historique et vin de Madère",
      ru: "Исторический Фуншал и вино Мадейры — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Funchal & Blandy’s Madeira Wine Private Tour",
      de: "Private Tour: Funchal & Blandy’s Madeirawein",
      fr: "Excursion privée : Funchal & le vin de Madère chez Blandy’s",
      ru: "Фуншал и вино мадера в Blandy’s — экскурсия на русском",
    },
    keywords: {
      en: "Funchal wine tour, Madeira wine lodge tour, historic Funchal private tour",
      de: "Funchal Weintour, Madeirawein Kellerei Tour, historisches Funchal private Tour",
      fr: "route des vins Funchal, visite chai vin de Madère, visite privée Funchal historique",
      ru: "винная экскурсия Фуншал, вино Мадейры, исторический Фуншал",
    },
  },
  {
    tourId: "cruise-one",
    slug: "funchal-cruise-shore-excursion",
    imageId: "cabo-girao",
    kind: "cruise",
    h1: {
      en: "Private Madeira Shore Excursion from Funchal Port",
      de: "Privater Landausflug auf Madeira ab dem Hafen Funchal",
      fr: "Excursion d’escale privée à Madère depuis le port de Funchal",
      ru: "Индивидуальная экскурсия по Мадейре из порта Фуншал",
    },
    seoTitle: {
      en: "Madeira Shore Excursion from Funchal Cruise Port",
      de: "Landausflug Madeira ab dem Kreuzfahrthafen Funchal",
      fr: "Excursion d’escale à Madère depuis le port de croisière de Funchal",
      ru: "Экскурсия из порта Фуншал для круизных туристов",
    },
    keywords: {
      en: "Madeira shore excursion, Funchal cruise port tour, private Madeira cruise tour",
      de: "Landausflug Madeira, Kreuzfahrthafen Funchal Tour, private Kreuzfahrt-Tour Madeira",
      fr: "excursion d’escale Madère, excursion port de croisière Funchal, excursion privée croisière Madère",
      ru: "экскурсия из порта Фуншал, круизная экскурсия Мадейра, экскурсия для пассажиров лайнера",
    },
    durationLabel: {
      en: "5–8 hours",
      de: "5–8 Stunden",
      fr: "5 à 8 heures",
      be: "5–8 гадзін",
      uk: "5–8 годин",
      ru: "5–8 часов",
    },
  },
  {
    tourId: "cruise-two",
    slug: "madeira-two-day-cruise-tour",
    imageId: "own-sao-lourenco-peninsula",
    kind: "cruise",
    h1: {
      en: "Two-Day Private Madeira Shore Excursion",
      de: "Zweitägiger privater Landausflug auf Madeira",
      fr: "Excursion d’escale privée de deux jours à Madère",
      ru: "Мадейра за два дня — индивидуальная круизная экскурсия",
    },
    seoTitle: {
      en: "Two-Day Madeira Shore Excursion for Cruise Guests",
      de: "Zweitägiger Landausflug auf Madeira für Kreuzfahrtgäste",
      fr: "Excursion de deux jours à Madère pour croisiéristes",
      ru: "Мадейра за 2 дня для круизных туристов — на русском",
    },
    keywords: {
      en: "two day Madeira shore excursion, Madeira cruise tour, private Madeira cruise excursion",
      de: "zweitägiger Landausflug Madeira, Madeira Kreuzfahrt Tour, private Kreuzfahrt-Tour Madeira",
      fr: "excursion d’escale deux jours Madère, excursion croisière Madère, excursion privée croisière Madère",
      ru: "Мадейра за два дня, круизная экскурсия Мадейра, экскурсия из порта Фуншал",
    },
    durationLabel: {
      en: "2 days × 7 hours",
      de: "2 Tage × 7 Stunden",
      fr: "2 jours × 7 heures",
      be: "2 дні па 7 гадзін",
      uk: "2 дні по 7 годин",
      ru: "2 дня по 7 часов",
    },
  },
  {
    tourId: "photo-tour",
    slug: "madeira-photo-session-tour",
    imageId: "own-valley-light",
    kind: "photo",
    h1: {
      en: "Madeira Photo Tour through Scenic Island Locations",
      de: "Fototour auf Madeira zu malerischen Orten der Insel",
      fr: "Sortie photo à Madère dans les plus beaux décors de l’île",
      ru: "Фотосессия на Мадейре — маршрут по живописным местам",
    },
    seoTitle: {
      en: "Madeira Photo Tour: Scenic Locations",
      de: "Fototour Madeira: malerische Orte",
      fr: "Sortie photo à Madère : les plus beaux décors",
      ru: "Фотосессия на Мадейре — маршрут с русским гидом",
    },
    keywords: {
      en: "Madeira photo tour, Madeira photoshoot locations, private Madeira scenic tour",
      de: "Fototour Madeira, Fotoshooting Orte Madeira, private Panoramatour Madeira",
      fr: "sortie photo Madère, lieux de séance photo Madère, excursion panoramique privée Madère",
      ru: "фотосессия на Мадейре, красивые места Мадейры, фототур Мадейра",
    },
  },
  {
    tourId: "levada-25-fontes",
    slug: "levada-25-fontes-risco",
    imageId: "own-risco",
    h1: {
      en: "Levada das 25 Fontes Private Guided Walk",
      de: "Private geführte Wanderung an der Levada der 25 Fontes",
      fr: "Randonnée privée guidée sur la levada des 25 Fontes",
      ru: "Левада 25 источников — прогулка с гидом",
    },
    seoTitle: {
      en: "Levada das 25 Fontes & Risco Private Walk",
      de: "Private Wanderung: Levada der 25 Fontes & Risco",
      fr: "Randonnée privée : levada des 25 Fontes & Risco",
      ru: "Левада 25 источников — экскурсия на русском",
    },
    keywords: {
      en: "25 Fontes levada walk, Rabacal levada tour, Risco waterfall Madeira",
      de: "25 Fontes Levada Wanderung, Rabaçal Levada Tour, Risco Wasserfall Madeira",
      fr: "randonnée levada 25 Fontes, levada Rabaçal, cascade du Risco Madère",
      ru: "левада 25 источников, Рабасал экскурсия, водопад Риску Мадейра",
    },
  },
  {
    tourId: "pico-ruivo",
    slug: "pico-areeiro-pico-ruivo-hike",
    imageId: "own-pico-ruivo",
    h1: {
      en: "Pico do Areeiro to Pico Ruivo Guided Hike",
      de: "Geführte Wanderung vom Pico do Areeiro zum Pico Ruivo",
      fr: "Randonnée guidée du Pico do Areeiro au Pico Ruivo",
      ru: "Поход с Пику-ду-Арейру на Пику-Руйву с гидом",
    },
    seoTitle: {
      en: "Pico do Areeiro to Pico Ruivo Hike (PR1) with a Guide",
      de: "Wanderung Pico do Areeiro – Pico Ruivo (PR1) mit Guide",
      fr: "Randonnée Pico do Areeiro – Pico Ruivo (PR1) avec un guide",
      ru: "Пику-ду-Арейру — Пику-Руйву: поход с русским гидом",
    },
    keywords: {
      en: "Pico do Areeiro to Pico Ruivo hike, PR1 Madeira guide, Madeira mountain hike",
      de: "Wanderung Pico do Areeiro Pico Ruivo, PR1 Madeira Guide, Bergwanderung Madeira",
      fr: "randonnée Pico do Areeiro Pico Ruivo, guide PR1 Madère, randonnée en montagne Madère",
      ru: "поход Пику-ду-Арейру Пику-Руйву, тропа PR1 Мадейра, восхождение на Пику-Руйву",
    },
  },
  {
    tourId: "caldeirao-verde",
    slug: "levada-caldeirao-verde",
    imageId: "own-queimadas",
    h1: {
      en: "Levada do Caldeirão Verde Private Guided Walk",
      de: "Private geführte Wanderung an der Levada do Caldeirão Verde",
      fr: "Randonnée privée guidée sur la Levada do Caldeirão Verde",
      ru: "Левада Калдейран-Верде — прогулка с гидом",
    },
    seoTitle: {
      en: "Caldeirão Verde Levada Walk (PR9) with a Guide",
      de: "Levada-Wanderung Caldeirão Verde (PR9) mit Guide",
      fr: "Randonnée levada du Caldeirão Verde (PR9) avec un guide",
      ru: "Левада Калдейран-Верде — экскурсия на русском",
    },
    keywords: {
      en: "Caldeirao Verde levada walk, PR9 Madeira, Queimadas Santana levada",
      de: "Caldeirão Verde Levada Wanderung, PR9 Madeira, Queimadas Santana Levada",
      fr: "randonnée levada Caldeirão Verde, PR9 Madère, levada Queimadas Santana",
      ru: "левада Калдейран-Верде, тропа PR9 Мадейра, Кеймадаш Сантана",
    },
  },
  {
    tourId: "whole-island",
    slug: "whole-madeira-in-one-day",
    imageId: "own-central-mountains",
    h1: {
      en: "The Whole of Madeira in One Day — Private Island Tour",
      de: "Ganz Madeira an einem Tag — private Inseltour",
      fr: "Tout Madère en une journée — tour de l’île privé",
      ru: "Вся Мадейра за один день — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Whole Madeira Island Tour in One Day",
      de: "Inseltour: ganz Madeira an einem Tag",
      fr: "Tour de l’île de Madère en une journée",
      ru: "Вся Мадейра за один день — экскурсия на русском",
    },
    keywords: {
      en: "Madeira island tour one day, whole Madeira tour, Madeira full day private tour",
      de: "Madeira Inseltour an einem Tag, ganz Madeira Tour, private Tagestour Madeira",
      fr: "tour de Madère en une journée, tour complet de Madère, excursion privée journée Madère",
      ru: "вся Мадейра за один день, экскурсия вокруг Мадейры, обзорная экскурсия Мадейра",
    },
  },
  {
    tourId: "christmas-lights",
    slug: "christmas-lights-tour-madeira",
    imageId: "own-christmas",
    h1: {
      en: "Madeira Christmas Lights Tour — Machico to Ribeira Brava",
      de: "Weihnachtslichter-Tour auf Madeira — von Machico bis Ribeira Brava",
      fr: "Tour des illuminations de Noël à Madère — de Machico à Ribeira Brava",
      ru: "Рождественские огни Мадейры — экскурсия от Машику до Рибейра-Брава",
    },
    seoTitle: {
      en: "Madeira Christmas Lights Tour: 5 Towns in One Evening",
      de: "Weihnachtslichter Madeira: 5 Orte an einem Abend",
      fr: "Illuminations de Noël à Madère : 5 villes en une soirée",
      ru: "Рождество на Мадейре — экскурсия по огням 5 городов",
    },
    keywords: {
      en: "Madeira Christmas lights tour, Funchal Christmas lights, Christmas in Madeira private tour",
      de: "Weihnachtslichter Madeira Tour, Weihnachtsbeleuchtung Funchal, Weihnachten auf Madeira Ausflug",
      fr: "illuminations de Noël Madère excursion, lumières de Noël Funchal, Noël à Madère visite privée",
      ru: "рождество на Мадейре экскурсия, рождественская подсветка Фуншал, новогодние огни Мадейры",
    },
  },
  {
    tourId: "porto-santo",
    kind: "island",
    slug: "porto-santo-day-trip",
    imageId: "porto-santo-beach",
    h1: {
      en: "Porto Santo Day Trip from Madeira — Private Tour with Your Own Car",
      de: "Tagesausflug nach Porto Santo ab Madeira — private Tour mit eigenem Auto",
      fr: "Excursion d’une journée à Porto Santo depuis Madère — visite privée en voiture",
      ru: "Порту-Санту за один день — индивидуальная экскурсия с Мадейры",
    },
    seoTitle: {
      en: "Porto Santo Day Trip from Funchal: Private Tour",
      de: "Porto Santo Tagesausflug ab Funchal: private Tour",
      fr: "Porto Santo en une journée depuis Funchal : visite privée",
      ru: "Экскурсия на Порту-Санту с Мадейры на один день",
    },
    keywords: {
      en: "Porto Santo day trip, Porto Santo tour from Madeira, Porto Santo ferry trip, Porto Santo private tour",
      de: "Porto Santo Tagesausflug, Porto Santo Ausflug ab Madeira, Fähre Porto Santo Tour",
      fr: "Porto Santo excursion journée, Porto Santo depuis Madère, ferry Porto Santo visite",
      ru: "экскурсия на Порту-Санту, Порту-Санту за один день, паром на Порту-Санту, остров Порту-Санту экскурсия",
    },
  },
] as const satisfies readonly TourPageConfig[];

export type TourPageSlug = (typeof tourPages)[number]["slug"];

export function getTourPageBySlug(slug: string) {
  return tourPages.find((page) => page.slug === slug);
}

export function getTourPageSlug(tourId: string) {
  return tourPages.find((page) => page.tourId === tourId)?.slug;
}
