import hero from "@/assets/return-hero.jpg";
import ocean from "@/assets/return-ocean.jpg";
import forest from "@/assets/return-forest.jpg";
import culture from "@/assets/return-culture.jpg";
import wild from "@/assets/exp-wild-heart.jpg";
import familyImg from "@/assets/exp-family.jpg";
import first from "@/assets/exp-first-hours.jpg";
import returnImg from "@/assets/exp-return.jpg";
import food from "@/assets/tour-food.jpg";
import yacht from "@/assets/tour-yacht.jpg";
import pools from "@/assets/tour-pools.jpg";
import festival from "@/assets/tour-festival.jpg";

import type { Lang } from "@/lib/i18n/lang";
import { tourEditorial } from "@/lib/tour-editorial";
export { getPartnerActivities } from "@/lib/partner-content";
import { tourImageIds } from "@/lib/image-credits";
import { displayTourPrice } from "@/lib/tour-pricing";

export type MosaicLang = Lang;

export type Category =
  | "all"
  | "ocean"
  | "peaks"
  | "forests"
  | "flavours"
  | "sailing"
  | "festivals"
  | "family"
  | "drive"
  | "quiet";

export const categoryKeys: Category[] = [
  "ocean",
  "peaks",
  "forests",
  "flavours",
  "sailing",
  "festivals",
  "family",
  "drive",
  "quiet",
];

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/sergeevhrg/",
  instagram: "https://www.instagram.com/madeira.mosaic.tours/",
};

type TourText = {
  title: string;
  outcome: string;
  route: string;
  duration: string;
  format: string;
  price: string;
  weather: string;
};

type Tour = {
  id: string;
  image: string;
  accent: "ocean" | "green" | "violet" | "orange" | "terracotta";
  categories: Category[];
  text: Record<MosaicLang, TourText>;
};

