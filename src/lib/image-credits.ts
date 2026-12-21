import type { Lang } from "@/lib/i18n/lang";
import home_coastAsset from "@/assets/images/home-coast.webp.asset.json";
import pico_arieiroAsset from "@/assets/images/pico-arieiro.webp.asset.json";
import cetaceansAsset from "@/assets/images/cetaceans.webp.asset.json";
import balcoesAsset from "@/assets/images/balcoes.webp.asset.json";
import engenhosAsset from "@/assets/images/engenhos.webp.asset.json";
import vineyardAsset from "@/assets/images/vineyard.webp.asset.json";
import foodAsset from "@/assets/images/food.webp.asset.json";
import yachtAsset from "@/assets/images/yacht.webp.asset.json";
import fireworksAsset from "@/assets/images/fireworks.webp.asset.json";
import seixalAsset from "@/assets/images/seixal.webp.asset.json";
import porto_monizAsset from "@/assets/images/porto-moniz.webp.asset.json";
import sao_lourencoAsset from "@/assets/images/sao-lourenco.webp.asset.json";
import levadaAsset from "@/assets/images/levada.webp.asset.json";
import machicoAsset from "@/assets/images/machico.webp.asset.json";
import santanaAsset from "@/assets/images/santana.webp.asset.json";
import fanalAsset from "@/assets/images/fanal.webp.asset.json";
import santaCatarinaInteriorAsset from "@/assets/images/santa-catarina-interior-4x3.webp.asset.json";
import santaCatarinaExteriorAsset from "@/assets/images/santa-catarina-exterior.webp.asset.json";
import camaraDeLobosAsset from "@/assets/images/camara-de-lobos.webp.asset.json";
import churchSeAsset from "@/assets/images/church-se.webp.asset.json";
import churchMonteAsset from "@/assets/images/church-monte.webp.asset.json";
import churchSocorroAsset from "@/assets/images/church-socorro.webp.asset.json";
import churchMachicoMatrizAsset from "@/assets/images/church-machico-matriz.webp.asset.json";
import churchSantaCruzAsset from "@/assets/images/church-santa-cruz.webp.asset.json";
import churchCamaraAsset from "@/assets/images/church-camara.webp.asset.json";
import churchSaoJorgeAsset from "@/assets/images/church-sao-jorge.webp.asset.json";
import blandysWineLodgeAsset from "@/assets/images/blandys-wine-lodge.webp.asset.json";
import caboGiraoAsset from "@/assets/images/cabo-girao.webp.asset.json";
import guindasteAsset from "@/assets/images/guindaste.webp.asset.json";
import carnivalFunchalAsset from "@/assets/images/carnival-funchal.webp.asset.json";
import flowerFestivalAsset from "@/assets/images/flower-festival.webp.asset.json";

export type ImageId =
  | "home-coast"
  | "pico-arieiro"
  | "cetaceans"
  | "balcoes"
  | "engenhos"
  | "vineyard"
  | "food"
  | "yacht"
  | "fireworks"
  | "seixal"
  | "porto-moniz"
  | "sao-lourenco"
  | "levada"
  | "machico"
  | "santana"
  | "fanal"
  | "santa-catarina-interior"
  | "santa-catarina-exterior"
  | "camara-de-lobos"
  | "church-se"
  | "church-monte"
  | "church-socorro"
  | "church-machico-matriz"
  | "church-santa-cruz"
  | "church-camara"
  | "church-sao-jorge"
  | "blandys-wine-lodge"
  | "cabo-girao"
  | "guindaste"
  | "carnival-funchal"
  | "flower-festival"
  | "vw-t-cross"
  | "church-santo-da-serra"
  | "church-bom-jesus"
  | "beach-seixal"
  | "beach-ponta-do-sol"
  | "beach-prainha"
  | "beach-reis-magos"
  | "beach-doca-do-cavacas"
  | "porto-santo-beach"
  | "own-curral"
  | "own-pico-arieiro"
  | "own-pico-ruivo"
  | "own-queimadas"
  | "own-risco"
  | "own-25-fontes"
  | "own-sao-lourenco-cliffs"
  | "own-sao-lourenco-peninsula"
  | "own-fanal"
  | "own-rum"
  | "own-tornos"
  | "own-christmas"
  | "own-central-mountains"
  | "own-valley-light"
  | "own-calheta";

export type ImageCredit = {
  id: ImageId;
  slot: Record<Lang, string>;
  localPath: string;
  src: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  alt: Record<Lang, string>;
};

/** Photos taken by Pavel Sergeev / Madeira Mosaic. Not listed on the photo-credits page. */
export const OWN_AUTHOR = "Pavel Sergeev, Madeira Mosaic";

export function isOwnPhoto(credit: ImageCredit): boolean {
  return credit.author === OWN_AUTHOR;
}

