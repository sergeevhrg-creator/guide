import a from "@/assets/sales/sales-sprite-a-routes-16-19.webp.asset.json";
import b from "@/assets/sales/sales-sprite-b-routes-20-23.webp.asset.json";
import c from "@/assets/sales/sales-sprite-c-routes-24-27.webp.asset.json";
import d from "@/assets/sales/sales-sprite-d-route-28.webp.asset.json";
import host from "@/assets/sales/12-pavel-host-poster-v3-priest-hr-tcross-ru.png.asset.json";
import retreat from "@/assets/sales/14-week-of-silence-v1-ru.png.asset.json";
import family from "@/assets/sales/15-family-journey-7-days-v1-ru.png.asset.json";
import tornosV2 from "@/assets/sales/22-levada-dos-tornos-ru-v2.png.asset.json";
import barbusanoV2 from "@/assets/sales/23-quinta-barbusano-ru-v2.png.asset.json";
import cruiseOneV2 from "@/assets/sales/29-cruise-funchal-one-day-ru-v2.png.asset.json";
import cruiseTwoV2 from "@/assets/sales/30-cruise-funchal-two-day-ru-v2.png.asset.json";
import type { MosaicLang as Lang } from "@/lib/mosaic-content";

export const salesPosters = {
  a: a.url,
  b: b.url,
  c: c.url,
  d: d.url,
  host: host.url,
  retreat: retreat.url,
  family: family.url,
};
export const updatedSalesPosters: Record<string, string> = {
  "screen-free": tornosV2.url,
  wine: barbusanoV2.url,
  "cruise-one": cruiseOneV2.url,
  "cruise-two": cruiseTwoV2.url,
};
// Existing composites remain approved for display, pending a later visual replacement.
export const salesPosterReplacementPending = [
  "sunrise",
  "balcoes",
  "family-west",
  "east-north",
  "funchal",
  "rum-surf",
  "food",
  "curral",
  "fanal",
  "camara",
  "blandys",
];
export type SalesTour = {
  id: string;
  title: Record<Lang, string>;
  route: Record<Lang, string>;
  hours: number;
  price: number;
  poster?: "a" | "b" | "c" | "d";
  position: string;
  category: string;
};
export const salesTours: SalesTour[] = [
  {
    id: "sunrise",
    title: {
      en: "Pico do Areeiro sunrise",
      be: "Узыход сонца на Піку-ду-Арэйру (Pico do Areeiro)",
      uk: "Світанок на Піку-ду-Арейру (Pico do Areeiro)",
      ru: "Рассвет на Пику-ду-Арейру",
    },
    route: {
      en: "Pico do Areeiro · mountain viewpoints",
      be: "Піку-ду-Арэйру · горныя аглядныя пляцоўкі",
      uk: "Піку-ду-Арейру · гірські оглядові майданчики",
      ru: "Пику-ду-Арейру · горные смотровые площадки",
    },
    hours: 6,
    price: 180,
    poster: "a",
    position: "0% 0%",
    category: "peaks",
  },
  {
    id: "balcoes",
    title: {
      en: "Ribeiro Frio & Vereda dos Balcões",
      be: "Рыбейру-Фрыу і Верэда-душ-Балкойш (Ribeiro Frio, Vereda dos Balcões)",
      uk: "Рібейру-Фріу та Вереда-душ-Балкойш (Ribeiro Frio, Vereda dos Balcões)",
      ru: "Рибейру-Фриу и Вереда-душ-Балкойш (Ribeiro Frio, Vereda dos Balcões)",
    },
    route: {
      en: "Ribeiro Frio · Vereda dos Balcões",
      be: "Рыбейру-Фрыу · сцежка Верэда-душ-Балкойш",
      uk: "Рібейру-Фріу · стежка Вереда-душ-Балкойш",
      ru: "Рибейру-Фриу · тропа Вереда-душ-Балкойш",
    },
    hours: 5,
    price: 150,
    poster: "a",
    position: "100% 0%",
    category: "forests",
  },
  {
    id: "family-west",
    title: {
      en: "Porto Moniz & Seixal",
      be: "Порту-Моніш і Сейшал (Porto Moniz, Seixal)",
      uk: "Порту-Моніш та Сейшал (Porto Moniz, Seixal)",
      ru: "Порту-Мониш и Сейшал",
    },
    route: {
      en: "Porto Moniz · Seixal",
      be: "Порту-Моніш · Сейшал",
      uk: "Порту-Моніш · Сейшал",
      ru: "Порту-Мониш · Сейшал",
    },
    hours: 8,
    price: 240,
    poster: "a",
    position: "0% 100%",
    category: "ocean",
  },
  {
    id: "east-north",
    title: {
      en: "East Madeira: São Lourenço to Faial",
      be: "Усход Мадэйры: Сан-Лоўрэнсу — Фаял (São Lourenço — Faial)",
      uk: "Схід Мадейри: Сан-Лоуренсу — Фаял (São Lourenço — Faial)",
      ru: "Восток Мадейры: Сан-Лоуренсу — Фаял (São Lourenço — Faial)",
    },
    route: {
      en: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
      be: "Мыс Сан-Лоўрэнсу · Канісал · Машыку · Порту-да-Круш · Фаял",
      uk: "Мис Сан-Лоуренсу · Канісал · Машику · Порту-да-Круш · Фаял",
      ru: "Мыс Сан-Лоуренсу · Канисал · Машику · Порту-да-Круш · Фаял",
    },
    hours: 8,
    price: 240,
    poster: "a",
    position: "100% 100%",
    category: "drive",
  },
  {
    id: "funchal",
    title: {
      en: "Funchal: Old Town & waterfront",
      be: "Фуншал: стары горад і набярэжная",
      uk: "Фуншал: старе місто та набережна",
      ru: "Фуншал: старый город и набережная",
    },
    route: {
      en: "Funchal Old Town · waterfront · viewpoints",
      be: "Стары Фуншал · набярэжная · аглядныя пляцоўкі",
      uk: "Старий Фуншал · набережна · оглядові майданчики",
      ru: "Старый Фуншал · набережная · смотровые",
    },
    hours: 5,
    price: 150,
    poster: "b",
    position: "0% 0%",
    category: "drive",
  },
  {
    id: "rum-surf",
    title: {
      en: "Porto da Cruz & Engenhos do Norte",
      be: "Порту-да-Круш і Энжэньюш-ду-Нортэ (Porto da Cruz, Engenhos do Norte)",
      uk: "Порту-да-Круш та Енженьюш-ду-Норте (Porto da Cruz, Engenhos do Norte)",
      ru: "Порту-да-Круш и Энженьюш-ду-Норте (Porto da Cruz, Engenhos do Norte)",
    },
    route: {
      en: "Porto da Cruz · Engenhos do Norte · coast",
      be: "Порту-да-Круш · ромавая фабрыка Энжэньюш-ду-Нортэ · узбярэжжа",
      uk: "Порту-да-Круш · ромова фабрика Енженьюш-ду-Норте · узбережжя",
      ru: "Порту-да-Круш · ромовая фабрика Энженьюш-ду-Норте · побережье",
    },
    hours: 6,
    price: 180,
    poster: "b",
    position: "100% 0%",
    category: "flavours",
  },
  {
    id: "screen-free",
    title: {
      en: "Levada dos Tornos & the north coast",
      be: "Левада-душ-Торнуш (Levada dos Tornos) і паўночнае ўзбярэжжа",
      uk: "Левада-душ-Торнуш (Levada dos Tornos) та північне узбережжя",
      ru: "Левада-душ-Торнуш (Levada dos Tornos) и северное побережье",
    },
    route: {
      en: "Levada dos Tornos · north coast",
      be: "Левада-душ-Торнуш · паўночнае ўзбярэжжа",
      uk: "Левада-душ-Торнуш · північне узбережжя",
      ru: "Левада-душ-Торнуш · северное побережье",
    },
    hours: 6,
    price: 180,
    poster: "b",
    position: "0% 100%",
    category: "forests",
  },
  {
    id: "wine",
    title: {
      en: "Quinta do Barbusano, São Vicente & Seixal",
      be: "Вінны тур: Кінта-ду-Барбузану, Сан-Вісэнтэ і Сейшал (Quinta do Barbusano, São Vicente, Seixal)",
      uk: "Винний тур: Кінта-ду-Барбузану, Сан-Вісенте та Сейшал (Quinta do Barbusano, São Vicente, Seixal)",
      ru: "Винный тур: Кинта-ду-Барбузану, Сан-Висенте и Сейшал (Quinta do Barbusano, São Vicente, Seixal)",
    },
    route: {
      en: "São Vicente · Quinta do Barbusano · Seixal",
      be: "Сан-Вісэнтэ · вінаробня Кінта-ду-Барбузану · Сейшал",
      uk: "Сан-Вісенте · виноробня Кінта-ду-Барбузану · Сейшал",
      ru: "Сан-Висенте · винодельня Кинта-ду-Барбузану · Сейшал",
    },
    hours: 7,
    price: 210,
    poster: "b",
    position: "100% 100%",
    category: "flavours",
  },
  {
    id: "food",
    title: {
      en: "Mercado dos Lavradores & Funchal",
      be: "Рынак Меркаду-душ-Лаўрадорэш (Mercado dos Lavradores) і гастранамічны Фуншал",
      uk: "Ринок Меркаду-душ-Лаврадореш (Mercado dos Lavradores) та гастрономічний Фуншал",
      ru: "Рынок Меркаду-душ-Лаврадореш (Mercado dos Lavradores) и гастрономический Фуншал",
    },
    route: {
      en: "Mercado dos Lavradores · Funchal Old Town",
      be: "Рынак Меркаду-душ-Лаўрадорэш · стары Фуншал",
      uk: "Ринок Меркаду-душ-Лаврадореш · старий Фуншал",
      ru: "Рынок Меркаду-душ-Лаврадореш · старый Фуншал",
    },
    hours: 5,
    price: 150,
    poster: "c",
    position: "0% 0%",
    category: "flavours",
  },
  {
    id: "curral",
    title: {
      en: "Eira do Serrado & Curral das Freiras",
      be: "Эйра-ду-Сераду і Даліна манашак (Eira do Serrado, Curral das Freiras)",
      uk: "Ейра-ду-Серраду та Долина черниць (Eira do Serrado, Curral das Freiras)",
      ru: "Эйра-ду-Серраду и Долина монахинь (Eira do Serrado, Curral das Freiras)",
    },
    route: {
      en: "Eira do Serrado · Curral das Freiras",
      be: "Аглядная пляцоўка Эйра-ду-Сераду · Даліна манашак",
      uk: "Оглядовий майданчик Ейра-ду-Серраду · Долина черниць",
      ru: "Смотровая Эйра-ду-Серраду · Долина монахинь",
    },
    hours: 6,
    price: 180,
    poster: "c",
    position: "100% 0%",
    category: "peaks",
  },
  {
    id: "fanal",
    title: {
      en: "Fanal & the northwest",
      be: "Фанал (Fanal) і паўночны захад",
      uk: "Фанал (Fanal) та північний захід",
      ru: "Фанал и северо-запад",
    },
    route: {
      en: "Fanal · northwest coast",
      be: "Фанал · паўночна-заходняе ўзбярэжжа",
      uk: "Фанал · північно-західне узбережжя",
      ru: "Фанал · северо-западное побережье",
    },
    hours: 8,
    price: 240,
    poster: "c",
    position: "0% 100%",
    category: "forests",
  },
  {
    id: "camara",
    title: {
      en: "Câmara de Lobos & Cabo Girão",
      be: "Камара-дзі-Лобуш і Кабу-Жыран (Câmara de Lobos, Cabo Girão)",
      uk: "Камара-ді-Лобуш та Кабу-Жиран (Câmara de Lobos, Cabo Girão)",
      ru: "Камара-ди-Лобуш и Кабу-Жиран (Câmara de Lobos, Cabo Girão)",
    },
    route: {
      en: "Câmara de Lobos · Cabo Girão",
      be: "Камара-дзі-Лобуш · мыс Кабу-Жыран",
      uk: "Камара-ді-Лобуш · мис Кабу-Жиран",
      ru: "Камара-ди-Лобуш · мыс Кабу-Жиран",
    },
    hours: 5,
    price: 150,
    poster: "c",
    position: "100% 100%",
    category: "ocean",
  },
  {
    id: "blandys",
    title: {
      en: "Blandy’s Wine Lodge & historic Funchal",
      be: "Вінны дом Блэндзі (Blandy’s Wine Lodge) і гістарычны Фуншал",
      uk: "Винний дім Бленді (Blandy’s Wine Lodge) та історичний Фуншал",
      ru: "Винный дом Бленди (Blandy’s Wine Lodge) и исторический Фуншал",
    },
    route: {
      en: "Blandy’s Wine Lodge · historic Funchal",
      be: "Вінны дом Блэндзі · гістарычны Фуншал",
      uk: "Винний дім Бленді · історичний Фуншал",
      ru: "Винный дом Бленди · исторический Фуншал",
    },
    hours: 5,
    price: 150,
    poster: "d",
    position: "50% 50%",
    category: "flavours",
  },
  {
    id: "cruise-one",
    title: {
      en: "Funchal cruise port shore excursion — one day",
      be: "Экскурсія з порта Фуншал — адзін дзень",
      uk: "Екскурсія з порту Фуншал — один день",
      ru: "Экскурсия из порта Фуншал — один день",
    },
    route: {
      en: "Funchal port · Câmara de Lobos · Cabo Girão · Eira do Serrado",
      be: "Порт Фуншала · Камара-дзі-Лобуш · мыс Кабу-Жыран · Эйра-ду-Сераду",
      uk: "Порт Фуншала · Камара-ді-Лобуш · мис Кабу-Жиран · Ейра-ду-Серраду",
      ru: "Порт Фуншала · Камара-ди-Лобуш · мыс Кабу-Жиран · Эйра-ду-Серраду",
    },
    hours: 5,
    price: 150,
    position: "",
    category: "cruise",
  },
  {
    id: "cruise-two",
    title: {
      en: "Two-day Madeira shore excursion — west and east",
      be: "Мадэйра за 2 дні — захад і ўсход",
      uk: "Мадейра за 2 дні — захід і схід",
      ru: "Мадейра за 2 дня — запад и восток",
    },
    route: {
      en: "Porto Moniz · Seixal · São Lourenço · Machico · Porto da Cruz",
      be: "Порту-Моніш · Сейшал · мыс Сан-Лоўрэнсу · Машыку · Порту-да-Круш",
      uk: "Порту-Моніш · Сейшал · мис Сан-Лоуренсу · Машику · Порту-да-Круш",
      ru: "Порту-Мониш · Сейшал · мыс Сан-Лоуренсу · Машику · Порту-да-Круш",
    },
    hours: 14,
    price: 420,
    position: "",
    category: "cruise",
  },
  {
    id: "photo-tour",
    title: {
      en: "Madeira photo tour — scenic island locations",
      be: "Фотасесія на Мадэйры — маляўнічыя мясціны",
      uk: "Фотосесія на Мадейрі — мальовничі місця",
      ru: "Фотосессия на Мадейре — живописные места",
    },
    route: {
      en: "East option: Ponta do Rosto · Machico · Guindaste",
      be: "Усходні варыянт: мыс Понта-ду-Рошту · Машыку · Гіндаштэ",
      uk: "Східний варіант: мис Понта-ду-Рошту · Машику · Гіндаште",
      ru: "Восточный вариант: мыс Понта-ду-Рошту · Машику · Гиндаште",
    },
    hours: 6,
    price: 330,
    position: "",
    category: "photo",
  },
  {
    id: "levada-25-fontes",
    title: {
      en: "Levada das 25 Fontes & Risco waterfall",
      be: "Левада 25 крыніц і вадаспад Рыску (Levada das 25 Fontes, Risco)",
      uk: "Левада 25 джерел і водоспад Ріску (Levada das 25 Fontes, Risco)",
      ru: "Левада 25 источников и водопад Риску (Levada das 25 Fontes, Risco)",
    },
    route: {
      en: "Paul da Serra · Rabaçal · Risco waterfall · 25 Fontes",
      be: "Плато Паўль-да-Сера · Рабасал · вадаспад Рыску · 25 крыніц",
      uk: "Плато Пауль-да-Серра · Рабасал · водоспад Ріску · 25 джерел",
      ru: "Плато Пауль-да-Серра · Рабасал · водопад Риску · 25 источников",
    },
    hours: 7,
    price: 210,
    position: "",
    category: "forests",
  },
  {
    id: "pico-ruivo",
    title: {
      en: "Pico do Areeiro to Pico Ruivo hike (PR1)",
      be: "Паход з Піку-ду-Арэйру на Піку-Руйву (PR1)",
      uk: "Похід з Піку-ду-Арейру на Піку-Руйву (PR1)",
      ru: "Поход с Пику-ду-Арейру на Пику-Руйву (PR1)",
    },
    route: {
      en: "Pico do Areeiro · Vereda do Areeiro · Pico Ruivo",
      be: "Піку-ду-Арэйру · сцежка Верэда-ду-Арэйру · Піку-Руйву",
      uk: "Піку-ду-Арейру · стежка Вереда-ду-Арейру · Піку-Руйву",
      ru: "Пику-ду-Арейру · тропа Вереда-ду-Арейру · Пику-Руйву",
    },
    hours: 8,
    price: 240,
    position: "",
    category: "peaks",
  },
  {
    id: "caldeirao-verde",
    title: {
      en: "Levada do Caldeirão Verde (PR9)",
      be: "Левада Калдэйран-Вердэ (Levada do Caldeirão Verde, PR9)",
      uk: "Левада Калдейран-Верде (Levada do Caldeirão Verde, PR9)",
      ru: "Левада Калдейран-Верде — «Зелёный котёл» (Levada do Caldeirão Verde, PR9)",
    },
    route: {
      en: "Santana · Queimadas forest park · Caldeirão Verde",
      be: "Сантана · лясны парк Кеймадаш · Калдэйран-Вердэ",
      uk: "Сантана · лісовий парк Кеймадаш · Калдейран-Верде",
      ru: "Сантана · лесной парк Кеймадаш · Калдейран-Верде",
    },
    hours: 7,
    price: 210,
    position: "",
    category: "forests",
  },
  {
    id: "whole-island",
    title: {
      en: "The whole of Madeira in one day",
      be: "Уся Мадэйра за адзін дзень",
      uk: "Уся Мадейра за один день",
      ru: "Вся Мадейра за один день",
    },
    route: {
      en: "Cabo Girão · Paul da Serra · Porto Moniz · Seixal · São Vicente · Santana · Machico",
      be: "Кабу-Жыран · Паўль-да-Сера · Порту-Моніш · Сейшал · Сан-Вісэнтэ · Сантана · Машыку",
      uk: "Кабу-Жиран · Пауль-да-Серра · Порту-Моніш · Сейшал · Сан-Вісенте · Сантана · Машику",
      ru: "Кабу-Жиран · Пауль-да-Серра · Порту-Мониш · Сейшал · Сан-Висенте · Сантана · Машику",
    },
    hours: 10,
    price: 300,
    position: "",
    category: "drive",
  },
];