export const tours: Tour[] = [
  {
    id: "sunrise",
    image: hero,
    accent: "orange",
    categories: ["peaks", "quiet", "drive"],
    text: {
      en: {
        title: "Sunrise at Pico do Areeiro",
        outcome:
          "You watch the first light rise over a sea of clouds, feel the cold mountain air and keep a morning you cannot repeat anywhere else.",
        route: "Funchal · Pico do Areeiro · central massif viewpoints",
        duration: "5–6 hours (very early start)",
        format: "Private · up to 4 guests",
        price: "Price on request",
        weather: "Cloud, wind or closed trails can move us to another viewpoint the same morning.",
      },
      de: {
        title: "Sonnenaufgang am Pico do Areeiro",
        outcome:
          "Sie sehen das erste Licht über einem Wolkenmeer aufsteigen, spüren die kalte Bergluft und behalten einen Morgen, den es nirgendwo sonst gibt.",
        route: "Funchal · Pico do Areeiro · Aussichtspunkte im Zentralmassiv",
        duration: "5–6 Stunden (sehr früher Start)",
        format: "Privat · bis zu 4 Gäste",
        price: "Preis auf Anfrage",
        weather:
          "Wolken, Wind oder gesperrte Wege können uns am selben Morgen zu einem anderen Aussichtspunkt führen.",
      },
      fr: {
        title: "Lever du soleil au Pico do Areeiro",
        outcome:
          "Vous voyez la première lumière se lever sur une mer de nuages, sentez l’air froid de la montagne et gardez un matin qu’on ne vit nulle part ailleurs.",
        route: "Funchal · Pico do Areeiro · belvédères du massif central",
        duration: "5 à 6 heures (départ très matinal)",
        format: "Privé · jusqu’à 4 personnes",
        price: "Prix sur demande",
        weather:
          "Nuages, vent ou sentiers fermés peuvent nous conduire vers un autre belvédère le matin même.",
      },
      be: {
        title: "Усход сонца на Pico do Areeiro",
        outcome:
          "Вы сустракаеце першае святло над морам аблокаў, адчуваеце халоднае горнае паветра і забіраеце раніцу, якую не паўторыш нідзе.",
        route: "Фуншал · Pico do Areeiro · аглядныя пляцоўкі цэнтральнага масіву",
        duration: "5–6 гадзін (вельмі ранні старт)",
        format: "Прыватна · да 4 гасцей",
        price: "Кошт па запыце",
        weather: "Аблокі, вецер ці зачыненыя сцежкі могуць перанесці нас на іншы пункт агляду.",
      },
      uk: {
        title: "Світанок на Pico do Areeiro",
        outcome:
          "Ви зустрічаєте перше світло над морем хмар, відчуваєте холодне гірське повітря і забираєте ранок, який більше ніде не повториться.",
        route: "Фуншал · Pico do Areeiro · оглядові точки центрального масиву",
        duration: "5–6 годин (дуже ранній старт)",
        format: "Приватно · до 4 гостей",
        price: "Вартість за запитом",
        weather: "Хмари, вітер або закриті стежки можуть перенести нас на іншу оглядову точку.",
      },
      ru: {
        title: "Рассвет на Pico do Areeiro",
        outcome:
          "Вы встречаете первый свет над морем облаков, чувствуете холодный горный воздух и увозите утро, которое больше нигде не повторится.",
        route: "Фуншал · Pico do Areeiro · смотровые центрального массива",
        duration: "5–6 часов (очень ранний старт)",
        format: "Индивидуально · до 4 гостей",
        price: "Цена по запросу",
        weather:
          "Облачность, ветер или закрытые тропы могут перенести нас на другую смотровую площадку.",
      },
    },
  },
  {
    id: "balcoes",
    image: forest,
    accent: "green",
    categories: ["forests", "family", "quiet"],
    text: {
      en: {
        title: "Ribeiro Frio & Vereda dos Balcões",
        outcome:
          "You walk in green shade beside running water and come out to a valley view that makes the whole island feel close.",
        route: "Ribeiro Frio · Vereda dos Balcões · Balcões viewpoint",
        duration: "4–5 hours",
        format: "Private · up to 4 guests · easy walking",
        price: "Price on request",
        weather: "Rain and official trail status decide the walking section that morning.",
      },
      de: {
        title: "Ribeiro Frio & Vereda dos Balcões",
        outcome:
          "Sie gehen im grünen Schatten neben fließendem Wasser und erreichen einen Talblick, der die ganze Insel nah erscheinen lässt.",
        route: "Ribeiro Frio · Vereda dos Balcões · Aussichtspunkt Balcões",
        duration: "4–5 Stunden",
        format: "Privat · bis zu 4 Gäste · leichte Wanderung",
        price: "Preis auf Anfrage",
        weather:
          "Regen und der offizielle Wegstatus bestimmen an diesem Morgen den Wanderabschnitt.",
      },
      fr: {
        title: "Ribeiro Frio & Vereda dos Balcões",
        outcome:
          "Vous marchez à l’ombre verte au bord de l’eau vive et arrivez à une vue sur la vallée qui rend toute l’île proche.",
        route: "Ribeiro Frio · Vereda dos Balcões · belvédère de Balcões",
        duration: "4 à 5 heures",
        format: "Privé · jusqu’à 4 personnes · marche facile",
        price: "Prix sur demande",
        weather:
          "La pluie et le statut officiel du sentier décident de la partie à pied ce matin-là.",
      },
      be: {
        title: "Ribeiro Frio і Vereda dos Balcões",
        outcome:
          "Вы ідзяце ў зялёным цяні ўздоўж вады і выходзіце да віду на даліну, дзе востраў здаецца зусім блізкім.",
        route: "Ribeiro Frio · Vereda dos Balcões · аглядная Balcões",
        duration: "4–5 гадзін",
        format: "Прыватна · да 4 гасцей · лёгкая хада",
        price: "Кошт па запыце",
        weather: "Дождж і афіцыйны статус сцежак вызначаюць пешую частку той раніцай.",
      },
      uk: {
        title: "Ribeiro Frio та Vereda dos Balcões",
        outcome:
          "Ви йдете в зеленій тіні вздовж води і виходите до краєвиду долини, де острів здається зовсім близьким.",
        route: "Ribeiro Frio · Vereda dos Balcões · оглядова Balcões",
        duration: "4–5 годин",
        format: "Приватно · до 4 гостей · легка хода",
        price: "Вартість за запитом",
        weather: "Дощ і офіційний статус стежок визначають пішу частину того ранку.",
      },
      ru: {
        title: "Рибейру-Фриу и Vereda dos Balcões",
        outcome:
          "Вы идёте в зелёной тени вдоль воды и выходите к виду на долину, от которого остров становится совсем близким.",
        route: "Рибейру-Фриу · Vereda dos Balcões · смотровая Balcões",
        duration: "4–5 часов",
        format: "Индивидуально · до 4 гостей · лёгкая прогулка",
        price: "Цена по запросу",
        weather: "Дождь и официальный статус троп определяют пешую часть в это утро.",
      },
    },
  },
  {
    id: "family-west",
    image: pools,
    accent: "ocean",
    categories: ["family", "ocean", "quiet"],
    text: {
      en: {
        title: "Porto Moniz pools & Seixal",
        outcome:
          "Children swim in natural lava pools, everyone stops at waterfalls, and the day ends with black sand and warm ocean light.",
        route: "Porto Moniz natural pools · Seixal volcanic pools · Seixal beach",
        duration: "7–8 hours · comfortable pace",
        format: "Family · up to 4 guests",
        price: "Price on request",
        weather: "Ocean swell can close the pools; we then keep to viewpoints and sheltered bays.",
      },
      de: {
        title: "Pools von Porto Moniz & Seixal",
        outcome:
          "Kinder schwimmen in natürlichen Lavapools, alle halten an Wasserfällen, und der Tag endet mit schwarzem Sand und warmem Licht über dem Ozean.",
        route: "Naturpools von Porto Moniz · Vulkanbecken von Seixal · Strand von Seixal",
        duration: "7–8 Stunden · gemütliches Tempo",
        format: "Familie · bis zu 4 Gäste",
        price: "Preis auf Anfrage",
        weather:
          "Hoher Wellengang kann die Pools schließen; dann bleiben wir bei Aussichtspunkten und geschützten Buchten.",
      },
      fr: {
        title: "Piscines de Porto Moniz & Seixal",
        outcome:
          "Les enfants nagent dans des piscines de lave naturelles, tout le monde s’arrête aux cascades, et la journée se termine sur le sable noir dans la chaude lumière de l’océan.",
        route:
          "Piscines naturelles de Porto Moniz · piscines volcaniques de Seixal · plage de Seixal",
        duration: "7 à 8 heures · rythme tranquille",
        format: "En famille · jusqu’à 4 personnes",
        price: "Prix sur demande",
        weather:
          "La houle peut fermer les piscines ; nous restons alors aux belvédères et dans les baies abritées.",
      },
      be: {
        title: "Басейны Порту-Моніш і Сейшал",
        outcome:
          "Дзеці купаюцца ў лававых басейнах, усе спыняюцца ля вадаспадаў, а дзень заканчваецца чорным пяском і цёплым святлом акіяна.",
        route: "Прыродныя басейны Порту-Моніш · басейны і пляж Сейшала",
        duration: "7–8 гадзін · камфортны тэмп",
        format: "Сям'я · да 4 гасцей",
        price: "Кошт па запыце",
        weather:
          "Моцная хваля можа зачыніць басейны — тады застаемся на відарысах і ў зацішных бухтах.",
      },
      uk: {
        title: "Басейни Порту-Моніш і Сейшал",
        outcome:
          "Діти купаються в лавових басейнах, усі зупиняються біля водоспадів, а день завершується чорним піском і теплим світлом океану.",
        route: "Природні басейни Порту-Моніш · басейни та пляж Сейшала",
        duration: "7–8 годин · комфортний темп",
        format: "Родина · до 4 гостей",
        price: "Вартість за запитом",
        weather:
          "Сильна хвиля може закрити басейни — тоді лишаємось на оглядових точках і в тихих бухтах.",
      },
      ru: {
        title: "Бассейны Порту-Мониш и Сейшал",
        outcome:
          "Дети купаются в природных лавовых бассейнах, все останавливаются у водопадов, а день заканчивается чёрным песком и тёплым светом океана.",
        route: "Природные бассейны Порту-Мониш · бассейны и пляж Сейшала",
        duration: "7–8 часов · комфортный темп",
        format: "Семья · до 4 гостей",
        price: "Цена по запросу",
        weather:
          "Сильная волна может закрыть бассейны — тогда остаёмся на смотровых и в спокойных бухтах.",
      },
    },
  },
  {
    id: "east-north",
    image: first,
    accent: "terracotta",
    categories: ["drive", "peaks", "ocean"],
    text: {
      en: {
        title: "Ponta de São Lourenço, Caniçal & Faial",
        outcome:
          "You cross from dry red cliffs to a green north in one day and remember how many islands fit inside Madeira.",
        route: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
        duration: "8 hours",
        format: "Private · up to 4 guests",
        price: "Price on request",
        weather: "Wind on the peninsula may shorten the walk; the drive and viewpoints stay.",
      },
      de: {
        title: "Ponta de São Lourenço, Caniçal & Faial",
        outcome:
          "Sie wechseln an einem Tag von trockenen roten Klippen in einen grünen Norden und erleben, wie viele Inseln in Madeira stecken.",
        route: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
        duration: "8 Stunden",
        format: "Privat · bis zu 4 Gäste",
        price: "Preis auf Anfrage",
        weather:
          "Wind auf der Halbinsel kann die Wanderung verkürzen; Fahrt und Aussichtspunkte bleiben.",
      },
      fr: {
        title: "Ponta de São Lourenço, Caniçal & Faial",
        outcome:
          "Vous passez en une journée des falaises rouges et sèches à un nord verdoyant, et vous comprenez combien d’îles tiennent dans Madère.",
        route: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
        duration: "8 heures",
        format: "Privé · jusqu’à 4 personnes",
        price: "Prix sur demande",
        weather:
          "Le vent sur la péninsule peut raccourcir la marche ; le trajet et les belvédères restent.",
      },
      be: {
        title: "Ponta de São Lourenço, Caniçal і Faial",
        outcome:
          "За адзін дзень вы пераходзіце ад сухіх чырвоных скал да зялёнай поўначы і разумееце, колькі выспаў змяшчаецца ў Мадэйры.",
        route: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
        duration: "8 гадзін",
        format: "Прыватна · да 4 гасцей",
        price: "Кошт па запыце",
        weather: "Вецер на паўвостраве можа скараціць пешую частку; дарога і відарысы застаюцца.",
      },
      uk: {
        title: "Ponta de São Lourenço, Caniçal та Faial",
        outcome:
          "За один день ви переходите від сухих червоних скель до зеленої півночі й розумієте, скільки островів уміщається в Мадейрі.",
        route: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
        duration: "8 годин",
        format: "Приватно · до 4 гостей",
        price: "Вартість за запитом",
        weather: "Вітер на півострові може скоротити пішу частину; дорога й оглядові лишаються.",
      },
      ru: {
        title: "Понта-де-Сан-Лоренсу, Канисал и Фаял",
        outcome:
          "За один день вы переходите от сухих красных скал к зелёному северу и понимаете, сколько островов помещается в Мадейре.",
        route: "Ponta de São Lourenço · Caniçal · Machico · Porto da Cruz · Faial",
        duration: "8 часов",
        format: "Индивидуально · до 4 гостей",
        price: "Цена по запросу",
        weather: "Ветер на полуострове может сократить пешую часть; дорога и смотровые остаются.",
      },
    },
  },
  {
    id: "lights",
    image: festival,
    accent: "violet",
    categories: ["festivals", "quiet"],
    text: {
      en: {
        title: "Funchal waterfront & festival lights",
        outcome:
          "You see Funchal turn on: illuminated streets, music from the squares and the whole bay glowing beneath you.",
        route:
          "Funchal centre · Funchal waterfront · bay viewpoint (subject to official programme)",
        duration: "3–4 hours, evening",
        format: "Private · up to 4 guests",
        price: "Price on request",
        weather: "Programme follows the official festival and illumination calendar.",
      },
      de: {
        title: "Uferpromenade von Funchal & Festbeleuchtung",
        outcome:
          "Sie sehen Funchal erstrahlen: beleuchtete Straßen, Musik auf den Plätzen und die ganze Bucht, die unter Ihnen leuchtet.",
        route:
          "Zentrum von Funchal · Uferpromenade · Aussichtspunkt über der Bucht (je nach offiziellem Programm)",
        duration: "3–4 Stunden, abends",
        format: "Privat · bis zu 4 Gäste",
        price: "Preis auf Anfrage",
        weather: "Das Programm folgt dem offiziellen Fest- und Beleuchtungskalender.",
      },
      fr: {
        title: "Front de mer de Funchal & illuminations des fêtes",
        outcome:
          "Vous voyez Funchal s’illuminer : rues éclairées, musique sur les places et toute la baie qui brille sous vos yeux.",
        route:
          "Centre de Funchal · front de mer · belvédère sur la baie (selon le programme officiel)",
        duration: "3 à 4 heures, en soirée",
        format: "Privé · jusqu’à 4 personnes",
        price: "Prix sur demande",
        weather: "Le programme suit le calendrier officiel des fêtes et des illuminations.",
      },
      be: {
        title: "Набярэжная Фуншала і святочныя агні",
        outcome:
          "Вы бачыце, як Фуншал запальваецца: асветленыя вуліцы, музыка з плошчаў і ўся бухта, што свеціцца ўнізе.",
        route: "Цэнтр Фуншала · набярэжная · аглядная бухты (паводле афіцыйнай праграмы)",
        duration: "3–4 гадзіны, вечар",
        format: "Прыватна · да 4 гасцей",
        price: "Кошт па запыце",
        weather: "Праграма залежыць ад афіцыйнага календара фестываляў і ілюмінацыі.",
      },
      uk: {
        title: "Набережна Фуншала та святкові вогні",
        outcome:
          "Ви бачите, як Фуншал загоряється: освітлені вулиці, музика з площ і вся бухта, що світиться внизу.",
        route: "Центр Фуншала · набережна · оглядова бухти (за офіційною програмою)",
        duration: "3–4 години, вечір",
        format: "Приватно · до 4 гостей",
        price: "Вартість за запитом",
        weather: "Програма залежить від офіційного календаря фестивалів та ілюмінації.",
      },
      ru: {
        title: "Набережная Фуншала и праздничные огни",
        outcome:
          "Вы видите, как Фуншал загорается: освещённые улицы, музыка с площадей и вся бухта, светящаяся внизу.",
        route: "Центр Фуншала · набережная · смотровая бухты (по официальной программе)",
        duration: "3–4 часа, вечер",
        format: "Индивидуально · до 4 гостей",
        price: "Цена по запросу",
        weather: "Программа зависит от официального календаря фестивалей и иллюминации.",
      },
    },
  },
  {
    id: "rum-surf",
    image: culture,
    accent: "terracotta",
    categories: ["flavours", "drive", "ocean"],
    text: {
      en: {
        title: "Porto da Cruz & Engenhos do Norte",
        outcome:
          "You smell warm sugar cane at a working mill, then stand in Atlantic surf with black cliffs behind you.",
        route:
          "Porto da Cruz · Engenhos do Norte (visit subject to opening) · coast; surf lesson separately by partner",
        duration: "6 hours",
        format: "Private hosting + licensed surf partner",
        price: "Price on request",
        weather: "Surf depends on swell and the partner school's decision.",
      },
      de: {
        title: "Porto da Cruz & Engenhos do Norte",
        outcome:
          "Sie riechen warmes Zuckerrohr in einer arbeitenden Mühle und stehen dann in der Atlantikbrandung, hinter Ihnen schwarze Klippen.",
        route:
          "Porto da Cruz · Engenhos do Norte (Besuch je nach Öffnung) · Küste; Surfstunde separat beim Partner",
        duration: "6 Stunden",
        format: "Private Begleitung + lizenzierter Surfpartner",
        price: "Preis auf Anfrage",
        weather: "Das Surfen hängt vom Wellengang und der Entscheidung der Partnerschule ab.",
      },
      fr: {
        title: "Porto da Cruz & Engenhos do Norte",
        outcome:
          "Vous sentez la canne à sucre chaude dans une distillerie en activité, puis vous voilà dans les vagues de l’Atlantique, falaises noires dans le dos.",
        route:
          "Porto da Cruz · Engenhos do Norte (visite selon ouverture) · côte ; cours de surf à part avec un partenaire",
        duration: "6 heures",
        format: "Accompagnement privé + école de surf partenaire agréée",
        price: "Prix sur demande",
        weather: "Le surf dépend de la houle et de la décision de l’école partenaire.",
      },
      be: {
        title: "Порту-да-Круш і Engenhos do Norte",
        outcome:
          "Вы адчуваеце пах цёплага цукровага трыснягу на дзеючай фабрыцы, а потым стаіце ў атлантычнай хвалі пад чорнымі скаламі.",
        route:
          "Порту-да-Круш · Engenhos do Norte (візіт пры адкрыцці) · узбярэжжа; сёрфінг асобна ў партнёра",
        duration: "6 гадзін",
        format: "Прыватнае суправаджэнне + ліцэнзаваны партнёр па сёрфінгу",
        price: "Кошт па запыце",
        weather: "Сёрфінг залежыць ад хвалі і рашэння партнёрскай школы.",
      },
      uk: {
        title: "Порту-да-Круш та Engenhos do Norte",
        outcome:
          "Ви відчуваєте запах теплої цукрової тростини на діючій фабриці, а потім стоїте в атлантичній хвилі під чорними скелями.",
        route:
          "Порту-да-Круш · Engenhos do Norte (візит за доступності) · узбережжя; серфінг окремо в партнера",
        duration: "6 годин",
        format: "Приватний супровід + ліцензований партнер із серфінгу",
        price: "Вартість за запитом",
        weather: "Серфінг залежить від хвилі та рішення партнерської школи.",
      },
      ru: {
        title: "Порту-да-Круш и Engenhos do Norte",
        outcome:
          "Вы чувствуете запах тёплого сахарного тростника на действующей фабрике, а потом стоите в атлантической волне под чёрными скалами.",
        route:
          "Порту-да-Круш · Engenhos do Norte (посещение при доступности) · побережье; сёрфинг отдельно у партнёра",
        duration: "6 часов",
        format: "Частное сопровождение + лицензированный партнёр по сёрфингу",
        price: "Цена по запросу",
        weather: "Сёрфинг зависит от волны и решения партнёрской школы.",
      },
    },
  },
  {
    id: "whales",
    image: ocean,
    accent: "ocean",
    categories: ["ocean", "family"],
    text: {
      en: {
        title: "Marine wildlife watching from Machico or Caniçal",
        outcome:
          "You meet the ocean as a living space: dolphins beside the hull, seabirds overhead and silence when everyone just watches.",
        route: "Machico or Caniçal departure (partner to confirm) · Atlantic coast",
        duration: "3 hours",
        format: "Partner's boat + Pavel's hosting",
        price: "Price on request",
        weather: "Wildlife encounters are never guaranteed; departures depend on the ocean.",
      },
      de: {
        title: "Meerestierbeobachtung ab Machico oder Caniçal",
        outcome:
          "Sie erleben den Ozean als Lebensraum: Delfine am Rumpf, Seevögel über Ihnen und Stille, wenn alle einfach nur schauen.",
        route: "Abfahrt in Machico oder Caniçal (vom Partner zu bestätigen) · Atlantikküste",
        duration: "3 Stunden",
        format: "Boot des Partners + Begleitung durch Pavel",
        price: "Preis auf Anfrage",
        weather: "Tierbegegnungen sind nie garantiert; Abfahrten hängen vom Ozean ab.",
      },
      fr: {
        title: "Observation de la faune marine depuis Machico ou Caniçal",
        outcome:
          "Vous découvrez l’océan comme un espace vivant : dauphins le long de la coque, oiseaux marins au-dessus et silence quand tout le monde regarde.",
        route: "Départ de Machico ou de Caniçal (à confirmer par le partenaire) · côte atlantique",
        duration: "3 heures",
        format: "Bateau du partenaire + accompagnement de Pavel",
        price: "Prix sur demande",
        weather:
          "Les rencontres avec les animaux ne sont jamais garanties ; les départs dépendent de l’océan.",
      },
      be: {
        title: "Назіранне за марскімі жывёламі з Машыку ці Канісала",
        outcome:
          "Вы сустракаеце акіян як жывую прастору: дэльфіны ля борта, марскія птушкі ўверсе і цішыня, калі ўсе проста глядзяць.",
        route: "Выхад з Машыку ці Канісала (пацвердзіць у партнёра) · Атлантыка",
        duration: "3 гадзіны",
        format: "Судна партнёра + суправаджэнне Паўла",
        price: "Кошт па запыце",
        weather: "Сустрэча з дзікімі жывёламі не гарантуецца; выхад залежыць ад акіяна.",
      },
      uk: {
        title: "Спостереження за морськими тваринами з Машику чи Канісала",
        outcome:
          "Ви зустрічаєте океан як живий простір: дельфіни біля борту, морські птахи вгорі й тиша, коли всі просто дивляться.",
        route: "Вихід із Машику чи Канісала (підтверджує партнер) · Атлантика",
        duration: "3 години",
        format: "Судно партнера + супровід Павла",
        price: "Вартість за запитом",
        weather: "Зустріч із дикими тваринами не гарантується; вихід залежить від океану.",
      },
      ru: {
        title: "Наблюдение за морскими животными из Машику или Канисала",
        outcome:
          "Вы встречаете океан как живое пространство: дельфины у борта, морские птицы наверху и тишина, когда все просто смотрят.",
        route: "Выход из Машику или Канисала (уточнить у партнёра) · Атлантика",
        duration: "3 часа",
        format: "Судно партнёра + сопровождение Павла",
        price: "Цена по запросу",
        weather: "Встреча с дикими животными не гарантируется; выход зависит от океана.",
      },
    },
  },
  {
    id: "yacht-sunset",
    image: yacht,
    accent: "ocean",
    categories: ["sailing", "ocean", "quiet"],
    text: {
      en: {
        title: "Sailing from Funchal towards Cabo Girão",
        outcome:
          "You leave the noise on shore, watch Cabo Girão turn gold and come back with the calmest hour of your trip.",
        route: "Funchal marina · Câmara de Lobos · Cabo Girão (route confirmed by skipper)",
        duration: "3 hours",
        format: "Licensed skipper's small group",
        price: "Price on request",
        weather: "The skipper confirms departure by wind and swell.",
      },
      de: {
        title: "Segeln von Funchal Richtung Cabo Girão",
        outcome:
          "Sie lassen den Lärm an Land, sehen Cabo Girão golden werden und kehren mit der ruhigsten Stunde Ihrer Reise zurück.",
        route: "Marina Funchal · Câmara de Lobos · Cabo Girão (Route vom Skipper bestätigt)",
        duration: "3 Stunden",
        format: "Kleine Gruppe mit lizenziertem Skipper",
        price: "Preis auf Anfrage",
        weather: "Der Skipper bestätigt die Abfahrt je nach Wind und Wellengang.",
      },
      fr: {
        title: "Voile de Funchal vers Cabo Girão",
        outcome:
          "Vous laissez le bruit à terre, voyez Cabo Girão se dorer et revenez avec l’heure la plus paisible de votre voyage.",
        route:
          "Marina de Funchal · Câmara de Lobos · Cabo Girão (itinéraire confirmé par le skipper)",
        duration: "3 heures",
        format: "Petit groupe avec skipper agréé",
        price: "Prix sur demande",
        weather: "Le skipper confirme le départ selon le vent et la houle.",
      },
      be: {
        title: "Ветразны выхад з Фуншала да Cabo Girão",
        outcome:
          "Вы пакідаеце шум на беразе, бачыце, як Кабу-Жырау робіцца залатым, і вяртаецеся з самай спакойнай гадзінай паездкі.",
        route: "Марына Фуншала · Câmara de Lobos · Cabo Girão (маршрут пацвярджае капітан)",
        duration: "3 гадзіны",
        format: "Малая група ліцэнзаванага шкіпера",
        price: "Кошт па запыце",
        weather: "Выхад пацвярджае шкіпер паводле ветру і хвалі.",
      },
      uk: {
        title: "Вітрильний вихід із Фуншала до Cabo Girão",
        outcome:
          "Ви лишаєте шум на березі, бачите, як Кабу-Жирау стає золотим, і повертаєтесь із найспокійнішою годиною поїздки.",
        route: "Марина Фуншала · Câmara de Lobos · Cabo Girão (маршрут підтверджує капітан)",
        duration: "3 години",
        format: "Мала група ліцензованого шкіпера",
        price: "Вартість за запитом",
        weather: "Вихід підтверджує шкіпер за вітром і хвилею.",
      },
      ru: {
        title: "Выход под парусом из Фуншала к Кабу-Жирау",
        outcome:
          "Вы оставляете шум на берегу, видите, как Кабу-Жирау становится золотым, и возвращаетесь с самым спокойным часом поездки.",
        route: "Марина Фуншала · Камара-де-Лобуш · Кабу-Жирау (маршрут подтверждает капитан)",
        duration: "3 часа",
        format: "Малая группа лицензированного шкипера",
        price: "Цена по запросу",
        weather: "Выход подтверждает шкипер по ветру и волне.",
      },
    },
  },
  {
    id: "screen-free",
    image: returnImg,
    accent: "violet",
    categories: ["quiet", "forests", "ocean"],
    text: {
      en: {
        title: "Levada dos Tornos & the Atlantic coast",
        outcome:
          "A deliberate day away from notifications, with a levada, the Atlantic and an unhurried lunch.",
        route: "Levada dos Tornos · Ribeira da Janela coast (subject to trail and weather checks)",
        duration: "5–6 hours",
        format: "Private · up to 4 guests · not a retreat",
        price: "Price on request",
        weather: "The route follows rain, official trail access and ocean conditions.",
      },
      de: {
        title: "Levada dos Tornos & die Atlantikküste",
        outcome:
          "Ein bewusster Tag ohne Benachrichtigungen, mit einer Levada, dem Atlantik und einem gemütlichen Mittagessen.",
        route: "Levada dos Tornos · Küste von Ribeira da Janela (je nach Weg- und Wetterprüfung)",
        duration: "5–6 Stunden",
        format: "Privat · bis zu 4 Gäste · kein Retreat",
        price: "Preis auf Anfrage",
        weather: "Die Route richtet sich nach Regen, offiziellem Wegzugang und Meeresbedingungen.",
      },
      fr: {
        title: "Levada dos Tornos & côte atlantique",
        outcome:
          "Une journée choisie loin des notifications, avec une levada, l’Atlantique et un déjeuner sans hâte.",
        route:
          "Levada dos Tornos · côte de Ribeira da Janela (selon vérification du sentier et de la météo)",
        duration: "5 à 6 heures",
        format: "Privé · jusqu’à 4 personnes · pas une retraite",
        price: "Prix sur demande",
        weather: "L’itinéraire suit la pluie, l’accès officiel aux sentiers et l’état de l’océan.",
      },
      be: {
        title: "Левада-душ-Торнуш і ўзбярэжжа Атлантыкі",
        outcome: "Свядомы дзень без апавяшчэнняў: левада, Атлантыка і нетаропкі абед.",
        route: "Левада-душ-Торнуш · бераг Рыбейра-да-Жанела (пасля праверкі сцежкі і надвор’я)",
        duration: "5–6 гадзін",
        format: "Прыватна · да 4 гасцей · не рэтрыт",
        price: "Кошт па запыце",
        weather: "Маршрут залежыць ад дажджу, доступу да сцежак і стану акіяна.",
      },
      uk: {
        title: "Левада-душ-Торнуш та атлантичне узбережжя",
        outcome: "Свідомий день без сповіщень: левада, Атлантика й неквапливий обід.",
        route: "Левада-душ-Торнуш · берег Рібейра-да-Жанела (після перевірки стежки й погоди)",
        duration: "5–6 годин",
        format: "Приватно · до 4 гостей · не ретрит",
        price: "Вартість за запитом",
        weather: "Маршрут залежить від дощу, доступу до стежок і стану океану.",
      },
      ru: {
        title: "Левада-душ-Торнуш и атлантическое побережье",
        outcome: "Осознанный день без уведомлений: левада, Атлантика и неспешный обед.",
        route: "Левада-душ-Торнуш · берег Рибейра-да-Жанела (после проверки тропы и погоды)",
        duration: "5–6 часов",
        format: "Индивидуально · до 4 гостей · не ретрит",
        price: "Цена по запросу",
        weather: "Маршрут зависит от дождя, доступа к тропам и состояния океана.",
      },
    },
  },
  {
    id: "wine",
    image: wild,
    accent: "violet",
    categories: ["flavours", "quiet", "drive"],
    text: {
      en: {
        title: "Wine tour: Quinta do Barbusano, São Vicente & Seixal",
        outcome:
          "You stand in a vineyard above the Atlantic and understand why this wine tastes of wind, volcanic soil and patience.",
        route:
          "São Vicente · Quinta do Barbusano vineyard (by confirmation) · north coast · Seixal",
        duration: "6–7 hours",
        format: "Private · up to 4 guests",
        price: "Price on request",
        weather: "Vineyard and cellar visits require confirmation from the producer.",
      },
      de: {
        title: "Weintour: Quinta do Barbusano, São Vicente & Seixal",
        outcome:
          "Sie stehen in einem Weinberg über dem Atlantik und verstehen, warum dieser Wein nach Wind, Vulkanboden und Geduld schmeckt.",
        route: "São Vicente · Weinberg Quinta do Barbusano (nach Bestätigung) · Nordküste · Seixal",
        duration: "6–7 Stunden",
        format: "Privat · bis zu 4 Gäste",
        price: "Preis auf Anfrage",
        weather: "Besuche in Weinberg und Keller müssen vom Erzeuger bestätigt werden.",
      },
      fr: {
        title: "Route des vins : Quinta do Barbusano, São Vicente & Seixal",
        outcome:
          "Vous êtes dans une vigne au-dessus de l’Atlantique et comprenez pourquoi ce vin a le goût du vent, du sol volcanique et de la patience.",
        route:
          "São Vicente · vignoble de la Quinta do Barbusano (sur confirmation) · côte nord · Seixal",
        duration: "6 à 7 heures",
        format: "Privé · jusqu’à 4 personnes",
        price: "Prix sur demande",
        weather: "Les visites du vignoble et du chai doivent être confirmées par le producteur.",
      },
      be: {
        title: "Вінны тур: Quinta do Barbusano, São Vicente і Seixal",
        outcome:
          "Вы стаіце ў вінаградніку над Атлантыкай і разумееце, чаму гэтае віно мае смак ветру, вулканічнай глебы і цярпення.",
        route:
          "São Vicente · вінаграднікі Quinta do Barbusano (пры пацвярджэнні) · паўночны бераг · Seixal",
        duration: "6–7 гадзін",
        format: "Прыватна · да 4 гасцей",
        price: "Кошт па запыце",
        weather: "Наведванне вінаградніка і склепа патрабуе пацвярджэння вытворцы.",
      },
      uk: {
        title: "Винний тур: Quinta do Barbusano, São Vicente та Seixal",
        outcome:
          "Ви стоїте у винограднику над Атлантикою і розумієте, чому це вино має смак вітру, вулканічного ґрунту й терпіння.",
        route:
          "São Vicente · виноградники Quinta do Barbusano (за підтвердженням) · північне узбережжя · Seixal",
        duration: "6–7 годин",
        format: "Приватно · до 4 гостей",
        price: "Вартість за запитом",
        weather: "Відвідування виноградника й льоху потребує підтвердження виробника.",
      },
      ru: {
        title: "Винный тур: Quinta do Barbusano, São Vicente и Seixal",
        outcome:
          "Вы стоите в винограднике над океаном и понимаете, почему это вино имеет вкус ветра, вулканической почвы и терпения.",
        route:
          "São Vicente · виноградники Quinta do Barbusano (после подтверждения) · северное побережье · Seixal",
        duration: "6–7 часов",
        format: "Индивидуально · до 4 гостей",
        price: "Цена по запросу",
        weather: "Посещение виноградника и погреба требует подтверждения производителя.",
      },
    },
  },
  {
    id: "food",
    image: food,
    accent: "orange",
    categories: ["flavours", "family"],
    text: {
      en: {
        title: "Mercado dos Lavradores & Funchal food stops",
        outcome:
          "You taste the island rather than read about it: espada with banana, espetada, bolo do caco and fruit you have never seen before.",
        route: "Mercado dos Lavradores · Funchal food stops selected after confirmation",
        duration: "4 hours",
        format: "Private · up to 4 guests",
        price: "Price on request",
        weather: "Market days and tavern hours shape the order of stops.",
      },
      de: {
        title: "Mercado dos Lavradores & kulinarische Stopps in Funchal",
        outcome:
          "Sie schmecken die Insel, statt über sie zu lesen: Espada mit Banane, Espetada, Bolo do Caco und Früchte, die Sie noch nie gesehen haben.",
        route: "Mercado dos Lavradores · kulinarische Stopps in Funchal nach Bestätigung",
        duration: "4 Stunden",
        format: "Privat · bis zu 4 Gäste",
        price: "Preis auf Anfrage",
        weather: "Markttage und Öffnungszeiten der Tavernen bestimmen die Reihenfolge der Stopps.",
      },
      fr: {
        title: "Mercado dos Lavradores & dégustations à Funchal",
        outcome:
          "Vous goûtez l’île au lieu de lire à son sujet : espada à la banane, espetada, bolo do caco et des fruits que vous n’avez jamais vus.",
        route: "Mercado dos Lavradores · haltes gourmandes à Funchal choisies après confirmation",
        duration: "4 heures",
        format: "Privé · jusqu’à 4 personnes",
        price: "Prix sur demande",
        weather: "Les jours de marché et les horaires des tavernes déterminent l’ordre des haltes.",
      },
      be: {
        title: "Mercado dos Lavradores і гастранамічныя прыпынкі Фуншала",
        outcome:
          "Вы куштуеце востраў, а не чытаеце пра яго: эшпада з бананам, эшпетада, бола-ду-каку і садавіна, якой вы не бачылі раней.",
        route: "Mercado dos Lavradores · гастранамічныя прыпынкі Фуншала пасля ўзгаднення",
        duration: "4 гадзіны",
        format: "Прыватна · да 4 гасцей",
        price: "Кошт па запыце",
        weather: "Дні рынку і гадзіны працы таверны вызначаюць парадак прыпынкаў.",
      },
      uk: {
        title: "Mercado dos Lavradores і гастрономічні зупинки Фуншала",
        outcome:
          "Ви куштуєте острів, а не читаєте про нього: ешпада з бананом, ешпетада, боло-ду-каку і фрукти, яких ви не бачили раніше.",
        route: "Mercado dos Lavradores · гастрономічні зупинки Фуншала після узгодження",
        duration: "4 години",
        format: "Приватно · до 4 гостей",
        price: "Вартість за запитом",
        weather: "Дні ринку та години таверни визначають порядок зупинок.",
      },
      ru: {
        title: "Mercado dos Lavradores и гастрономические остановки Фуншала",
        outcome:
          "Вы пробуете остров, а не читаете о нём: эшпада с бананом, эшпетада, боло-ду-каку и фрукты, которых вы раньше не видели.",
        route: "Mercado dos Lavradores · гастрономические остановки Фуншала после согласования",
        duration: "4 часа",
        format: "Индивидуально · до 4 гостей",
        price: "Цена по запросу",
        weather: "Дни рынка и часы работы таверны определяют порядок остановок.",
      },
    },
  },
];