export const imageCredits: Record<ImageId, ImageCredit> = {
  "home-coast": {
    id: "home-coast",
    slot: {
      en: "Ribeira da Janela sea stacks on Madeira’s north coast",
      de: "Brandungspfeiler von Ribeira da Janela an Madeiras Nordküste",
      fr: "Rochers marins de Ribeira da Janela sur la côte nord de Madère",
      be: "Марскія скалы Рыбейра-да-Жанела на паўночным узбярэжжы Мадэйры",
      uk: "Морські скелі Рібейра-да-Жанела на північному узбережжі Мадейри",
      ru: "Морские скалы Рибейра-да-Жанела на северном побережье Мадейры",
    },
    localPath: "src/assets/images/home-coast.webp.asset.json",
    src: home_coastAsset.url,
    author: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ribeira_da_Janela_(Madeira,_Portugal),_Ilheus_da_Rib_--_2025_--_1582.jpg",
    alt: {
      en: "Ribeira da Janela sea stacks on Madeira’s north coast",
      de: "Brandungspfeiler von Ribeira da Janela an Madeiras Nordküste",
      fr: "Rochers marins de Ribeira da Janela sur la côte nord de Madère",
      be: "Марскія скалы Рыбейра-да-Жанела на паўночным узбярэжжы Мадэйры",
      uk: "Морські скелі Рібейра-да-Жанела на північному узбережжі Мадейри",
      ru: "Морские скалы Рибейра-да-Жанела на северном побережье Мадейры",
    },
  },
  "pico-arieiro": {
    id: "pico-arieiro",
    slot: {
      en: "Mountain ridges and clouds at Pico do Arieiro, Madeira",
      de: "Bergkämme und Wolken am Pico do Arieiro, Madeira",
      fr: "Crêtes et nuages au Pico do Arieiro, Madère",
      be: "Горныя хрыбты і аблокі на Піку-ду-Арыейру, Мадэйра",
      uk: "Гірські хребти й хмари на Піку-ду-Арієйру, Мадейра",
      ru: "Горные хребты и облака на Пику-ду-Ариейру, Мадейра",
    },
    localPath: "src/assets/images/pico-arieiro.webp.asset.json",
    src: pico_arieiroAsset.url,
    author: "Marco Klapper",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Pico_do_Arieiro_(33266992472).jpg",
    alt: {
      en: "Mountain ridges and clouds at Pico do Arieiro, Madeira",
      de: "Bergkämme und Wolken am Pico do Arieiro, Madeira",
      fr: "Crêtes et nuages au Pico do Arieiro, Madère",
      be: "Горныя хрыбты і аблокі на Піку-ду-Арыейру, Мадэйра",
      uk: "Гірські хребти й хмари на Піку-ду-Арієйру, Мадейра",
      ru: "Горные хребты и облака на Пику-ду-Ариейру, Мадейра",
    },
  },
  cetaceans: {
    id: "cetaceans",
    slot: {
      en: "Whale and dolphin watching boat on the Atlantic off Madeira",
      de: "Boot zur Wal- und Delfinbeobachtung auf dem Atlantik vor Madeira",
      fr: "Bateau d’observation des baleines et des dauphins sur l’Atlantique au large de Madère",
      be: "Судна для назірання за кітамі і дэльфінамі ў Атлантыцы ля Мадэйры",
      uk: "Судно для спостереження за китами й дельфінами в Атлантиці біля Мадейри",
      ru: "Судно для наблюдения за китами и дельфинами в Атлантике у Мадейры",
    },
    localPath: "src/assets/images/cetaceans.webp.asset.json",
    src: cetaceansAsset.url,
    author: "Asurnipal",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Madeira-Atlantic-Whale_and_Dolphin_Watching_Tours-01ASD.jpg",
    alt: {
      en: "Whale and dolphin watching boat on the Atlantic off Madeira",
      de: "Boot zur Wal- und Delfinbeobachtung auf dem Atlantik vor Madeira",
      fr: "Bateau d’observation des baleines et des dauphins sur l’Atlantique au large de Madère",
      be: "Судна для назірання за кітамі і дэльфінамі ў Атлантыцы ля Мадэйры",
      uk: "Судно для спостереження за китами й дельфінами в Атлантиці біля Мадейри",
      ru: "Судно для наблюдения за китами и дельфинами в Атлантике у Мадейры",
    },
  },
  balcoes: {
    id: "balcoes",
    slot: {
      en: "Levada path at Ribeiro Frio and Balcões, Madeira",
      de: "Levada-Weg bei Ribeiro Frio und Balcões, Madeira",
      fr: "Sentier de levada à Ribeiro Frio et Balcões, Madère",
      be: "Сцежка левады ў Рыбейру-Фрыу і Балкойш, Мадэйра",
      uk: "Стежка левади в Рібейру-Фріу та Балкойш, Мадейра",
      ru: "Тропа левады в Рибейру-Фриу и Балкойш, Мадейра",
    },
    localPath: "src/assets/images/balcoes.webp.asset.json",
    src: balcoesAsset.url,
    author: "Karelj",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Madeira_levada_Ribeiro_Frio_Balc%C3%B5es_2016_4.jpg",
    alt: {
      en: "Levada path at Ribeiro Frio and Balcões, Madeira",
      de: "Levada-Weg bei Ribeiro Frio und Balcões, Madeira",
      fr: "Sentier de levada à Ribeiro Frio et Balcões, Madère",
      be: "Сцежка левады ў Рыбейру-Фрыу і Балкойш, Мадэйра",
      uk: "Стежка левади в Рібейру-Фріу та Балкойш, Мадейра",
      ru: "Тропа левады в Рибейру-Фриу и Балкойш, Мадейра",
    },
  },
  engenhos: {
    id: "engenhos",
    slot: {
      en: "Engenhos do Norte sugar-cane rum mill in Porto da Cruz",
      de: "Zuckerrohr-Rummühle Engenhos do Norte in Porto da Cruz",
      fr: "Distillerie de rhum de canne Engenhos do Norte à Porto da Cruz",
      be: "Завод трысняговага рому Engenhos do Norte у Порту-да-Круш",
      uk: "Завод тростинного рому Engenhos do Norte у Порту-да-Круш",
      ru: "Завод тростникового рома Engenhos do Norte в Порту-да-Круш",
    },
    localPath: "src/assets/images/engenhos.webp.asset.json",
    src: engenhosAsset.url,
    author: "singra13",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Fabrica_de_aguardente_de_cana_de_a%C3%A7ucar,porto_cruz,_Madeira_-_panoramio.jpg",
    alt: {
      en: "Engenhos do Norte sugar-cane rum mill in Porto da Cruz",
      de: "Zuckerrohr-Rummühle Engenhos do Norte in Porto da Cruz",
      fr: "Distillerie de rhum de canne Engenhos do Norte à Porto da Cruz",
      be: "Завод трысняговага рому Engenhos do Norte у Порту-да-Круш",
      uk: "Завод тростинного рому Engenhos do Norte у Порту-да-Круш",
      ru: "Завод тростникового рома Engenhos do Norte в Порту-да-Круш",
    },
  },
  vineyard: {
    id: "vineyard",
    slot: {
      en: "Terraced vineyard on Madeira",
      de: "Terrassenweinberg auf Madeira",
      fr: "Vignoble en terrasses à Madère",
      be: "Тэрасны вінаграднік на Мадэйры",
      uk: "Терасний виноградник на Мадейрі",
      ru: "Террасный виноградник на Мадейре",
    },
    localPath: "src/assets/images/vineyard.webp.asset.json",
    src: vineyardAsset.url,
    author: "Alexander Baxevanis",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Madeira_Vineyard.jpg",
    alt: {
      en: "Terraced vineyard on Madeira",
      de: "Terrassenweinberg auf Madeira",
      fr: "Vignoble en terrasses à Madère",
      be: "Тэрасны вінаграднік на Мадэйры",
      uk: "Терасний виноградник на Мадейрі",
      ru: "Террасный виноградник на Мадейре",
    },
  },
  food: {
    id: "food",
    slot: {
      en: "Fruit stalls inside Mercado dos Lavradores in Funchal",
      de: "Obststände im Mercado dos Lavradores in Funchal",
      fr: "Étals de fruits au Mercado dos Lavradores à Funchal",
      be: "Фруктовыя прылаўкі ў Mercado dos Lavradores у Фуншале",
      uk: "Фруктові прилавки в Mercado dos Lavradores у Фуншалі",
      ru: "Фруктовые прилавки в Mercado dos Lavradores в Фуншале",
    },
    localPath: "src/assets/images/food.webp.asset.json",
    src: foodAsset.url,
    author: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Funchal_(Madeira,_Portugal),_Mercado_dos_Lavradores_--_2025_--_0962.jpg",
    alt: {
      en: "Fruit stalls inside Mercado dos Lavradores in Funchal",
      de: "Obststände im Mercado dos Lavradores in Funchal",
      fr: "Étals de fruits au Mercado dos Lavradores à Funchal",
      be: "Фруктовыя прылаўкі ў Mercado dos Lavradores у Фуншале",
      uk: "Фруктові прилавки в Mercado dos Lavradores у Фуншалі",
      ru: "Фруктовые прилавки в Mercado dos Lavradores в Фуншале",
    },
  },
  yacht: {
    id: "yacht",
    slot: {
      en: "Sailboat at sunset off Madeira",
      de: "Segelboot bei Sonnenuntergang vor Madeira",
      fr: "Voilier au coucher du soleil au large de Madère",
      be: "Ветразнік на захадзе сонца ля Мадэйры",
      uk: "Вітрильник на заході сонця біля Мадейри",
      ru: "Парусник на закате у Мадейры",
    },
    localPath: "src/assets/images/yacht.webp.asset.json",
    src: yachtAsset.url,
    author: "Alexander Baxevanis",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sailboat_%26_Sunset,_Madeira_-_Nov_2010.jpg",
    alt: {
      en: "Sailboat at sunset off Madeira",
      de: "Segelboot bei Sonnenuntergang vor Madeira",
      fr: "Voilier au coucher du soleil au large de Madère",
      be: "Ветразнік на захадзе сонца ля Мадэйры",
      uk: "Вітрильник на заході сонця біля Мадейри",
      ru: "Парусник на закате у Мадейры",
    },
  },
  fireworks: {
    id: "fireworks",
    slot: {
      en: "New Year lights and drone show over Funchal",
      de: "Neujahrsbeleuchtung und Drohnenshow über Funchal",
      fr: "Illuminations du Nouvel An et spectacle de drones au-dessus de Funchal",
      be: "Навагоднія агні і шоу дронаў над Фуншалам",
      uk: "Новорічні вогні та шоу дронів над Фуншалом",
      ru: "Новогодние огни и шоу дронов над Фуншалом",
    },
    localPath: "src/assets/images/fireworks.webp.asset.json",
    src: fireworksAsset.url,
    author: "Dr. Thomas Liptak",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Funchal,_New_Year%27s_Eve_(drone_show)_2.jpg",
    alt: {
      en: "New Year lights and drone show over Funchal",
      de: "Neujahrsbeleuchtung und Drohnenshow über Funchal",
      fr: "Illuminations du Nouvel An et spectacle de drones au-dessus de Funchal",
      be: "Навагоднія агні і шоу дронаў над Фуншалам",
      uk: "Новорічні вогні та шоу дронів над Фуншалом",
      ru: "Новогодние огни и шоу дронов над Фуншалом",
    },
  },
  seixal: {
    id: "seixal",
    slot: {
      en: "Natural volcanic pools at Seixal, Madeira",
      de: "Natürliche vulkanische Becken in Seixal, Madeira",
      fr: "Piscines volcaniques naturelles de Seixal, Madère",
      be: "Прыродныя вулканічныя басейны ў Сейшале, Мадэйра",
      uk: "Природні вулканічні басейни в Сейшалі, Мадейра",
      ru: "Природные вулканические бассейны в Сейшале, Мадейра",
    },
    localPath: "src/assets/images/seixal.webp.asset.json",
    src: seixalAsset.url,
    author: "Vitor Oliveira from Torres Vedras, PORTUGAL",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Piscinas_Naturais_do_Seixal_-_Ilha_da_Madeira_-_Portugal_(6435834747).jpg",
    alt: {
      en: "Natural volcanic pools at Seixal, Madeira",
      de: "Natürliche vulkanische Becken in Seixal, Madeira",
      fr: "Piscines volcaniques naturelles de Seixal, Madère",
      be: "Прыродныя вулканічныя басейны ў Сейшале, Мадэйра",
      uk: "Природні вулканічні басейни в Сейшалі, Мадейра",
      ru: "Природные вулканические бассейны в Сейшале, Мадейра",
    },
  },
  "porto-moniz": {
    id: "porto-moniz",
    slot: {
      en: "Natural volcanic pools at Porto Moniz, Madeira",
      de: "Natürliche vulkanische Becken in Porto Moniz, Madeira",
      fr: "Piscines volcaniques naturelles de Porto Moniz, Madère",
      be: "Прыродныя вулканічныя басейны Порту-Моніш, Мадэйра",
      uk: "Природні вулканічні басейни Порту-Моніш, Мадейра",
      ru: "Природные вулканические бассейны Порту-Мониш, Мадейра",
    },
    localPath: "src/assets/images/porto-moniz.webp.asset.json",
    src: porto_monizAsset.url,
    author: "Ximonic (Simo Räsänen)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Piscinas_Naturais_do_Aqu%C3%A1rio_in_Porto_Moniz,_Madeira,_2023_May.jpg",
    alt: {
      en: "Natural volcanic pools at Porto Moniz, Madeira",
      de: "Natürliche vulkanische Becken in Porto Moniz, Madeira",
      fr: "Piscines volcaniques naturelles de Porto Moniz, Madère",
      be: "Прыродныя вулканічныя басейны Порту-Моніш, Мадэйра",
      uk: "Природні вулканічні басейни Порту-Моніш, Мадейра",
      ru: "Природные вулканические бассейны Порту-Мониш, Мадейра",
    },
  },
  "sao-lourenco": {
    id: "sao-lourenco",
    slot: {
      en: "Volcanic cliffs of Ponta de São Lourenço, Madeira",
      de: "Vulkanklippen der Ponta de São Lourenço, Madeira",
      fr: "Falaises volcaniques de la Ponta de São Lourenço, Madère",
      be: "Вулканічныя скалы Понта-дэ-Сан-Лорэнсу, Мадэйра",
      uk: "Вулканічні скелі Понта-де-Сан-Лоуренсу, Мадейра",
      ru: "Вулканические скалы Понта-де-Сан-Лоренсу, Мадейра",
    },
    localPath: "src/assets/images/sao-lourenco.webp.asset.json",
    src: sao_lourencoAsset.url,
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ponta_de_S%C3%A3o_Louren%C3%A7o,_Madeira,_Portugal,_2019-05-28,_DD_31.jpg",
    alt: {
      en: "Volcanic cliffs of Ponta de São Lourenço, Madeira",
      de: "Vulkanklippen der Ponta de São Lourenço, Madeira",
      fr: "Falaises volcaniques de la Ponta de São Lourenço, Madère",
      be: "Вулканічныя скалы Понта-дэ-Сан-Лорэнсу, Мадэйра",
      uk: "Вулканічні скелі Понта-де-Сан-Лоуренсу, Мадейра",
      ru: "Вулканические скалы Понта-де-Сан-Лоренсу, Мадейра",
    },
  },
  levada: {
    id: "levada",
    slot: {
      en: "Levada dos Tornos with mountain and Atlantic views",
      de: "Levada dos Tornos mit Blick auf Berge und Atlantik",
      fr: "Levada dos Tornos avec vue sur les montagnes et l’Atlantique",
      be: "Левада-душ-Торнуш з відам на горы і Атлантыку",
      uk: "Левада-душ-Торнуш із краєвидом гір та Атлантики",
      ru: "Левада-душ-Торнуш с видом на горы и Атлантику",
    },
    localPath: "src/assets/images/levada.webp.asset.json",
    src: levadaAsset.url,
    author: "Gerda Arendt",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Levada_dos_Tornos,_Madeira,_view_to_Lombo_Urzal,_peaks_clear.jpg",
    alt: {
      en: "Levada dos Tornos with mountain and Atlantic views",
      de: "Levada dos Tornos mit Blick auf Berge und Atlantik",
      fr: "Levada dos Tornos avec vue sur les montagnes et l’Atlantique",
      be: "Левада-душ-Торнуш з відам на горы і Атлантыку",
      uk: "Левада-душ-Торнуш із краєвидом гір та Атлантики",
      ru: "Левада-душ-Торнуш с видом на горы и Атлантику",
    },
  },
  machico: {
    id: "machico",
    slot: {
      en: "Machico bay and town on Madeira",
      de: "Bucht und Stadt Machico auf Madeira",
      fr: "Baie et ville de Machico à Madère",
      be: "Бухта і горад Машыку на Мадэйры",
      uk: "Бухта й місто Машику на Мадейрі",
      ru: "Бухта и город Машику на Мадейре",
    },
    localPath: "src/assets/images/machico.webp.asset.json",
    src: machicoAsset.url,
    author: "muffinn from Worcester, UK",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Madeira_-_Machico_-_view_across_the_bay_on_a_stormy_day_(33192095770).jpg",
    alt: {
      en: "Machico bay and town on Madeira",
      de: "Bucht und Stadt Machico auf Madeira",
      fr: "Baie et ville de Machico à Madère",
      be: "Бухта і горад Машыку на Мадэйры",
      uk: "Бухта й місто Машику на Мадейрі",
      ru: "Бухта и город Машику на Мадейре",
    },
  },
  santana: {
    id: "santana",
    slot: {
      en: "Traditional thatched houses in Santana, Madeira",
      de: "Traditionelle Strohdachhäuser in Santana, Madeira",
      fr: "Maisons traditionnelles au toit de chaume à Santana, Madère",
      be: "Традыцыйныя саламяныя дамы ў Сантане, Мадэйра",
      uk: "Традиційні солом’яні будинки в Сантані, Мадейра",
      ru: "Традиционные соломенные дома в Сантане, Мадейра",
    },
    localPath: "src/assets/images/santana.webp.asset.json",
    src: santanaAsset.url,
    author: "Paul Mannix",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Traditional_thatched_houses_(palheiros),_Santana,_Madeira,_Portugal.jpg",
    alt: {
      en: "Traditional thatched houses in Santana, Madeira",
      de: "Traditionelle Strohdachhäuser in Santana, Madeira",
      fr: "Maisons traditionnelles au toit de chaume à Santana, Madère",
      be: "Традыцыйныя саламяныя дамы ў Сантане, Мадэйра",
      uk: "Традиційні солом’яні будинки в Сантані, Мадейра",
      ru: "Традиционные соломенные дома в Сантане, Мадейра",
    },
  },
  fanal: {
    id: "fanal",
    slot: {
      en: "Ancient laurel trees in Fanal forest, Madeira",
      de: "Uralte Lorbeerbäume im Wald von Fanal, Madeira",
      fr: "Lauriers ancestraux dans la forêt de Fanal, Madère",
      be: "Старажытныя лаўровыя дрэвы ў лесе Фанал, Мадэйра",
      uk: "Стародавні лаврові дерева в лісі Фанал, Мадейра",
      ru: "Древние лавровые деревья в лесу Фанал, Мадейра",
    },
    localPath: "src/assets/images/fanal.webp.asset.json",
    src: fanalAsset.url,
    author: "Jnvalves",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:O_Fanal,_Ilha_da_Madeira,_Portugal.jpg",
    alt: {
      en: "Ancient laurel trees in Fanal forest, Madeira",
      de: "Uralte Lorbeerbäume im Wald von Fanal, Madeira",
      fr: "Lauriers ancestraux dans la forêt de Fanal, Madère",
      be: "Старажытныя лаўровыя дрэвы ў лесе Фанал, Мадэйра",
      uk: "Стародавні лаврові дерева в лісі Фанал, Мадейра",
      ru: "Древние лавровые деревья в лесу Фанал, Мадейра",
    },
  },
  "santa-catarina-interior": {
    id: "santa-catarina-interior",
    slot: {
      en: "Icon of St Spyridon before the altar of the Chapel of Santa Catarina, Funchal",
      de: "Ikone des heiligen Spyridon vor dem Altar der Kapelle Santa Catarina, Funchal",
      fr: "Icône de saint Spyridon devant l’autel de la chapelle Santa Catarina, Funchal",
      be: "Абраз святога Спірыдона перад алтаром капліцы Santa Catarina, Фуншал",
      uk: "Ікона святителя Спиридона перед вівтарем каплиці Santa Catarina, Фуншал",
      ru: "Икона святителя Спиридона перед алтарём часовни Santa Catarina, Фуншал",
    },
    localPath: "src/assets/images/santa-catarina-interior-4x3.webp.asset.json",
    src: santaCatarinaInteriorAsset.url,
    author: "Orthodox parish of St Spyridon, Madeira",
    license: "All rights reserved, used with permission",
    licenseUrl: "",
    sourceUrl: "https://orthodoxmadeira.com/",
    alt: {
      en: "Inside the Chapel of Santa Catarina in Funchal: Orthodox icons on the Baroque altar and the icon of St Spyridon",
      de: "Im Inneren der Kapelle Santa Catarina in Funchal: orthodoxe Ikonen am Barockaltar und die Ikone des heiligen Spyridon",
      fr: "Intérieur de la chapelle Santa Catarina à Funchal : icônes orthodoxes sur l’autel baroque et icône de saint Spyridon",
      be: "Унутры капліцы Santa Catarina ў Фуншале: праваслаўныя абразы на барочным алтары і абраз святога Спірыдона",
      uk: "Усередині каплиці Santa Catarina у Фуншалі: православні ікони на бароковому вівтарі та ікона святителя Спиридона",
      ru: "Внутри часовни Santa Catarina в Фуншале: православные иконы на барочном алтаре и икона святителя Спиридона",
    },
  },
  "santa-catarina-exterior": {
    id: "santa-catarina-exterior",
    slot: {
      en: "Chapel of Santa Catarina in Funchal: porch on red-stone columns and the Cross of the Order of Christ",
      de: "Kapelle Santa Catarina in Funchal: Vorhalle auf Säulen aus rotem Stein und das Kreuz des Christusordens",
      fr: "Chapelle Santa Catarina à Funchal : porche sur colonnes de pierre rouge et croix de l’ordre du Christ",
      be: "Капліца Santa Catarina ў Фуншале: галерэя на калонах з чырвонага каменю і крыж Ордэна Хрыста",
      uk: "Каплиця Santa Catarina у Фуншалі: галерея на колонах із червоного каменю та хрест Ордену Христа",
      ru: "Часовня Santa Catarina в Фуншале: галерея на колоннах из красного камня и крест Ордена Христа",
    },
    localPath: "src/assets/images/santa-catarina-exterior.webp.asset.json",
    src: santaCatarinaExteriorAsset.url,
    author: "Orthodox parish of St Spyridon, Madeira",
    license: "All rights reserved, used with permission",
    licenseUrl: "",
    sourceUrl: "https://orthodoxmadeira.com/",
    alt: {
      en: "Chapel of Santa Catarina in Funchal: white walls, a porch on red-stone columns and the Cross of the Order of Christ on the gable",
      de: "Kapelle Santa Catarina in Funchal: weiße Mauern, eine Vorhalle auf Säulen aus rotem Stein und das Kreuz des Christusordens am Giebel",
      fr: "Chapelle Santa Catarina à Funchal : murs blancs, porche sur colonnes de pierre rouge et croix de l’ordre du Christ sur le pignon",
      be: "Капліца Santa Catarina ў Фуншале: белыя сцены, галерэя на калонах з чырвонага каменю і крыж Ордэна Хрыста на франтоне",
      uk: "Каплиця Santa Catarina у Фуншалі: білі стіни, галерея на колонах із червоного каменю та хрест Ордену Христа на фронтоні",
      ru: "Часовня Santa Catarina в Фуншале: белые стены, галерея на колоннах из красного камня и крест Ордена Христа на фронтоне",
    },
  },
  "camara-de-lobos": {
    id: "camara-de-lobos",
    slot: {
      en: "Fishing boats in the bay of Câmara de Lobos below terraced hillsides",
      de: "Fischerboote in der Bucht von Câmara de Lobos unter terrassierten Hängen",
      fr: "Bateaux de pêche dans la baie de Câmara de Lobos sous des coteaux en terrasses",
      be: "Рыбацкія лодкі ў бухце Câmara de Lobos пад тэрасамі на схілах",
      uk: "Рибальські човни в бухті Câmara de Lobos під терасованими схилами",
      ru: "Рыбацкие лодки в бухте Câmara de Lobos под террасами на склонах",
    },
    localPath: "src/assets/images/camara-de-lobos.webp.asset.json",
    src: camaraDeLobosAsset.url,
    author: "Josep M. Gracia",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:CDL_-_Fishing_boats_in_the_bay_of_C%C3%A2mara_de_Lobos,_Madeira,_2023.jpg",
    alt: {
      en: "Fishing boats in the bay of Câmara de Lobos below terraced hillsides",
      de: "Fischerboote in der Bucht von Câmara de Lobos unter terrassierten Hängen",
      fr: "Bateaux de pêche dans la baie de Câmara de Lobos sous des coteaux en terrasses",
      be: "Рыбацкія лодкі ў бухце Câmara de Lobos пад тэрасамі на схілах",
      uk: "Рибальські човни в бухті Câmara de Lobos під терасованими схилами",
      ru: "Рыбацкие лодки в бухте Câmara de Lobos под террасами на склонах",
    },
  },
  "church-se": {
    id: "church-se",
    slot: {
      en: "Façade of Funchal Cathedral (Sé) with its stone portal and bell tower",
      de: "Fassade der Kathedrale von Funchal (Sé) mit Steinportal und Glockenturm",
      fr: "Façade de la cathédrale de Funchal (Sé) avec son portail de pierre et son clocher",
      be: "Фасад кафедральнага сабора Фуншала (Sé) з каменным парталам і званіцай",
      uk: "Фасад кафедрального собору Фуншала (Sé) з кам’яним порталом і дзвіницею",
      ru: "Фасад кафедрального собора Фуншала (Sé) с каменным порталом и колокольней",
    },
    localPath: "src/assets/images/church-se.webp.asset.json",
    src: churchSeAsset.url,
    author: "Gerda Arendt",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Funchal_Cathedral,_Madeira.jpg",
    alt: {
      en: "Façade of Funchal Cathedral (Sé) with its stone portal and bell tower",
      de: "Fassade der Kathedrale von Funchal (Sé) mit Steinportal und Glockenturm",
      fr: "Façade de la cathédrale de Funchal (Sé) avec son portail de pierre et son clocher",
      be: "Фасад кафедральнага сабора Фуншала (Sé) з каменным парталам і званіцай",
      uk: "Фасад кафедрального собору Фуншала (Sé) з кам’яним порталом і дзвіницею",
      ru: "Фасад кафедрального собора Фуншала (Sé) с каменным порталом и колокольней",
    },
  },
  "church-monte": {
    id: "church-monte",
    slot: {
      en: "The twin towers of the Church of Our Lady of Monte above the trees",
      de: "Die Zwillingstürme der Kirche Nossa Senhora do Monte über den Bäumen",
      fr: "Les tours jumelles de l’église Notre-Dame du Monte au-dessus des arbres",
      be: "Дзве вежы царквы Багародзіцы Монтэ над дрэвамі",
      uk: "Дві вежі церкви Богоматері Монте над деревами",
      ru: "Две башни церкви Богоматери Монте над деревьями",
    },
    localPath: "src/assets/images/church-monte.webp.asset.json",
    src: churchMonteAsset.url,
    author: "Shaun Dunphy",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Igreja_de_Nossa_Senhora_do_Monte_-_Funchal,_Madeira_Island.jpg",
    alt: {
      en: "The twin towers of the Church of Our Lady of Monte above the trees",
      de: "Die Zwillingstürme der Kirche Nossa Senhora do Monte über den Bäumen",
      fr: "Les tours jumelles de l’église Notre-Dame du Monte au-dessus des arbres",
      be: "Дзве вежы царквы Багародзіцы Монтэ над дрэвамі",
      uk: "Дві вежі церкви Богоматері Монте над деревами",
      ru: "Две башни церкви Богоматери Монте над деревьями",
    },
  },
  "church-socorro": {
    id: "church-socorro",
    slot: {
      en: "Socorro Church in Funchal’s old town decorated with festival flags",
      de: "Socorro-Kirche in der Altstadt von Funchal mit Festfahnen geschmückt",
      fr: "Église du Socorro dans la vieille ville de Funchal, décorée de drapeaux de fête",
      be: "Царква Сакору ў старым Фуншале са святочнымі сцяжкамі",
      uk: "Церква Сокору в старому Фуншалі зі святковими прапорцями",
      ru: "Церковь Сокору в старом Фуншале с праздничными флажками",
    },
    localPath: "src/assets/images/church-socorro.webp.asset.json",
    src: churchSocorroAsset.url,
    author: "Hqfngawz (cropped)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Igreja_do_Socorro,_Funchal,_Madeira.jpg",
    alt: {
      en: "Socorro Church in Funchal’s old town decorated with festival flags",
      de: "Socorro-Kirche in der Altstadt von Funchal mit Festfahnen geschmückt",
      fr: "Église du Socorro dans la vieille ville de Funchal, décorée de drapeaux de fête",
      be: "Царква Сакору ў старым Фуншале са святочнымі сцяжкамі",
      uk: "Церква Сокору в старому Фуншалі зі святковими прапорцями",
      ru: "Церковь Сокору в старом Фуншале с праздничными флажками",
    },
  },
  "church-machico-matriz": {
    id: "church-machico-matriz",
    slot: {
      en: "Clock tower of Machico parish church against the green valley slopes",
      de: "Glockenturm der Pfarrkirche von Machico vor den grünen Talhängen",
      fr: "Clocher de l’église paroissiale de Machico devant les pentes vertes de la vallée",
      be: "Гадзіннікавая вежа галоўнай царквы Машыку на фоне зялёных схілаў",
      uk: "Годинникова вежа головної церкви Машику на тлі зелених схилів",
      ru: "Часовая башня главной церкви Машику на фоне зелёных склонов долины",
    },
    localPath: "src/assets/images/church-machico-matriz.webp.asset.json",
    src: churchMachicoMatrizAsset.url,
    author: "Sergey Ashmarin (cropped)",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Machico,_Madeira_-_2013-04-04_-_90144757.jpg",
    alt: {
      en: "Clock tower of Machico parish church against the green valley slopes",
      de: "Glockenturm der Pfarrkirche von Machico vor den grünen Talhängen",
      fr: "Clocher de l’église paroissiale de Machico devant les pentes vertes de la vallée",
      be: "Гадзіннікавая вежа галоўнай царквы Машыку на фоне зялёных схілаў",
      uk: "Годинникова вежа головної церкви Машику на тлі зелених схилів",
      ru: "Часовая башня главной церкви Машику на фоне зелёных склонов долины",
    },
  },
  "church-santa-cruz": {
    id: "church-santa-cruz",
    slot: {
      en: "São Salvador Church in Santa Cruz with its white walls and basalt corners",
      de: "Kirche São Salvador in Santa Cruz mit weißen Mauern und Basaltecken",
      fr: "Église São Salvador à Santa Cruz, aux murs blancs et angles de basalte",
      be: "Царква Сан-Салвадор у Санта-Крушы з белымі сценамі і базальтавымі вугламі",
      uk: "Церква Сан-Салвадор у Санта-Круші з білими стінами й базальтовими кутами",
      ru: "Церковь Сан-Салвадор в Санта-Круше с белыми стенами и базальтовыми углами",
    },
    localPath: "src/assets/images/church-santa-cruz.webp.asset.json",
    src: churchSantaCruzAsset.url,
    author: "PESP/ Wikimedia",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Igreja_Matriz_de_Santa_Cruz,_Madeira_-_2012-09-23_-_DSC00456.jpg",
    alt: {
      en: "São Salvador Church in Santa Cruz with its white walls and basalt corners",
      de: "Kirche São Salvador in Santa Cruz mit weißen Mauern und Basaltecken",
      fr: "Église São Salvador à Santa Cruz, aux murs blancs et angles de basalte",
      be: "Царква Сан-Салвадор у Санта-Крушы з белымі сценамі і базальтавымі вугламі",
      uk: "Церква Сан-Салвадор у Санта-Круші з білими стінами й базальтовими кутами",
      ru: "Церковь Сан-Салвадор в Санта-Круше с белыми стенами и базальтовыми углами",
    },
  },
  "church-camara": {
    id: "church-camara",
    slot: {
      en: "White chapel by the fishing harbour of Câmara de Lobos",
      de: "Weiße Kapelle am Fischerhafen von Câmara de Lobos",
      fr: "Chapelle blanche près du port de pêche de Câmara de Lobos",
      be: "Белая капліца каля рыбацкай гавані Камара-дзі-Лобуш",
      uk: "Біла каплиця біля рибальської гавані Камара-ді-Лобуш",
      ru: "Белая часовня у рыбацкой гавани Камара-ди-Лобуш",
    },
    localPath: "src/assets/images/church-camara.webp.asset.json",
    src: churchCamaraAsset.url,
    author: "Anne and David (Kent, UK)",
    license: "Public Domain Mark 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Madeira_west_of_Funchal._Camara_De_Lobos._Fishing_port._The_Chapel_of_Saint_Sebastian._Read_below._(51859571866).jpg",
    alt: {
      en: "White chapel by the fishing harbour of Câmara de Lobos",
      de: "Weiße Kapelle am Fischerhafen von Câmara de Lobos",
      fr: "Chapelle blanche près du port de pêche de Câmara de Lobos",
      be: "Белая капліца каля рыбацкай гавані Камара-дзі-Лобуш",
      uk: "Біла каплиця біля рибальської гавані Камара-ді-Лобуш",
      ru: "Белая часовня у рыбацкой гавани Камара-ди-Лобуш",
    },
  },
  "church-sao-jorge": {
    id: "church-sao-jorge",
    slot: {
      en: "Gilded carved saint inside the São Jorge parish church",
      de: "Vergoldete geschnitzte Heiligenfigur in der Pfarrkirche von São Jorge",
      fr: "Statue de saint sculptée et dorée dans l’église paroissiale de São Jorge",
      be: "Пазалочаная разьбяная фігура святога ў царкве Сан-Жоржы",
      uk: "Позолочена різьблена фігура святого в церкві Сан-Жоржі",
      ru: "Позолоченная резная фигура святого в церкви Сан-Жоржи",
    },
    localPath: "src/assets/images/church-sao-jorge.webp.asset.json",
    src: churchSaoJorgeAsset.url,
    author: "Ruipa (cropped)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Igrj._S%C3%A3o_Jorge,_Madeira_(50).jpg",
    alt: {
      en: "Gilded carved saint inside the São Jorge parish church",
      de: "Vergoldete geschnitzte Heiligenfigur in der Pfarrkirche von São Jorge",
      fr: "Statue de saint sculptée et dorée dans l’église paroissiale de São Jorge",
      be: "Пазалочаная разьбяная фігура святога ў царкве Сан-Жоржы",
      uk: "Позолочена різьблена фігура святого в церкві Сан-Жоржі",
      ru: "Позолоченная резная фигура святого в церкви Сан-Жоржи",
    },
  },
  "blandys-wine-lodge": {
    id: "blandys-wine-lodge",
    slot: {
      en: "Courtyard of Blandy’s Wine Lodge in Funchal with Madeira wine casks and an old wine press",
      de: "Innenhof von Blandy’s Wine Lodge in Funchal mit Madeiraweinfässern und einer alten Weinpresse",
      fr: "Cour du Blandy’s Wine Lodge à Funchal avec des fûts de vin de Madère et un ancien pressoir",
      be: "Унутраны дворык Blandy’s Wine Lodge у Фуншале з бочкамі мадэры і старым вінным прэсам",
      uk: "Внутрішній дворик Blandy’s Wine Lodge у Фуншалі з бочками мадери та старим винним пресом",
      ru: "Внутренний дворик Blandy’s Wine Lodge в Фуншале с бочками мадеры и старым винным прессом",
    },
    localPath: "src/assets/images/blandys-wine-lodge.webp.asset.json",
    src: blandysWineLodgeAsset.url,
    author: "Palickap",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Funchal,_Blandy%27s_Wine_Lodge_(2).jpg",
    alt: {
      en: "Courtyard of Blandy’s Wine Lodge in Funchal with Madeira wine casks and an old wine press",
      de: "Innenhof von Blandy’s Wine Lodge in Funchal mit Madeiraweinfässern und einer alten Weinpresse",
      fr: "Cour du Blandy’s Wine Lodge à Funchal avec des fûts de vin de Madère et un ancien pressoir",
      be: "Унутраны дворык Blandy’s Wine Lodge у Фуншале з бочкамі мадэры і старым вінным прэсам",
      uk: "Внутрішній дворик Blandy’s Wine Lodge у Фуншалі з бочками мадери та старим винним пресом",
      ru: "Внутренний дворик Blandy’s Wine Lodge в Фуншале с бочками мадеры и старым винным прессом",
    },
  },
  "carnival-funchal": {
    id: "carnival-funchal",
    slot: {
      en: "Carnival float with dancers in gold costumes on Funchal's seafront avenue, spectators behind the barriers",
      de: "Karnevalswagen mit Tänzern in goldenen Kostümen an der Uferstraße von Funchal, Zuschauer hinter den Absperrungen",
      fr: "Char de carnaval avec des danseurs en costumes dorés sur l'avenue du front de mer de Funchal, spectateurs derrière les barrières",
      be: "Карнавальная платформа з танцорамі ў залатых касцюмах на набярэжнай Фуншала, гледачы за агароджамі",
      uk: "Карнавальна платформа з танцюристами в золотих костюмах на набережній Фуншала, глядачі за огорожами",
      ru: "Карнавальная платформа с танцорами в золотых костюмах на набережной Фуншала, зрители за ограждениями",
    },
    localPath: "src/assets/images/carnival-funchal.webp.asset.json",
    src: carnivalFunchalAsset.url,
    author: "Dr. Thomas Liptak",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Funchal,_Cortejo_Aleg%C3%B3rico_de_Carnaval_(2026)_01.jpg",
    alt: {
      en: "Carnival float with dancers in gold costumes on Funchal's seafront avenue, spectators behind the barriers",
      de: "Karnevalswagen mit Tänzern in goldenen Kostümen an der Uferstraße von Funchal, Zuschauer hinter den Absperrungen",
      fr: "Char de carnaval avec des danseurs en costumes dorés sur l'avenue du front de mer de Funchal, spectateurs derrière les barrières",
      be: "Карнавальная платформа з танцорамі ў залатых касцюмах на набярэжнай Фуншала, гледачы за агароджамі",
      uk: "Карнавальна платформа з танцюристами в золотих костюмах на набережній Фуншала, глядачі за огорожами",
      ru: "Карнавальная платформа с танцорами в золотых костюмах на набережной Фуншала, зрители за ограждениями",
    },
  },
  "flower-festival": {
    id: "flower-festival",
    slot: {
      en: "Flower carpet of yellow and orange petals on a Funchal pavement during the Flower Festival",
      de: "Blumenteppich aus gelben und orangefarbenen Blüten auf einem Pflaster in Funchal beim Blumenfest",
      fr: "Tapis de fleurs jaunes et orange sur un pavé de Funchal pendant la Fête de la Fleur",
      be: "Кветкавы дыван з жоўтых і аранжавых пялёсткаў на брукаванцы Фуншала падчас Свята кветак",
      uk: "Квітковий килим із жовтих і помаранчевих пелюсток на бруківці Фуншала під час Свята квітів",
      ru: "Цветочный ковёр из жёлтых и оранжевых лепестков на мостовой Фуншала во время Праздника цветов",
    },
    localPath: "src/assets/images/flower-festival.webp.asset.json",
    src: flowerFestivalAsset.url,
    author: "Paul Mannix",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Flower_decorations_during_the_Flower_Festival,_Funchal,_Maderia,_Portugal.jpg",
    alt: {
      en: "Flower carpet of yellow and orange petals on a Funchal pavement during the Flower Festival",
      de: "Blumenteppich aus gelben und orangefarbenen Blüten auf einem Pflaster in Funchal beim Blumenfest",
      fr: "Tapis de fleurs jaunes et orange sur un pavé de Funchal pendant la Fête de la Fleur",
      be: "Кветкавы дыван з жоўтых і аранжавых пялёсткаў на брукаванцы Фуншала падчас Свята кветак",
      uk: "Квітковий килим із жовтих і помаранчевих пелюсток на бруківці Фуншала під час Свята квітів",
      ru: "Цветочный ковёр из жёлтых и оранжевых лепестков на мостовой Фуншала во время Праздника цветов",
    },
  },
  guindaste: {
    id: "guindaste",
    slot: {
      en: "Ponta do Guindaste and Faial beach on Madeira’s north-east coast",
      de: "Ponta do Guindaste und Strand von Faial an Madeiras Nordostküste",
      fr: "Ponta do Guindaste et plage de Faial sur la côte nord-est de Madère",
      be: "Мыс Гіндаштэ і пляж Фаяла на паўночна-ўсходнім узбярэжжы Мадэйры",
      uk: "Мис Гіндаште й пляж Файяла на північно-східному узбережжі Мадейри",
      ru: "Мыс Гиндаште и пляж Файяла на северо-восточном побережье Мадейры",
    },
    localPath: "src/assets/images/guindaste.webp.asset.json",
    src: guindasteAsset.url,
    author: "Mark (Flickr)",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ponta_do_Guindaste_e_praia_do_Faial_em_2015_(24351851144).jpg",
    alt: {
      en: "Ponta do Guindaste and Faial beach on Madeira’s north-east coast",
      de: "Ponta do Guindaste und Strand von Faial an Madeiras Nordostküste",
      fr: "Ponta do Guindaste et plage de Faial sur la côte nord-est de Madère",
      be: "Мыс Гіндаштэ і пляж Фаяла на паўночна-ўсходнім узбярэжжы Мадэйры",
      uk: "Мис Гіндаште й пляж Файяла на північно-східному узбережжі Мадейри",
      ru: "Мыс Гиндаште и пляж Файяла на северо-восточном побережье Мадейры",
    },
  },
  "cabo-girao": {
    id: "cabo-girao",
    slot: {
      en: "View down from the Cabo Girão skywalk to the ocean and terraced fields at the foot of the cliff",
      de: "Blick vom Skywalk am Cabo Girão hinunter auf den Ozean und die Terrassenfelder am Fuß der Klippe",
      fr: "Vue plongeante depuis le skywalk de Cabo Girão sur l’océan et les champs en terrasses au pied de la falaise",
      be: "Від са скайвока Cabo Girão уніз на акіян і тэрасы ля падножжа скалы",
      uk: "Вид зі скайвоку Cabo Girão вниз на океан і тераси біля підніжжя скелі",
      ru: "Вид со скайвока Cabo Girão вниз на океан и террасы у подножия скалы",
    },
    localPath: "src/assets/images/cabo-girao.webp.asset.json",
    src: caboGiraoAsset.url,
    author: "H. Zell",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:View_from_Miradouro_do_Cabo_Gir%C3%A3o_02.jpg",
    alt: {
      en: "View down from the Cabo Girão skywalk to the ocean and terraced fields at the foot of the cliff",
      de: "Blick vom Skywalk am Cabo Girão hinunter auf den Ozean und die Terrassenfelder am Fuß der Klippe",
      fr: "Vue plongeante depuis le skywalk de Cabo Girão sur l’océan et les champs en terrasses au pied de la falaise",
      be: "Від са скайвока Cabo Girão уніз на акіян і тэрасы ля падножжа скалы",
      uk: "Вид зі скайвоку Cabo Girão вниз на океан і тераси біля підніжжя скелі",
      ru: "Вид со скайвока Cabo Girão вниз на океан и террасы у подножия скалы",
    },
  },
  "vw-t-cross": {
    id: "vw-t-cross",
    slot: {
      en: "Volkswagen T-Cross in the “Your car for the day” block (background removed)",
      de: "Volkswagen T-Cross im Block „Ihr Auto für den Tag“ (Hintergrund entfernt)",
      fr: "Volkswagen T-Cross dans le bloc « Votre voiture pour la journée » (arrière-plan supprimé)",
      be: "Volkswagen T-Cross у блоку «Ваша машына на дзень» (фон выдалены)",
      uk: "Volkswagen T-Cross у блоці «Ваше авто на день» (фон видалено)",
      ru: "Volkswagen T-Cross в блоке «Ваша машина на день» (фон удалён)",
    },
    localPath: "public/assets/vw-t-cross.webp",
    src: "/assets/vw-t-cross.webp",
    author: "M 93",
    license: "CC BY-SA 3.0 DE",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:VW_T-Cross_R-Line_(Facelift)_%E2%80%93_f_11102025.jpg",
    alt: {
      en: "Light blue Volkswagen T-Cross",
      de: "Hellblauer Volkswagen T-Cross",
      fr: "Volkswagen T-Cross bleu clair",
      be: "Блакітны Volkswagen T-Cross",
      uk: "Блакитний Volkswagen T-Cross",
      ru: "Голубой Volkswagen T-Cross",
    },
  },
  "church-santo-da-serra": {
    id: "church-santo-da-serra",
    slot: {
      en: "Church of Santo António da Serra, Madeira",
      de: "Kirche von Santo António da Serra, Madeira",
      fr: "Église de Santo António da Serra, Madère",
      be: "Царква Санту-Антоніу-да-Сера, Мадэйра",
      uk: "Церква Санту-Антоніу-да-Сера, Мадейра",
      ru: "Церковь Санту-Антониу-да-Серра, Мадейра",
    },
    localPath: "public/assets/church-santo-da-serra.webp",
    src: "/assets/church-santo-da-serra.webp",
    author: "H. Zell",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Igreja_de_Santo_Ant%C3%B3nio_da_Serra_-_Madeira_01.jpg",
    alt: {
      en: "Church of Santo António da Serra, Madeira",
      de: "Kirche von Santo António da Serra, Madeira",
      fr: "Église de Santo António da Serra, Madère",
      be: "Царква Санту-Антоніу-да-Сера, Мадэйра",
      uk: "Церква Санту-Антоніу-да-Сера, Мадейра",
      ru: "Церковь Санту-Антониу-да-Серра, Мадейра",
    },
  },
  "church-bom-jesus": {
    id: "church-bom-jesus",
    slot: {
      en: "Senhor Bom Jesus church in Ponta Delgada, Madeira",
      de: "Kirche Senhor Bom Jesus in Ponta Delgada, Madeira",
      fr: "Église Senhor Bom Jesus à Ponta Delgada, Madère",
      be: "Царква Senhor Bom Jesus у Понта-Дэлгада, Мадэйра",
      uk: "Церква Senhor Bom Jesus у Понта-Делгада, Мадейра",
      ru: "Церковь Senhor Bom Jesus в Понта-Делгада, Мадейра",
    },
    localPath: "public/assets/church-bom-jesus.webp",
    src: "/assets/church-bom-jesus.webp",
    author: "Ximonic (Simo Räsänen)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Igreja_do_Bom_Jesus_in_Ponta_Delgada,_S%C3%A3o_Vicente,_Madeira,_2023_May.jpg",
    alt: {
      en: "Senhor Bom Jesus church in Ponta Delgada, Madeira",
      de: "Kirche Senhor Bom Jesus in Ponta Delgada, Madeira",
      fr: "Église Senhor Bom Jesus à Ponta Delgada, Madère",
      be: "Царква Senhor Bom Jesus у Понта-Дэлгада, Мадэйра",
      uk: "Церква Senhor Bom Jesus у Понта-Делгада, Мадейра",
      ru: "Церковь Senhor Bom Jesus в Понта-Делгада, Мадейра",
    },
  },
  "beach-seixal": {
    id: "beach-seixal",
    slot: {
      en: "Black sand beach at Porto do Seixal",
      de: "Schwarzer Sandstrand am Porto do Seixal",
      fr: "Plage de sable noir de Porto do Seixal",
      be: "Пляж з чорным пяском у Порту-ду-Сейшал",
      uk: "Пляж із чорним піском у Порту-ду-Сейшал",
      ru: "Пляж с чёрным песком в Порту-ду-Сейшал",
    },
    localPath: "public/assets/beach-seixal.webp",
    src: "/assets/beach-seixal.webp",
    author: "alljengi",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Praia_do_Porto_do_Seixal_vista_do_acesso_em_2016_(31219820411).jpg",
    alt: {
      en: "Black sand beach at Porto do Seixal",
      de: "Schwarzer Sandstrand am Porto do Seixal",
      fr: "Plage de sable noir de Porto do Seixal",
      be: "Пляж з чорным пяском у Порту-ду-Сейшал",
      uk: "Пляж із чорним піском у Порту-ду-Сейшал",
      ru: "Пляж с чёрным песком в Порту-ду-Сейшал",
    },
  },
  "beach-ponta-do-sol": {
    id: "beach-ponta-do-sol",
    slot: {
      en: "Pebble beach and waterfront of Ponta do Sol",
      de: "Kieselstrand und Uferpromenade von Ponta do Sol",
      fr: "Plage de galets et front de mer de Ponta do Sol",
      be: "Галечны пляж і набярэжная Понта-ду-Сол",
      uk: "Гальковий пляж і набережна Понта-ду-Сол",
      ru: "Галечный пляж и набережная Понта-ду-Сол",
    },
    localPath: "public/assets/beach-ponta-do-sol.webp",
    src: "/assets/beach-ponta-do-sol.webp",
    author: "Allie_Caulfield",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Praia_de_calhau_e_casario_da_Ponta_do_Sol_em_2011_(5544791571).jpg",
    alt: {
      en: "Pebble beach and waterfront of Ponta do Sol",
      de: "Kieselstrand und Uferpromenade von Ponta do Sol",
      fr: "Plage de galets et front de mer de Ponta do Sol",
      be: "Галечны пляж і набярэжная Понта-ду-Сол",
      uk: "Гальковий пляж і набережна Понта-ду-Сол",
      ru: "Галечный пляж и набережная Понта-ду-Сол",
    },
  },
  "beach-prainha": {
    id: "beach-prainha",
    slot: {
      en: "Prainha beach near Caniçal",
      de: "Strand Prainha bei Caniçal",
      fr: "Plage de Prainha près de Caniçal",
      be: "Пляж Прайнья каля Канісала",
      uk: "Пляж Прайнья біля Канісала",
      ru: "Пляж Прайнья у Канисала",
    },
    localPath: "public/assets/beach-prainha.webp",
    src: "/assets/beach-prainha.webp",
    author: "Michael Gaylard from Horsham, UK",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Prainha_Beach_(42402305755).jpg",
    alt: {
      en: "Prainha beach near Caniçal",
      de: "Strand Prainha bei Caniçal",
      fr: "Plage de Prainha près de Caniçal",
      be: "Пляж Прайнья каля Канісала",
      uk: "Пляж Прайнья біля Канісала",
      ru: "Пляж Прайнья у Канисала",
    },
  },
  "beach-reis-magos": {
    id: "beach-reis-magos",
    slot: {
      en: "Reis Magos beach in Caniço",
      de: "Strand Reis Magos in Caniço",
      fr: "Plage de Reis Magos à Caniço",
      be: "Пляж Рэйш-Магуш у Канісу",
      uk: "Пляж Рейш-Магуш у Канісу",
      ru: "Пляж Рейш-Магуш в Канису",
    },
    localPath: "public/assets/beach-reis-magos.webp",
    src: "/assets/beach-reis-magos.webp",
    author: "Vitor Oliveira from Torres Vedras, PORTUGAL",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Praia_dos_Reis_Magos_-_Cani%C3%A7o_-_Portugal_(10816389983).jpg",
    alt: {
      en: "Reis Magos beach in Caniço",
      de: "Strand Reis Magos in Caniço",
      fr: "Plage de Reis Magos à Caniço",
      be: "Пляж Рэйш-Магуш у Канісу",
      uk: "Пляж Рейш-Магуш у Канісу",
      ru: "Пляж Рейш-Магуш в Канису",
    },
  },
  "beach-doca-do-cavacas": {
    id: "beach-doca-do-cavacas",
    slot: {
      en: "Natural pools of Doca do Cavacas, Funchal",
      de: "Naturbecken von Doca do Cavacas, Funchal",
      fr: "Piscines naturelles de Doca do Cavacas, Funchal",
      be: "Прыродныя басейны Дока-ду-Каваш, Фуншал",
      uk: "Природні басейни Дока-ду-Каваш, Фуншал",
      ru: "Природные бассейны Дока-ду-Каваш, Фуншал",
    },
    localPath: "public/assets/beach-doca-do-cavacas.webp",
    src: "/assets/beach-doca-do-cavacas.webp",
    author: "Dr. Thomas Liptak",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Funchal,_Complexo_Balnear_Doca_do_Cavacas.jpg",
    alt: {
      en: "Natural pools of Doca do Cavacas, Funchal",
      de: "Naturbecken von Doca do Cavacas, Funchal",
      fr: "Piscines naturelles de Doca do Cavacas, Funchal",
      be: "Прыродныя басейны Дока-ду-Каваш, Фуншал",
      uk: "Природні басейни Дока-ду-Каваш, Фуншал",
      ru: "Природные бассейны Дока-ду-Каваш, Фуншал",
    },
  },
  "porto-santo-beach": {
    id: "porto-santo-beach",
    slot: {
      en: "Golden sand at Ponta da Calheta beach, Porto Santo",
      de: "Goldener Sand am Strand Ponta da Calheta, Porto Santo",
      fr: "Sable doré de la plage de Ponta da Calheta, Porto Santo",
      be: "Залаты пясок пляжу Понта-да-Калета, Порту-Санту",
      uk: "Золотий пісок пляжу Понта-да-Калета, Порту-Санту",
      ru: "Золотой песок пляжа Понта-да-Калета, Порту-Санту",
    },
    localPath: "public/assets/porto-santo-beach.webp",
    src: "/assets/porto-santo-beach.webp",
    author: "GualdimG",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Praia_da_Ponta_da_Calheta.jpg",
    alt: {
      en: "Golden sand at Ponta da Calheta beach, Porto Santo",
      de: "Goldener Sand am Strand Ponta da Calheta, Porto Santo",
      fr: "Sable doré de la plage de Ponta da Calheta, Porto Santo",
      be: "Залаты пясок пляжу Понта-да-Калета, Порту-Санту",
      uk: "Золотий пісок пляжу Понта-да-Калета, Порту-Санту",
      ru: "Золотой песок пляжа Понта-да-Калета, Порту-Санту",
    },
  },
  "own-curral": {
    id: "own-curral",
    slot: {
      en: "Curral das Freiras village in the valley below Eira do Serrado",
      de: "Das Dorf Curral das Freiras im Tal unterhalb von Eira do Serrado",
      fr: "Le village de Curral das Freiras dans la vallée sous Eira do Serrado",
      be: "Вёска Куррал-даш-Фрэйраш у даліне пад Эйра-ду-Серраду",
      uk: "Селище Куррал-даш-Фрейраш у долині під Ейра-ду-Серраду",
      ru: "Деревня Куррал-даш-Фрейраш в долине под Эйра-ду-Серраду",
    },
    localPath: "public/assets/own/curral-eira-do-serrado.webp",
    src: "/assets/own/curral-eira-do-serrado.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Curral das Freiras village in the valley below Eira do Serrado",
      de: "Das Dorf Curral das Freiras im Tal unterhalb von Eira do Serrado",
      fr: "Le village de Curral das Freiras dans la vallée sous Eira do Serrado",
      be: "Вёска Куррал-даш-Фрэйраш у даліне пад Эйра-ду-Серраду",
      uk: "Селище Куррал-даш-Фрейраш у долині під Ейра-ду-Серраду",
      ru: "Деревня Куррал-даш-Фрейраш в долине под Эйра-ду-Серраду",
    },
  },
  "own-pico-arieiro": {
    id: "own-pico-arieiro",
    slot: {
      en: "Sea of clouds below the rocks of Pico do Arieiro",
      de: "Wolkenmeer unter den Felsen des Pico do Arieiro",
      fr: "Mer de nuages sous les rochers du Pico do Arieiro",
      be: "Мора аблокаў пад скаламі Піку-ду-Арэйру",
      uk: "Море хмар під скелями Піку-ду-Арейру",
      ru: "Море облаков под скалами Пику-ду-Арейру",
    },
    localPath: "public/assets/own/pico-arieiro-clouds.webp",
    src: "/assets/own/pico-arieiro-clouds.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Sea of clouds below the rocks of Pico do Arieiro",
      de: "Wolkenmeer unter den Felsen des Pico do Arieiro",
      fr: "Mer de nuages sous les rochers du Pico do Arieiro",
      be: "Мора аблокаў пад скаламі Піку-ду-Арэйру",
      uk: "Море хмар під скелями Піку-ду-Арейру",
      ru: "Море облаков под скалами Пику-ду-Арейру",
    },
  },
  "own-pico-ruivo": {
    id: "own-pico-ruivo",
    slot: {
      en: "Mountain ridges of central Madeira on the way to Pico Ruivo",
      de: "Bergkämme im Zentrum Madeiras auf dem Weg zum Pico Ruivo",
      fr: "Crêtes du centre de Madère sur le chemin du Pico Ruivo",
      be: "Горныя хрыбты цэнтра Мадэйры на шляху да Піку-Руйву",
      uk: "Гірські хребти центру Мадейри на шляху до Піку-Руйву",
      ru: "Горные хребты центра Мадейры на пути к Пику-Руйву",
    },
    localPath: "public/assets/own/pico-ruivo-trail.webp",
    src: "/assets/own/pico-ruivo-trail.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Mountain ridges of central Madeira on the way to Pico Ruivo",
      de: "Bergkämme im Zentrum Madeiras auf dem Weg zum Pico Ruivo",
      fr: "Crêtes du centre de Madère sur le chemin du Pico Ruivo",
      be: "Горныя хрыбты цэнтра Мадэйры на шляху да Піку-Руйву",
      uk: "Гірські хребти центру Мадейри на шляху до Піку-Руйву",
      ru: "Горные хребты центра Мадейры на пути к Пику-Руйву",
    },
  },
  "own-queimadas": {
    id: "own-queimadas",
    slot: {
      en: "Thatched house at Queimadas forest park, start of the Caldeirão Verde levada",
      de: "Strohgedecktes Haus im Waldpark Queimadas, Start der Levada Caldeirão Verde",
      fr: "Maison au toit de chaume du parc forestier de Queimadas, départ de la levada Caldeirão Verde",
      be: "Дом пад саламяным дахам у лясным парку Кеймадаш, пачатак левады Калдэйран-Вердэ",
      uk: "Будинок під солом’яним дахом у лісовому парку Кеймадаш, початок левади Калдейран-Верде",
      ru: "Дом под соломенной крышей в лесном парке Кеймадаш, начало левады Калдейран-Верде",
    },
    localPath: "public/assets/own/queimadas-house.webp",
    src: "/assets/own/queimadas-house.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Thatched house at Queimadas forest park, start of the Caldeirão Verde levada",
      de: "Strohgedecktes Haus im Waldpark Queimadas, Start der Levada Caldeirão Verde",
      fr: "Maison au toit de chaume du parc forestier de Queimadas, départ de la levada Caldeirão Verde",
      be: "Дом пад саламяным дахам у лясным парку Кеймадаш, пачатак левады Калдэйран-Вердэ",
      uk: "Будинок під солом’яним дахом у лісовому парку Кеймадаш, початок левади Калдейран-Верде",
      ru: "Дом под соломенной крышей в лесном парке Кеймадаш, начало левады Калдейран-Верде",
    },
  },
  "own-risco": {
    id: "own-risco",
    slot: {
      en: "Risco waterfall on the Rabaçal trail",
      de: "Risco-Wasserfall am Wanderweg von Rabaçal",
      fr: "La cascade du Risco sur le sentier de Rabaçal",
      be: "Вадаспад Рыску на сцежцы Рабасала",
      uk: "Водоспад Ріску на стежці Рабасала",
      ru: "Водопад Риску на тропе Рабасала",
    },
    localPath: "public/assets/own/risco-waterfall.webp",
    src: "/assets/own/risco-waterfall.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Risco waterfall on the Rabaçal trail",
      de: "Risco-Wasserfall am Wanderweg von Rabaçal",
      fr: "La cascade du Risco sur le sentier de Rabaçal",
      be: "Вадаспад Рыску на сцежцы Рабасала",
      uk: "Водоспад Ріску на стежці Рабасала",
      ru: "Водопад Риску на тропе Рабасала",
    },
  },
  "own-25-fontes": {
    id: "own-25-fontes",
    slot: {
      en: "Water falling onto the levada on the 25 Fontes trail",
      de: "Wasser fällt auf die Levada am Weg der 25 Fontes",
      fr: "L’eau tombe sur la levada sur le sentier des 25 Fontes",
      be: "Вада падае на леваду на сцежцы 25 крыніц",
      uk: "Вода падає на леваду на стежці 25 джерел",
      ru: "Вода падает на леваду на тропе 25 источников",
    },
    localPath: "public/assets/own/levada-25-fontes.webp",
    src: "/assets/own/levada-25-fontes.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Water falling onto the levada on the 25 Fontes trail",
      de: "Wasser fällt auf die Levada am Weg der 25 Fontes",
      fr: "L’eau tombe sur la levada sur le sentier des 25 Fontes",
      be: "Вада падае на леваду на сцежцы 25 крыніц",
      uk: "Вода падає на леваду на стежці 25 джерел",
      ru: "Вода падает на леваду на тропе 25 источников",
    },
  },
  "own-sao-lourenco-cliffs": {
    id: "own-sao-lourenco-cliffs",
    slot: {
      en: "Red cliffs and sea stacks of Ponta de São Lourenço",
      de: "Rote Klippen und Felsnadeln der Ponta de São Lourenço",
      fr: "Falaises rouges et rochers de la pointe de São Lourenço",
      be: "Чырвоныя скалы і камяні мыса Сан-Лаурэнсу",
      uk: "Червоні скелі та кам’яні стовпи мису Сан-Лоуренсу",
      ru: "Красные скалы и каменные столбы мыса Сан-Лоуренсу",
    },
    localPath: "public/assets/own/sao-lourenco-cliffs.webp",
    src: "/assets/own/sao-lourenco-cliffs.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Red cliffs and sea stacks of Ponta de São Lourenço",
      de: "Rote Klippen und Felsnadeln der Ponta de São Lourenço",
      fr: "Falaises rouges et rochers de la pointe de São Lourenço",
      be: "Чырвоныя скалы і камяні мыса Сан-Лаурэнсу",
      uk: "Червоні скелі та кам’яні стовпи мису Сан-Лоуренсу",
      ru: "Красные скалы и каменные столбы мыса Сан-Лоуренсу",
    },
  },
  "own-sao-lourenco-peninsula": {
    id: "own-sao-lourenco-peninsula",
    slot: {
      en: "The São Lourenço peninsula from a viewpoint above the ocean",
      de: "Die Halbinsel São Lourenço von einem Aussichtspunkt über dem Ozean",
      fr: "La péninsule de São Lourenço depuis un belvédère au-dessus de l’océan",
      be: "Паўвостраў Сан-Лаурэнсу з агляднай пляцоўкі над акіянам",
      uk: "Півострів Сан-Лоуренсу з оглядового майданчика над океаном",
      ru: "Полуостров Сан-Лоуренсу со смотровой над океаном",
    },
    localPath: "public/assets/own/sao-lourenco-peninsula.webp",
    src: "/assets/own/sao-lourenco-peninsula.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "The São Lourenço peninsula from a viewpoint above the ocean",
      de: "Die Halbinsel São Lourenço von einem Aussichtspunkt über dem Ozean",
      fr: "La péninsule de São Lourenço depuis un belvédère au-dessus de l’océan",
      be: "Паўвостраў Сан-Лаурэнсу з агляднай пляцоўкі над акіянам",
      uk: "Півострів Сан-Лоуренсу з оглядового майданчика над океаном",
      ru: "Полуостров Сан-Лоуренсу со смотровой над океаном",
    },
  },
  "own-fanal": {
    id: "own-fanal",
    slot: {
      en: "Ancient laurel trees in the Fanal forest",
      de: "Uralte Lorbeerbäume im Wald von Fanal",
      fr: "Lauriers centenaires de la forêt de Fanal",
      be: "Старыя лаўры ў лесе Фанал",
      uk: "Старі лаври в лісі Фанал",
      ru: "Древние лавры в лесу Фанал",
    },
    localPath: "public/assets/own/fanal-laurels.webp",
    src: "/assets/own/fanal-laurels.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Ancient laurel trees in the Fanal forest",
      de: "Uralte Lorbeerbäume im Wald von Fanal",
      fr: "Lauriers centenaires de la forêt de Fanal",
      be: "Старыя лаўры ў лесе Фанал",
      uk: "Старі лаври в лісі Фанал",
      ru: "Древние лавры в лесу Фанал",
    },
  },
  "own-rum": {
    id: "own-rum",
    slot: {
      en: "Rum barrels at the Engenhos do Norte distillery in Porto da Cruz",
      de: "Rumfässer in der Brennerei Engenhos do Norte in Porto da Cruz",
      fr: "Fûts de rhum à la distillerie Engenhos do Norte de Porto da Cruz",
      be: "Бочкі рому на вінакурні Engenhos do Norte у Порту-да-Круш",
      uk: "Бочки рому на винокурні Engenhos do Norte у Порту-да-Круш",
      ru: "Бочки рома на заводе Engenhos do Norte в Порту-да-Круш",
    },
    localPath: "public/assets/own/rum-barrels.webp",
    src: "/assets/own/rum-barrels.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Rum barrels at the Engenhos do Norte distillery in Porto da Cruz",
      de: "Rumfässer in der Brennerei Engenhos do Norte in Porto da Cruz",
      fr: "Fûts de rhum à la distillerie Engenhos do Norte de Porto da Cruz",
      be: "Бочкі рому на вінакурні Engenhos do Norte у Порту-да-Круш",
      uk: "Бочки рому на винокурні Engenhos do Norte у Порту-да-Круш",
      ru: "Бочки рома на заводе Engenhos do Norte в Порту-да-Круш",
    },
  },
  "own-tornos": {
    id: "own-tornos",
    slot: {
      en: "Stone wall and path along the Levada dos Tornos",
      de: "Steinmauer und Pfad entlang der Levada dos Tornos",
      fr: "Mur de pierre et sentier le long de la Levada dos Tornos",
      be: "Каменная сцяна і сцежка ўздоўж левады Торнуш",
      uk: "Кам’яна стіна і стежка вздовж левади Торнуш",
      ru: "Каменная стенка и тропа вдоль левады Торнуш",
    },
    localPath: "public/assets/own/levada-dos-tornos.webp",
    src: "/assets/own/levada-dos-tornos.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Stone wall and path along the Levada dos Tornos",
      de: "Steinmauer und Pfad entlang der Levada dos Tornos",
      fr: "Mur de pierre et sentier le long de la Levada dos Tornos",
      be: "Каменная сцяна і сцежка ўздоўж левады Торнуш",
      uk: "Кам’яна стіна і стежка вздовж левади Торнуш",
      ru: "Каменная стенка и тропа вдоль левады Торнуш",
    },
  },
  "own-christmas": {
    id: "own-christmas",
    slot: {
      en: "Christmas nativity scene with lights and poinsettias in Madeira",
      de: "Weihnachtskrippe mit Lichtern und Weihnachtssternen auf Madeira",
      fr: "Crèche de Noël illuminée avec des poinsettias à Madère",
      be: "Калядны вяртэп з агнямі і пуансетыямі на Мадэйры",
      uk: "Різдвяний вертеп із вогнями та пуансетіями на Мадейрі",
      ru: "Рождественский вертеп с огнями и пуансеттиями на Мадейре",
    },
    localPath: "public/assets/own/christmas-nativity.webp",
    src: "/assets/own/christmas-nativity.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Christmas nativity scene with lights and poinsettias in Madeira",
      de: "Weihnachtskrippe mit Lichtern und Weihnachtssternen auf Madeira",
      fr: "Crèche de Noël illuminée avec des poinsettias à Madère",
      be: "Калядны вяртэп з агнямі і пуансетыямі на Мадэйры",
      uk: "Різдвяний вертеп із вогнями та пуансетіями на Мадейрі",
      ru: "Рождественский вертеп с огнями и пуансеттиями на Мадейре",
    },
  },
  "own-central-mountains": {
    id: "own-central-mountains",
    slot: {
      en: "Valleys and peaks of central Madeira",
      de: "Täler und Gipfel im Zentrum Madeiras",
      fr: "Vallées et sommets du centre de Madère",
      be: "Даліны і вяршыні цэнтра Мадэйры",
      uk: "Долини й вершини центру Мадейри",
      ru: "Долины и вершины центра Мадейры",
    },
    localPath: "public/assets/own/central-mountains.webp",
    src: "/assets/own/central-mountains.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Valleys and peaks of central Madeira",
      de: "Täler und Gipfel im Zentrum Madeiras",
      fr: "Vallées et sommets du centre de Madère",
      be: "Даліны і вяршыні цэнтра Мадэйры",
      uk: "Долини й вершини центру Мадейри",
      ru: "Долины и вершины центра Мадейры",
    },
  },
  "own-valley-light": {
    id: "own-valley-light",
    slot: {
      en: "Morning light over a mountain valley in Madeira",
      de: "Morgenlicht über einem Bergtal auf Madeira",
      fr: "Lumière du matin sur une vallée de montagne à Madère",
      be: "Ранішняе святло над горнай далінай Мадэйры",
      uk: "Ранкове світло над гірською долиною Мадейри",
      ru: "Утренний свет над горной долиной Мадейры",
    },
    localPath: "public/assets/own/mountain-valley-light.webp",
    src: "/assets/own/mountain-valley-light.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Morning light over a mountain valley in Madeira",
      de: "Morgenlicht über einem Bergtal auf Madeira",
      fr: "Lumière du matin sur une vallée de montagne à Madère",
      be: "Ранішняе святло над горнай далінай Мадэйры",
      uk: "Ранкове світло над гірською долиною Мадейри",
      ru: "Утренний свет над горной долиной Мадейры",
    },
  },
  "own-calheta": {
    id: "own-calheta",
    slot: {
      en: "Calheta beach with golden sand and calm water",
      de: "Strand von Calheta mit goldenem Sand und ruhigem Wasser",
      fr: "La plage de Calheta, sable doré et eau calme",
      be: "Пляж Кальета з залатым пяском і спакойнай вадой",
      uk: "Пляж Кальєта із золотим піском і спокійною водою",
      ru: "Пляж Кальета с золотым песком и спокойной водой",
    },
    localPath: "public/assets/own/calheta-beach.webp",
    src: "/assets/own/calheta-beach.webp",
    author: OWN_AUTHOR,
    license: "",
    licenseUrl: "",
    sourceUrl: "",
    alt: {
      en: "Calheta beach with golden sand and calm water",
      de: "Strand von Calheta mit goldenem Sand und ruhigem Wasser",
      fr: "La plage de Calheta, sable doré et eau calme",
      be: "Пляж Кальета з залатым пяском і спакойнай вадой",
      uk: "Пляж Кальєта із золотим піском і спокійною водою",
      ru: "Пляж Кальета с золотым песком и спокойной водой",
    },
  },
};

export const tourImageIds: Record<string, ImageId> = {
  sunrise: "own-pico-arieiro",
  whales: "cetaceans",
  balcoes: "balcoes",
  "rum-surf": "own-rum",
  wine: "vineyard",
  food: "food",
  "yacht-sunset": "yacht",
  lights: "own-christmas",
  "family-west": "seixal",
  "east-north": "own-sao-lourenco-cliffs",
  "screen-free": "own-tornos",
};

export const productImageIds: ImageId[] = ["pico-arieiro", "seixal", "fanal", "home-coast"];
export const returnImageIds: ImageId[] = [
  "machico",
  "cetaceans",
  "balcoes",
  "santana",
  "pico-arieiro",
  "engenhos",
  "vineyard",
];
export const pageImageIds = {
  silence: "fanal",
  remote: "home-coast",
  guide: "food",
} as const satisfies Record<string, ImageId>;
