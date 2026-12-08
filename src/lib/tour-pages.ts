import type { ImageId } from "@/lib/image-credits";

export type TourPageLang = "en" | "be" | "uk" | "ru" | "de" | "fr";
type PrimaryTourPageLang = Extract<TourPageLang, "en" | "ru">;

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
  | "whole-island";

export type TourPageConfig = {
  tourId: TourPageId;
  slug: string;
  imageId: ImageId;
  kind?: "standard" | "cruise" | "photo";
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
    imageId: "pico-arieiro",
    h1: {
      en: "Pico do Areeiro Sunrise Private Tour",
      ru: "Рассвет на Пику-ду-Арейру — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Pico do Areeiro Sunrise Private Tour",
      ru: "Рассвет на Пику-ду-Арейру — экскурсия на русском",
    },
    keywords: {
      en: "Pico do Areeiro sunrise tour, private Madeira tour, Madeira mountain tour",
      ru: "рассвет на Пику-ду-Арейру, индивидуальная экскурсия Мадейра, экскурсия в горы Мадейры",
    },
  },
  {
    tourId: "balcoes",
    slug: "ribeiro-frio-balcoes",
    imageId: "balcoes",
    h1: {
      en: "Ribeiro Frio and Balcões Private Tour",
      ru: "Ribeiro Frio и Balcões — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Ribeiro Frio & Balcões Levada Private Tour",
      ru: "Рибейру-Фриу и Балкоэш — экскурсия на русском",
    },
    keywords: {
      en: "Ribeiro Frio tour, Balcoes viewpoint tour, Madeira Laurissilva walk",
      ru: "Ribeiro Frio экскурсия, Balcões Мадейра, лавровый лес Мадейры экскурсия",
    },
  },
  {
    tourId: "family-west",
    slug: "porto-moniz-seixal",
    imageId: "porto-moniz",
    h1: {
      en: "Porto Moniz and Seixal Private Tour",
      ru: "Порту-Мониш и Сейшал — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Porto Moniz Natural Pools & Seixal Private Tour",
      ru: "Порту-Мониш и Сейшал — экскурсия на русском",
    },
    keywords: {
      en: "Porto Moniz Seixal tour, private west Madeira tour, Madeira volcanic pools tour",
      ru: "экскурсия Порту-Мониш и Сейшал, запад Мадейры экскурсия, лавовые бассейны Мадейры",
    },
  },
  {
    tourId: "east-north",
    slug: "east-madeira-sao-lourenco-faial",
    imageId: "sao-lourenco",
    h1: {
      en: "East Madeira: São Lourenço, Machico and Faial",
      ru: "Восток Мадейры: São Lourenço, Машику и Фаял",
    },
    seoTitle: {
      en: "East Madeira & São Lourenço Private Tour",
      ru: "Восток Мадейры и São Lourenço — экскурсия на русском",
    },
    keywords: {
      en: "east Madeira private tour, Sao Lourenco tour, Machico Porto da Cruz tour",
      ru: "восток Мадейры экскурсия, São Lourenço экскурсия, Машику Порту-да-Круш",
    },
  },
  {
    tourId: "funchal",
    slug: "funchal-private-tour",
    imageId: "santa-catarina-exterior",
    h1: {
      en: "Private Funchal Old Town and Viewpoints Tour",
      ru: "Фуншал — индивидуальная экскурсия по старому городу",
    },
    seoTitle: {
      en: "Private Funchal Tour: Old Town & Viewpoints",
      ru: "Экскурсия по Фуншалу на русском — старый город",
    },
    keywords: {
      en: "private Funchal tour, Funchal old town tour, Funchal viewpoints tour",
      ru: "экскурсия по Фуншалу, индивидуальная экскурсия Фуншал, старый город Фуншала",
    },
  },
  {
    tourId: "rum-surf",
    slug: "porto-da-cruz-engenhos-do-norte",
    imageId: "engenhos",
    h1: {
      en: "Porto da Cruz and Engenhos do Norte Private Tour",
      ru: "Porto da Cruz и Engenhos do Norte — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Porto da Cruz & Rum Distillery Private Tour",
      ru: "Порту-да-Круш и ромовая фабрика — экскурсия на русском",
    },
    keywords: {
      en: "Porto da Cruz tour, Engenhos do Norte tour, Madeira rum tour",
      ru: "Porto da Cruz экскурсия, Engenhos do Norte, ром Мадейры экскурсия",
    },
  },
  {
    tourId: "screen-free",
    slug: "levada-dos-tornos-north-coast",
    imageId: "levada",
    h1: {
      en: "Levada dos Tornos and North Coast Private Tour",
      ru: "Levada dos Tornos и северное побережье Мадейры",
    },
    seoTitle: {
      en: "Levada dos Tornos Private Walking Tour",
      ru: "Левада дуж Торнуш — экскурсия на русском с гидом",
    },
    keywords: {
      en: "Levada dos Tornos tour, Madeira levada walk, north coast Madeira tour",
      ru: "Levada dos Tornos экскурсия, прогулка по леваде Мадейра, север Мадейры",
    },
  },
  {
    tourId: "wine",
    slug: "quinta-do-barbusano-wine-tour",
    imageId: "vineyard",
    h1: {
      en: "São Vicente, Barbusano and Seixal Wine Tour",
      ru: "São Vicente, Barbusano и Сейшал — винный маршрут",
    },
    seoTitle: {
      en: "Madeira Private Wine Tour: São Vicente & Barbusano",
      ru: "Винный тур по Мадейре на русском: Сан-Висенте",
    },
    keywords: {
      en: "Madeira wine tour, Sao Vicente vineyard tour, Barbusano wine tour",
      ru: "винный тур Мадейра, виноградники São Vicente, Barbusano экскурсия",
    },
  },
  {
    tourId: "food",
    slug: "funchal-food-market-tour",
    imageId: "food",
    h1: {
      en: "Funchal Market and Old Town Food Tour",
      ru: "Рынок Фуншала и старый город — гастрономическая экскурсия",
    },
    seoTitle: {
      en: "Funchal Food & Market Private Tour",
      ru: "Гастрономическая экскурсия по Фуншалу на русском",
    },
    keywords: {
      en: "Funchal food tour, Mercado dos Lavradores tour, Madeira gastronomy tour",
      ru: "гастрономическая экскурсия Фуншал, Mercado dos Lavradores, еда на Мадейре",
    },
  },
  {
    tourId: "curral",
    slug: "eira-do-serrado-curral-das-freiras",
    imageId: "pico-arieiro",
    h1: {
      en: "Eira do Serrado and Curral das Freiras Private Tour",
      ru: "Eira do Serrado и Curral das Freiras — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Nuns Valley (Curral das Freiras) Private Tour",
      ru: "Долина монахинь — экскурсия на русском",
    },
    keywords: {
      en: "Curral das Freiras tour, Eira do Serrado tour, Nuns Valley Madeira tour",
      ru: "Долина монахинь экскурсия, Curral das Freiras, Eira do Serrado",
    },
  },
  {
    tourId: "fanal",
    slug: "fanal-northwest",
    imageId: "fanal",
    h1: {
      en: "Fanal Forest and Northwest Madeira Private Tour",
      ru: "Фанал и северо-запад Мадейры — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Fanal Forest & Northwest Madeira Private Tour",
      ru: "Лес Фанал и северо-запад Мадейры — экскурсия на русском",
    },
    keywords: {
      en: "Fanal forest tour, northwest Madeira private tour, Madeira laurel forest tour",
      ru: "экскурсия в Фанал, северо-запад Мадейры экскурсия, лавровый лес Мадейры",
    },
  },
  {
    tourId: "camara",
    slug: "camara-de-lobos-cabo-girao",
    imageId: "camara-de-lobos",
    h1: {
      en: "Câmara de Lobos and Cabo Girão Private Tour",
      ru: "Câmara de Lobos и Cabo Girão — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Câmara de Lobos & Cabo Girão Private Tour",
      ru: "Камара-ди-Лобуш и Кабу-Жиран — экскурсия на русском",
    },
    keywords: {
      en: "Camara de Lobos tour, Cabo Girao tour, private Madeira shore tour",
      ru: "Câmara de Lobos экскурсия, Cabo Girão, индивидуальная экскурсия Мадейра",
    },
  },
  {
    tourId: "blandys",
    slug: "blandys-funchal-wine-tour",
    imageId: "blandys-wine-lodge",
    h1: {
      en: "Historic Funchal and Madeira Wine Private Tour",
      ru: "Исторический Фуншал и вино Мадейры — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Funchal & Blandy’s Madeira Wine Private Tour",
      ru: "Фуншал и вино мадера в Blandy’s — экскурсия на русском",
    },
    keywords: {
      en: "Funchal wine tour, Madeira wine lodge tour, historic Funchal private tour",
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
      ru: "Индивидуальная экскурсия по Мадейре из порта Фуншал",
    },
    seoTitle: {
      en: "Madeira Shore Excursion from Funchal Cruise Port",
      ru: "Экскурсия из порта Фуншал для круизных туристов",
    },
    keywords: {
      en: "Madeira shore excursion, Funchal cruise port tour, private Madeira cruise tour",
      ru: "экскурсия из порта Фуншал, круизная экскурсия Мадейра, экскурсия для пассажиров лайнера",
    },
    durationLabel: {
      en: "5–8 hours",
      be: "5–8 гадзін",
      uk: "5–8 годин",
      ru: "5–8 часов",
    },
  },
  {
    tourId: "cruise-two",
    slug: "madeira-two-day-cruise-tour",
    imageId: "porto-moniz",
    kind: "cruise",
    h1: {
      en: "Two-Day Private Madeira Shore Excursion",
      ru: "Мадейра за два дня — индивидуальная круизная экскурсия",
    },
    seoTitle: {
      en: "Two-Day Madeira Shore Excursion for Cruise Guests",
      ru: "Мадейра за 2 дня для круизных туристов — на русском",
    },
    keywords: {
      en: "two day Madeira shore excursion, Madeira cruise tour, private Madeira cruise excursion",
      ru: "Мадейра за два дня, круизная экскурсия Мадейра, экскурсия из порта Фуншал",
    },
    durationLabel: {
      en: "2 days × 7 hours",
      be: "2 дні па 7 гадзін",
      uk: "2 дні по 7 годин",
      ru: "2 дня по 7 часов",
    },
  },
  {
    tourId: "photo-tour",
    slug: "madeira-photo-session-tour",
    imageId: "sao-lourenco",
    kind: "photo",
    h1: {
      en: "Madeira Photo Tour through Scenic Island Locations",
      ru: "Фотосессия на Мадейре — маршрут по живописным местам",
    },
    seoTitle: {
      en: "Madeira Photo Tour: Scenic Locations",
      ru: "Фотосессия на Мадейре — маршрут с русским гидом",
    },
    keywords: {
      en: "Madeira photo tour, Madeira photoshoot locations, private Madeira scenic tour",
      ru: "фотосессия на Мадейре, красивые места Мадейры, фототур Мадейра",
    },
  },
  {
    tourId: "levada-25-fontes",
    slug: "levada-25-fontes-risco",
    imageId: "levada",
    h1: {
      en: "Levada das 25 Fontes Private Guided Walk",
      ru: "Левада 25 источников — прогулка с гидом",
    },
    seoTitle: {
      en: "Levada das 25 Fontes & Risco Private Walk",
      ru: "Левада 25 источников — экскурсия на русском",
    },
    keywords: {
      en: "25 Fontes levada walk, Rabacal levada tour, Risco waterfall Madeira",
      ru: "левада 25 источников, Рабасал экскурсия, водопад Риску Мадейра",
    },
  },
  {
    tourId: "pico-ruivo",
    slug: "pico-areeiro-pico-ruivo-hike",
    imageId: "pico-arieiro",
    h1: {
      en: "Pico do Areeiro to Pico Ruivo Guided Hike",
      ru: "Поход с Пику-ду-Арейру на Пику-Руйву с гидом",
    },
    seoTitle: {
      en: "Pico do Areeiro to Pico Ruivo Hike (PR1) with a Guide",
      ru: "Пику-ду-Арейру — Пику-Руйву: поход с русским гидом",
    },
    keywords: {
      en: "Pico do Areeiro to Pico Ruivo hike, PR1 Madeira guide, Madeira mountain hike",
      ru: "поход Пику-ду-Арейру Пику-Руйву, тропа PR1 Мадейра, восхождение на Пику-Руйву",
    },
  },
  {
    tourId: "caldeirao-verde",
    slug: "levada-caldeirao-verde",
    imageId: "balcoes",
    h1: {
      en: "Levada do Caldeirão Verde Private Guided Walk",
      ru: "Левада Калдейран-Верде — прогулка с гидом",
    },
    seoTitle: {
      en: "Caldeirão Verde Levada Walk (PR9) with a Guide",
      ru: "Левада Калдейран-Верде — экскурсия на русском",
    },
    keywords: {
      en: "Caldeirao Verde levada walk, PR9 Madeira, Queimadas Santana levada",
      ru: "левада Калдейран-Верде, тропа PR9 Мадейра, Кеймадаш Сантана",
    },
  },
  {
    tourId: "whole-island",
    slug: "whole-madeira-in-one-day",
    imageId: "home-coast",
    h1: {
      en: "The Whole of Madeira in One Day — Private Island Tour",
      ru: "Вся Мадейра за один день — индивидуальная экскурсия",
    },
    seoTitle: {
      en: "Whole Madeira Island Tour in One Day",
      ru: "Вся Мадейра за один день — экскурсия на русском",
    },
    keywords: {
      en: "Madeira island tour one day, whole Madeira tour, Madeira full day private tour",
      ru: "вся Мадейра за один день, экскурсия вокруг Мадейры, обзорная экскурсия Мадейра",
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