export function getTours(lang: MosaicLang) {
  return tours.map((tour) => ({
    ...tour,
    ...tour.text[lang],
    ...tourEditorial[tour.id as keyof typeof tourEditorial][lang],
    price: displayTourPrice(tour.id, lang),
    photo: tourImageIds[tour.id] ?? "home-coast",
  }));
}

export const productImages = { day: first, family: familyImg, silence: forest, remote: ocean };

export const mosaicContent: Record<
  MosaicLang,
  {
    nav: string[];
    heroSub: string;
    heroTitle: string;
    heroText: string;
    toursCta: string;
    journeyCta: string;
    productsLabel: string;
    productsTitle: string;
    products: { title: string; body: string; link: string }[];
    exploreLabel: string;
    exploreTitle: string;
    all: string;
    categories: string[];
    found: string;
    reset: string;
    catalogLabel: string;
    catalogTitle: string;
    catalogIntro: string;
    details: string;
    outcomeLabel: string;
    routeLabel: string;
    duration: string;
    format: string;
    weather: string;
    included: string;
    includedText: string;
    excluded: string;
    excludedText: string;
    inquiry: string;
    empty: string;
    partnersLabel: string;
    partnersTitle: string;
    partnersPrice: string;
    guideLabel: string;
    guideTitle: string;
    guideText: string;
    guideLink: string;
    aboutLabel: string;
    aboutTitle: string;
    aboutText: string[];
    aboutPoints: string[];
    formTitle: string;
    formText: string;
    formBadge: string;
    name: string;
    contact: string;
    note: string;
    send: string;
    success: string;
    successBody: string;
    footer: string;
    footerNote: string;
  }
> = {
  en: {
    nav: ["Tours", "Journeys", "Guide", "About Pavel"],
    heroSub: "English-speaking local host · private itinerary",
    heroTitle: "Private Madeira tours for 1–4 guests",
    heroText:
      "Pico do Areeiro at sunrise, Funchal, Fanal, Seixal and Porto Moniz. Pavel will help you choose a route for your group and personally confirm the trip details.",
    toursCta: "Choose your tour",
    journeyCta: "Message Pavel",
    productsLabel: "Four ways to travel",
    productsTitle: "Pick the format first, the route second",
    products: [
      {
        title: "Day tours",
        body: "Single days across the island: ocean, peaks, forests, flavours and festivals, for up to four guests.",
        link: "See the catalogue",
      },
      {
        title: "Family journey: Return to What Matters",
        body: "Seven days for a family or a couple, with shared routes and a journey book you take home.",
        link: "Open the 7-day journey",
      },
      {
        title: "Spiritual retreat: Week of Silence",
        body: "A quiet seven-day programme with a clear rhythm, time outdoors and space for personal reflection.",
        link: "Open the retreat",
      },
      {
        title: "Remote Work & Concierge Madeira",
        body: "Live and work on the island: housing, internet, work spots, networking and practical help.",
        link: "Open remote work",
      },
    ],
    exploreLabel: "What would you like to see?",
    exploreTitle: "What will your Madeira feel like?",
    all: "All tours",
    categories: [
      "Ocean & Wildlife",
      "Peaks & Clouds",
      "Forests & Levadas",
      "Gastronomy & Flavours",
      "Sailing & Sunset",
      "Festivals & Fireworks",
      "Family & Kids",
      "Drive & Adventure",
      "Quiet Corners",
    ],
    found: "tours found",
    reset: "Show all tours",
    catalogLabel: "Tour catalogue",
    catalogTitle: "Private Madeira tours",
    catalogIntro:
      "Mountains, ocean, forest or Funchal — start with what you would most like to see. Pavel will reply personally and shape the route for your group.",
    details: "Details",
    outcomeLabel: "What you take home",
    routeLabel: "Route",
    duration: "Duration",
    format: "Format",
    weather: "Weather & access",
    included: "Included",
    includedText:
      "Personal route planning, Pavel's hosting and a child seat free of charge when requested in advance.",
    excluded: "Add to your day",
    excludedText:
      "Pavel can help you choose cafés, tastings and ticketed visits when you discuss the route.",
    inquiry: "Send inquiry",
    empty: "No tours in this category yet.",
    partnersLabel: "Partner activities",
    partnersTitle: "Extra experiences with specialist partners",
    partnersPrice:
      "Price on request — depends on dates, duration, group size and experience level.",
    guideLabel: "Madeira guide",
    guideTitle: "Beaches, food, traditions and festivals",
    guideText:
      "A practical island guide: where to swim, what to eat, which traditions are still alive and when the festivals happen.",
    guideLink: "Open the guide",
    aboutLabel: "About Pavel",
    aboutTitle: "Pavel Sergeev",
    aboutText: [
      "Pavel lives on Madeira and creates private routes himself, shaping each day around the weather and the people who came.",
      "Years of work in HR and international technology companies stand behind that: attention to people, detail and a well-organised day.",
      "Languages: Russian, Belarusian, English, French, Portuguese; understands Ukrainian.",
    ],
    aboutPoints: ["RU · BE · EN · FR · PT", "Up to 4 guests", "Weather-led routes"],
    formTitle: "Request a route",
    formText:
      "Share what you would like to see. Pavel will reply personally and help shape the route.",
    formBadge: "Route enquiry",
    name: "Your name",
    contact: "Email, WhatsApp or Telegram",
    note: "Which tour and dates interest you?",
    send: "Send inquiry",
    success: "Inquiry noted in the prototype",
    successBody: "Nothing was sent: this is a visual form only.",
    footer: "Madeira Mosaic · Private tours and journeys across Madeira",
    footerNote: "Pavel replies personally",
  },
  de: {
    nav: ["Touren", "Reisen", "Reiseführer", "Über Pavel"],
    heroSub: "Englischsprachiger Guide vor Ort · Tour auf Englisch",
    heroTitle: "Private Touren auf Madeira für 1–4 Gäste",
    heroText:
      "Sonnenaufgang am Pico do Areeiro, Funchal, Fanal, Seixal und Porto Moniz. Pavel hilft Ihnen, eine Route für Ihre Gruppe zu wählen, und stimmt die Details persönlich ab. Die Tour findet auf Englisch statt.",
    toursCta: "Tour wählen",
    journeyCta: "Pavel schreiben",
    productsLabel: "Vier Arten zu reisen",
    productsTitle: "Erst das Format wählen, dann die Route",
    products: [
      {
        title: "Tagestouren",
        body: "Einzelne Tage auf der ganzen Insel: Ozean, Gipfel, Wälder, Genuss und Feste, für bis zu vier Gäste.",
        link: "Katalog ansehen",
      },
      {
        title: "Familienreise: Zurück zum Wesentlichen",
        body: "Sieben Tage für eine Familie oder ein Paar, mit gemeinsamen Routen und einem Reisebuch zum Mitnehmen.",
        link: "Die 7-tägige Reise öffnen",
      },
      {
        title: "Spirituelles Retreat: Woche der Stille",
        body: "Ein ruhiges siebentägiges Programm mit klarem Rhythmus, Zeit in der Natur und Raum für persönliche Besinnung.",
        link: "Das Retreat öffnen",
      },
      {
        title: "Remote Work & Concierge Madeira",
        body: "Auf der Insel leben und arbeiten: Wohnung, Internet, Arbeitsplätze, Netzwerk und praktische Hilfe.",
        link: "Remote Work öffnen",
      },
    ],
    exploreLabel: "Was möchten Sie sehen?",
    exploreTitle: "Wie soll sich Ihr Madeira anfühlen?",
    all: "Alle Touren",
    categories: [
      "Ozean & Tierwelt",
      "Gipfel & Wolken",
      "Wälder & Levadas",
      "Gastronomie & Genuss",
      "Segeln & Sonnenuntergang",
      "Feste & Feuerwerk",
      "Familie & Kinder",
      "Fahrt & Abenteuer",
      "Stille Orte",
    ],
    found: "Touren gefunden",
    reset: "Alle Touren anzeigen",
    catalogLabel: "Tourenkatalog",
    catalogTitle: "Private Touren auf Madeira",
    catalogIntro:
      "Berge, Ozean, Wald oder Funchal — beginnen Sie mit dem, was Sie am liebsten sehen möchten. Pavel antwortet persönlich und gestaltet die Route für Ihre Gruppe.",
    details: "Details",
    outcomeLabel: "Was Sie mitnehmen",
    routeLabel: "Route",
    duration: "Dauer",
    format: "Format",
    weather: "Wetter & Zugang",
    included: "Inklusive",
    includedText:
      "Persönliche Routenplanung, Pavels Begleitung und auf Wunsch ein kostenloser Kindersitz bei Anmeldung im Voraus.",
    excluded: "Für Ihren Tag dazubuchen",
    excludedText:
      "Pavel hilft Ihnen bei der Wahl von Cafés, Verkostungen und Besuchen mit Eintritt, wenn Sie die Route besprechen.",
    inquiry: "Anfrage senden",
    empty: "In dieser Kategorie gibt es noch keine Touren.",
    partnersLabel: "Partneraktivitäten",
    partnersTitle: "Zusätzliche Erlebnisse mit spezialisierten Partnern",
    partnersPrice: "Preis auf Anfrage — abhängig von Datum, Dauer, Gruppengröße und Erfahrung.",
    guideLabel: "Madeira-Reiseführer",
    guideTitle: "Strände, Essen, Traditionen und Feste",
    guideText:
      "Ein praktischer Inselführer: wo man baden kann, was man isst, welche Traditionen lebendig sind und wann die Feste stattfinden.",
    guideLink: "Reiseführer öffnen",
    aboutLabel: "Über Pavel",
    aboutTitle: "Pavel Sergeev",
    aboutText: [
      "Pavel lebt auf Madeira und gestaltet private Routen selbst — jeden Tag passend zum Wetter und zu den Menschen, die gekommen sind.",
      "Dahinter stehen Jahre in der Personalarbeit und in internationalen Technologieunternehmen: Aufmerksamkeit für Menschen, Details und einen gut organisierten Tag.",
      "Sprachen: Russisch, Belarussisch, Englisch, Französisch, Portugiesisch; versteht Ukrainisch. Deutschsprachige Gäste begleitet er auf Englisch.",
    ],
    aboutPoints: ["Tour auf Englisch", "Bis zu 4 Gäste", "Routen nach Wetterlage"],
    formTitle: "Route anfragen",
    formText:
      "Erzählen Sie, was Sie sehen möchten. Pavel antwortet persönlich und hilft bei der Route.",
    formBadge: "Routenanfrage",
    name: "Ihr Name",
    contact: "E-Mail, WhatsApp oder Telegram",
    note: "Welche Tour und welche Daten interessieren Sie?",
    send: "Anfrage senden",
    success: "Anfrage im Prototyp notiert",
    successBody: "Es wurde nichts gesendet: Dies ist nur ein visuelles Formular.",
    footer: "Madeira Mosaic · Private Touren und Reisen auf Madeira",
    footerNote: "Pavel antwortet persönlich",
  },
  fr: {
    nav: ["Excursions", "Voyages", "Guide", "À propos de Pavel"],
    heroSub: "Guide local · excursion en anglais · itinéraire privé",
    heroTitle: "Excursions privées à Madère pour 1 à 4 personnes",
    heroText:
      "Lever du soleil au Pico do Areeiro, Funchal, Fanal, Seixal et Porto Moniz. Pavel vous aide à choisir un itinéraire pour votre groupe et règle personnellement les détails. L’excursion se fait en anglais.",
    toursCta: "Choisir une excursion",
    journeyCta: "Écrire à Pavel",
    productsLabel: "Quatre façons de voyager",
    productsTitle: "Choisissez d’abord le format, puis l’itinéraire",
    products: [
      {
        title: "Excursions à la journée",
        body: "Des journées à travers toute l’île : océan, sommets, forêts, saveurs et fêtes, jusqu’à quatre personnes.",
        link: "Voir le catalogue",
      },
      {
        title: "Voyage en famille : Revenir à l’essentiel",
        body: "Sept jours pour une famille ou un couple, avec des itinéraires partagés et un carnet de voyage à rapporter.",
        link: "Découvrir le voyage de 7 jours",
      },
      {
        title: "Retraite spirituelle : Semaine du silence",
        body: "Un programme calme de sept jours, au rythme clair, avec du temps dehors et de l’espace pour la réflexion personnelle.",
        link: "Découvrir la retraite",
      },
      {
        title: "Télétravail & conciergerie à Madère",
        body: "Vivre et travailler sur l’île : logement, internet, espaces de travail, réseau et aide pratique.",
        link: "Découvrir le télétravail",
      },
    ],
    exploreLabel: "Que souhaitez-vous voir ?",
    exploreTitle: "À quoi ressemblera votre Madère ?",
    all: "Toutes les excursions",
    categories: [
      "Océan & faune",
      "Sommets & nuages",
      "Forêts & levadas",
      "Gastronomie & saveurs",
      "Voile & coucher de soleil",
      "Fêtes & feux d’artifice",
      "Famille & enfants",
      "Route & aventure",
      "Coins tranquilles",
    ],
    found: "excursions trouvées",
    reset: "Afficher toutes les excursions",
    catalogLabel: "Catalogue des excursions",
    catalogTitle: "Excursions privées à Madère",
    catalogIntro:
      "Montagne, océan, forêt ou Funchal — commencez par ce que vous avez le plus envie de voir. Pavel vous répond personnellement et adapte l’itinéraire à votre groupe.",
    details: "Détails",
    outcomeLabel: "Ce que vous en retirez",
    routeLabel: "Itinéraire",
    duration: "Durée",
    format: "Format",
    weather: "Météo & accès",
    included: "Inclus",
    includedText:
      "Itinéraire personnalisé, accompagnement de Pavel et siège enfant gratuit sur demande préalable.",
    excluded: "À ajouter à votre journée",
    excludedText:
      "Pavel peut vous aider à choisir cafés, dégustations et visites payantes lorsque vous discutez de l’itinéraire.",
    inquiry: "Envoyer une demande",
    empty: "Pas encore d’excursions dans cette catégorie.",
    partnersLabel: "Activités partenaires",
    partnersTitle: "Expériences supplémentaires avec des partenaires spécialisés",
    partnersPrice:
      "Prix sur demande — selon les dates, la durée, la taille du groupe et le niveau d’expérience.",
    guideLabel: "Guide de Madère",
    guideTitle: "Plages, cuisine, traditions et fêtes",
    guideText:
      "Un guide pratique de l’île : où se baigner, que manger, quelles traditions sont encore vivantes et quand ont lieu les fêtes.",
    guideLink: "Ouvrir le guide",
    aboutLabel: "À propos de Pavel",
    aboutTitle: "Pavel Sergeev",
    aboutText: [
      "Pavel vit à Madère et conçoit lui-même des itinéraires privés, en adaptant chaque journée à la météo et aux personnes venues.",
      "Derrière cela, des années dans les ressources humaines et dans des entreprises technologiques internationales : de l’attention aux personnes, aux détails et à une journée bien organisée.",
      "Langues : anglais, russe, biélorusse, portugais, français ; comprend l’ukrainien. Les excursions se déroulent en anglais.",
    ],
    aboutPoints: ["Excursion en anglais", "Jusqu’à 4 personnes", "Itinéraires selon la météo"],
    formTitle: "Demander un itinéraire",
    formText:
      "Dites ce que vous aimeriez voir. Pavel vous répondra personnellement et vous aidera à construire l’itinéraire.",
    formBadge: "Demande d’itinéraire",
    name: "Votre nom",
    contact: "E-mail, WhatsApp ou Telegram",
    note: "Quelle excursion et quelles dates vous intéressent ?",
    send: "Envoyer une demande",
    success: "Demande notée dans le prototype",
    successBody: "Rien n’a été envoyé : ce formulaire est uniquement visuel.",
    footer: "Madeira Mosaic · Excursions et voyages privés à Madère",
    footerNote: "Pavel répond personnellement",
  },
  be: {
    nav: ["Экскурсіі", "Падарожжы", "Гід", "Пра Паўла"],
    heroSub: "Індывідуальныя экскурсіі па Мадэйры · прыватны маршрут",
    heroTitle: "Убачыць Мадэйру, якую вы запомніце",
    heroText:
      "Прыватныя маршруты да Pico do Areeiro, Фуншала, Фанала, Porto Moniz і Seixal. Выберыце ўражанне — паездка будзе прыстасавана да вашага тэмпу, інтарэсаў і дат.",
    toursCta: "Выбраць экскурсію",
    journeyCta: "Дапамажыце выбраць маршрут",
    productsLabel: "Чатыры фарматы",
    productsTitle: "Спачатку фармат, потым маршрут",
    products: [
      {
        title: "Аднадзённыя экскурсіі",
        body: "Асобныя дні па выспе: акіян, горы, лясы, смакі і святы, да чатырох гасцей.",
        link: "Глядзець каталог",
      },
      {
        title: "Сямейнае падарожжа «Вярнуцца да галоўнага»",
        body: "Сем дзён для сям'і ці пары: агульныя маршруты і кніга шляху, якую вы забіраеце дадому.",
        link: "Адкрыць 7 дзён",
      },
      {
        title: "Духоўны рэтрыт «Тыдзень цішыні»",
        body: "Ціхая сямідзённая праграма з ясным рытмам, прагулкамі і часам для асабістых разважанняў.",
        link: "Адкрыць рэтрыт",
      },
      {
        title: "Працаваць і жыць на Мадэйры",
        body: "Жыллё, інтэрнэт, месцы для працы, нетворкінг і практычная дапамога на востраве.",
        link: "Адкрыць старонку",
      },
    ],
    exploreLabel: "Што вам хочацца ўбачыць?",
    exploreTitle: "Якой будзе ваша Мадэйра?",
    all: "Усе экскурсіі",
    categories: [
      "Акіян і дзікая прырода",
      "Горы і аблокі",
      "Лясы і левады",
      "Гастранамічныя туры",
      "Ветразь і захад",
      "Святы і агні",
      "З дзецьмі",
      "Драйв і прыгоды",
      "Ціхія куткі выспы",
    ],
    found: "экскурсій знойдзена",
    reset: "Паказаць усе экскурсіі",
    catalogLabel: "Каталог экскурсій",
    catalogTitle: "Індывідуальныя экскурсіі па Мадэйры",
    catalogIntro:
      "Горы, акіян, лес ці Фуншал — пачніце з таго, што хочацца ўбачыць больш за ўсё. Павел адкажа асабіста і дапаможа скласці маршрут для вашай кампаніі.",
    details: "Падрабязна",
    outcomeLabel: "Што застанецца з вамі",
    routeLabel: "Маршрут",
    duration: "Працягласць",
    format: "Фармат",
    weather: "Надвор'е і доступ",
    included: "Уключана",
    includedText:
      "Асабістая падрыхтоўка маршруту, суправаджэнне Паўла і бясплатнае дзіцячае крэсла па папярэднім запыце.",
    excluded: "Дадаць да вашага дня",
    excludedText:
      "Павел дапаможа выбраць кавярні, дэгустацыі і месцы з білетамі падчас абмеркавання маршруту.",
    inquiry: "Адправіць запыт",
    empty: "У гэтай катэгорыі пакуль няма экскурсій.",
    partnersLabel: "Партнёрскія актыўнасці",
    partnersTitle: "Дадатковыя ўражанні з профільнымі партнёрамі",
    partnersPrice:
      "Кошт па запыце — залежыць ад дат, працягласці, складу групы і ўзроўню падрыхтоўкі.",
    guideLabel: "Гід па Мадэйры",
    guideTitle: "Пляжы, кухня, традыцыі і святы",
    guideText:
      "Практычны даведнік па выспе: дзе купацца, што есці, якія традыцыі жывыя і калі праходзяць святы.",
    guideLink: "Адкрыць гід",
    aboutLabel: "Пра Паўла",
    aboutTitle: "Павел Сергееў",
    aboutText: [
      "Павел жыве на Мадэйры і сам стварае прыватныя маршруты, падладжваючы дзень пад надвор'е і пад людзей, якія прыехалі.",
      "За гэтым — шматгадовы досвед у сферы HR і ў міжнародных тэхналагічных кампаніях: увага да людзей, дэталяў і арганізацыі дня.",
      "Мовы: руская, беларуская, англійская, французская, партугальская; разумее ўкраінскую.",
    ],
    aboutPoints: ["RU · BE · EN · FR · PT", "Да 4 гасцей", "Маршрут па надвор'і"],
    formTitle: "Запытаць маршрут",
    formText: "Раскажыце, што хочаце ўбачыць. Павел адкажа асабіста і дапаможа скласці маршрут.",
    formBadge: "Запыт маршруту",
    name: "Ваша імя",
    contact: "Email, WhatsApp ці Telegram",
    note: "Якая экскурсія і якія даты вас цікавяць?",
    send: "Адправіць запыт",
    success: "Запыт прыняты ў прататыпе",
    successBody: "Нічога не адпраўлена: гэта візуальная версія формы.",
    footer: "Madeira Mosaic · Прыватныя экскурсіі і падарожжы па Мадэйры",
    footerNote: "Павел адказвае асабіста",
  },
  uk: {
    nav: ["Екскурсії", "Подорожі", "Гід", "Про Павла"],
    heroSub: "Індивідуальні екскурсії Мадейрою · приватний маршрут",
    heroTitle: "Побачити Мадейру, яку ви пам’ятатимете",
    heroText:
      "Приватні маршрути до Pico do Areeiro, Фуншала, Фанала, Porto Moniz і Seixal. Оберіть враження — поїздку буде пристосовано до вашого темпу, інтересів і дат.",
    toursCta: "Обрати екскурсію",
    journeyCta: "Допоможіть обрати маршрут",
    productsLabel: "Чотири формати",
    productsTitle: "Спершу формат, потім маршрут",
    products: [
      {
        title: "Одноденні екскурсії",
        body: "Окремі дні островом: океан, гори, ліси, смаки і свята, до чотирьох гостей.",
        link: "Дивитися каталог",
      },
      {
        title: "Сімейна подорож «Повернутися до головного»",
        body: "Сім днів для родини чи пари: спільні маршрути і книга шляху, яку ви забираєте додому.",
        link: "Відкрити 7 днів",
      },
      {
        title: "Духовний ретрит «Тиждень тиші»",
        body: "Тиха семиденна програма з ясним ритмом, прогулянками й часом для особистих роздумів.",
        link: "Відкрити ретрит",
      },
      {
        title: "Працювати і жити на Мадейрі",
        body: "Житло, інтернет, місця для роботи, нетворкінг і практична допомога на острові.",
        link: "Відкрити сторінку",
      },
    ],
    exploreLabel: "Що вам хочеться побачити?",
    exploreTitle: "Якою буде ваша Мадейра?",
    all: "Усі екскурсії",
    categories: [
      "Океан і дика природа",
      "Гори і хмари",
      "Ліси і левади",
      "Гастрономічні тури",
      "Вітрило і захід сонця",
      "Свята і вогні",
      "З дітьми",
      "Драйв і пригоди",
      "Тихі куточки острова",
    ],
    found: "екскурсій знайдено",
    reset: "Показати всі екскурсії",
    catalogLabel: "Каталог екскурсій",
    catalogTitle: "Індивідуальні екскурсії Мадейрою",
    catalogIntro:
      "Гори, океан, ліс чи Фуншал — почніть із того, що хочеться побачити найбільше. Павло відповість особисто й допоможе скласти маршрут для вашої компанії.",
    details: "Докладніше",
    outcomeLabel: "Що залишиться з вами",
    routeLabel: "Маршрут",
    duration: "Тривалість",
    format: "Формат",
    weather: "Погода і доступ",
    included: "Включено",
    includedText:
      "Особиста підготовка маршруту, супровід Павла та безплатне дитяче крісло за попереднім запитом.",
    excluded: "Додати до вашого дня",
    excludedText:
      "Павло допоможе обрати кав’ярні, дегустації та місця з квитками під час обговорення маршруту.",
    inquiry: "Надіслати запит",
    empty: "У цій категорії поки немає екскурсій.",
    partnersLabel: "Партнерські активності",
    partnersTitle: "Додаткові враження з профільними партнерами",
    partnersPrice:
      "Вартість на запит — залежить від дат, тривалості, складу групи та рівня підготовки.",
    guideLabel: "Гід Мадейрою",
    guideTitle: "Пляжі, кухня, традиції та свята",
    guideText:
      "Практичний путівник островом: де купатися, що їсти, які традиції живі й коли відбуваються свята.",
    guideLink: "Відкрити путівник",
    aboutLabel: "Про Павла",
    aboutTitle: "Павло Сергеєв",
    aboutText: [
      "Павло живе на Мадейрі і сам створює приватні маршрути, підлаштовуючи день під погоду і під людей, які приїхали.",
      "За цим — багаторічний досвід у сфері HR і в міжнародних технологічних компаніях: увага до людей, деталей та організації дня.",
      "Мови: російська, білоруська, англійська, французька, португальська; розуміє українську.",
    ],
    aboutPoints: ["RU · BE · EN · FR · PT", "До 4 гостей", "Маршрут за погодою"],
    formTitle: "Запитати маршрут",
    formText:
      "Розкажіть, що хочете побачити. Павло відповість особисто й допоможе скласти маршрут.",
    formBadge: "Запит маршруту",
    name: "Ваше ім'я",
    contact: "Email, WhatsApp або Telegram",
    note: "Яка екскурсія і які дати вас цікавлять?",
    send: "Надіслати запит",
    success: "Запит прийнято в прототипі",
    successBody: "Нічого не надіслано: це візуальна версія форми.",
    footer: "Madeira Mosaic · Приватні екскурсії та подорожі Мадейрою",
    footerNote: "Павло відповідає особисто",
  },
  ru: {
    nav: ["Экскурсии", "Путешествия", "Гид", "О Павле"],
    heroSub: "Частный маршрут · от 1 до 4 гостей",
    heroTitle: "Индивидуальные экскурсии по Мадейре на русском языке",
    heroText:
      "Пику-ду-Арейру на рассвете, Фуншал, Фанал, Сейшал и Порту-Мониш. Павел поможет выбрать маршрут для вашей компании и лично согласует детали поездки.",
    toursCta: "Подобрать экскурсию",
    journeyCta: "Написать Павлу",
    productsLabel: "Четыре формата",
    productsTitle: "Сначала формат, потом маршрут",
    products: [
      {
        title: "Однодневные экскурсии",
        body: "Отдельные дни по острову: океан, горы, леса, вкусы и праздники, до четырёх гостей.",
        link: "Смотреть каталог",
      },
      {
        title: "Семейное путешествие «Вернуться к главному»",
        body: "Семь дней для семьи или пары: общие маршруты и книга пути, которую вы забираете домой.",
        link: "Открыть 7 дней",
      },
      {
        title: "Духовный ретрит «Неделя тишины»",
        body: "Тихая семидневная программа с ясным ритмом, прогулками и временем для личного размышления.",
        link: "Открыть ретрит",
      },
      {
        title: "Работать и жить на Мадейре",
        body: "Жильё, интернет, места для работы, нетворкинг и практическая помощь на острове.",
        link: "Открыть страницу",
      },
    ],
    exploreLabel: "Что вам хочется увидеть?",
    exploreTitle: "Какой будет ваша Мадейра?",
    all: "Все экскурсии",
    categories: [
      "Океан и дикая природа",
      "Горы и облака",
      "Леса и левады",
      "Гастрономические туры",
      "Парус и закат",
      "Праздники и огни",
      "С детьми",
      "Драйв и приключения",
      "Тихие уголки острова",
    ],
    found: "экскурсий найдено",
    reset: "Показать все экскурсии",
    catalogLabel: "Каталог экскурсий",
    catalogTitle: "Индивидуальные экскурсии по Мадейре",
    catalogIntro:
      "Горы, океан, лес или Фуншал — начните с того, что хочется увидеть больше всего. Павел ответит лично и поможет собрать маршрут для вашей компании.",
    details: "Подробнее",
    outcomeLabel: "Что останется с вами",
    routeLabel: "Маршрут",
    duration: "Длительность",
    format: "Формат",
    weather: "Погода и доступ",
    included: "Включено",
    includedText:
      "Личная подготовка маршрута, сопровождение Павла и бесплатное детское кресло по предварительному запросу.",
    excluded: "Добавить к вашему дню",
    excludedText:
      "Павел поможет выбрать кафе, дегустации и места с билетами при обсуждении маршрута.",
    inquiry: "Отправить запрос",
    empty: "В этой категории пока нет экскурсий.",
    partnersLabel: "Партнёрские активности",
    partnersTitle: "Дополнительные впечатления с профильными партнёрами",
    partnersPrice:
      "Стоимость по запросу — зависит от дат, продолжительности, состава группы и уровня подготовки.",
    guideLabel: "Гид по Мадейре",
    guideTitle: "Пляжи, кухня, традиции и праздники",
    guideText:
      "Практический путеводитель по острову: где купаться, что есть, какие традиции живы и когда проходят праздники.",
    guideLink: "Открыть путеводитель",
    aboutLabel: "О Павле",
    aboutTitle: "Павел Сергеев",
    aboutText: [
      "Павел живёт на Мадейре и сам создаёт частные маршруты, подстраивая день под погоду и под людей, которые приехали.",
      "За этим — многолетний опыт в сфере HR и в международных технологических компаниях: внимание к людям, деталям и организации дня.",
      "Языки: русский, белорусский, английский, французский, португальский; понимает украинский.",
    ],
    aboutPoints: ["RU · BE · EN · FR · PT", "До 4 гостей", "Маршрут по погоде"],
    formTitle: "Запросить маршрут",
    formText: "Расскажите, что хотите увидеть. Павел ответит лично и поможет составить маршрут.",
    formBadge: "Запрос маршрута",
    name: "Ваше имя",
    contact: "Email, WhatsApp или Telegram",
    note: "Какая экскурсия и какие даты вас интересуют?",
    send: "Отправить запрос",
    success: "Запрос принят в прототипе",
    successBody: "Ничего не отправлено: это визуальная версия формы.",
    footer: "Madeira Mosaic · Приватные экскурсии и путешествия по Мадейре",
    footerNote: "Павел отвечает лично",
  },
};
