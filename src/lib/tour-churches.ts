import type { MosaicLang as Lang } from "@/lib/mosaic-content";

/**
 * Every tour includes at least one local church (Pavel's rule): the parish church of the
 * place we visit; in Funchal — the Sé and Capela de Santa Catarina.
 * Names and notes are localized per language (no Portuguese names in RU/UK/BE text).
 * Facts: visitmadeira.com, elucidariomadeirense.pt, cultura.madeira.gov.pt (checked 25.11.2026).
 */
type Text = Record<Lang, string>;
export type Church = { original: string; name: Text; note: Text };

export const churches = {
  "santa-catarina": {
    original: "Capela de Santa Catarina",
    name: {
      ru: "Часовня Святой Екатерины",
      uk: "Каплиця Святої Катерини",
      be: "Капліца Святой Кацярыны",
      en: "Chapel of Saint Catherine",
      de: "Kapelle Santa Catarina",
      fr: "Chapelle Sainte-Catherine",
    },
    note: {
      ru: "Первый храм Мадейры, основан в 1425 году. Здесь служит православная община Павла.",
      uk: "Перший храм Мадейри, заснований у 1425 році. Тут служить православна громада Павла.",
      be: "Першы храм Мадэйры, заснаваны ў 1425 годзе. Тут служыць праваслаўная абшчына Паўла.",
      en: "Madeira’s first church, founded in 1425. Pavel’s Orthodox community holds its services here.",
      de: "Madeiras erste Kirche, gegründet 1425. Pavels orthodoxe Gemeinde feiert hier ihre Gottesdienste.",
      fr: "La première église de Madère, fondée en 1425. La communauté orthodoxe de Pavel y célèbre ses offices.",
    },
  },
  se: {
    original: "Sé do Funchal",
    name: {
      ru: "Кафедральный собор Фуншала",
      uk: "Кафедральний собор Фуншала",
      be: "Кафедральны сабор Фуншала",
      en: "Funchal Cathedral",
      de: "Kathedrale von Funchal",
      fr: "Cathédrale de Funchal",
    },
    note: {
      ru: "Кафедральный собор конца XV века в мануэлинском стиле; кафедра епископа — с 1514 года.",
      uk: "Кафедральний собор кінця XV століття в мануеліанському стилі; кафедра єпископа — з 1514 року.",
      be: "Кафедральны сабор канца XV стагоддзя ў мануэлінскім стылі; кафедра біскупа — з 1514 года.",
      en: "Late-15th-century Manueline cathedral; the bishop’s seat since 1514.",
      de: "Manuelinische Kathedrale vom Ende des 15. Jahrhunderts; seit 1514 Bischofssitz.",
      fr: "Cathédrale manuéline de la fin du XVe siècle ; siège de l’évêché depuis 1514.",
    },
  },
  monte: {
    original: "Igreja de Nossa Senhora do Monte",
    name: {
      ru: "Церковь Богоматери Монте",
      uk: "Церква Богоматері Монте",
      be: "Царква Багародзіцы Монтэ",
      en: "Church of Our Lady of Monte",
      de: "Kirche Nossa Senhora do Monte",
      fr: "Église Notre-Dame du Monte",
    },
    note: {
      ru: "Храм Богоматери Монте, покровительницы Мадейры; здесь гробница последнего австрийского императора Карла I.",
      uk: "Храм Богоматері Монте, покровительки Мадейри; тут гробниця останнього австрійського імператора Карла I.",
      be: "Храм Багародзіцы Монтэ, апякункі Мадэйры; тут грабніца апошняга аўстрыйскага імператара Карла I.",
      en: "Shrine of Our Lady of Monte, Madeira’s patroness, with the tomb of Charles I, the last Austrian emperor.",
      de: "Heiligtum der Muttergottes vom Monte, der Schutzpatronin Madeiras, mit dem Grab Karls I., des letzten Kaisers von Österreich.",
      fr: "Sanctuaire de Notre-Dame du Monte, patronne de Madère, avec le tombeau de Charles Ier, dernier empereur d’Autriche.",
    },
  },
  "canical-sebastiao": {
    original: "Igreja de São Sebastião",
    name: {
      ru: "Церковь Святого Себастьяна, Канисал",
      uk: "Церква Святого Себастьяна, Канісал",
      be: "Царква Святога Сябасцьяна, Канісал",
      en: "Church of St Sebastian, Caniçal",
      de: "Kirche São Sebastião, Caniçal",
      fr: "Église Saint-Sébastien, Caniçal",
    },
    note: {
      ru: "Приходской храм рыбацкого Канисала; первая часовня Св. Себастьяна основана в начале XVI века.",
      uk: "Парафіяльний храм рибальського Канісала; першу каплицю Св. Себастьяна заснували на початку XVI століття.",
      be: "Парафіяльны храм рыбацкага Канісала; першая капліца Св. Сябасцьяна заснавана ў пачатку XVI стагоддзя.",
      en: "Parish church of the fishing village of Caniçal; the first chapel of St Sebastian dates from the early 16th century.",
      de: "Pfarrkirche des Fischerdorfs Caniçal; die erste Kapelle des heiligen Sebastian stammt aus dem frühen 16. Jahrhundert.",
      fr: "Église paroissiale du village de pêcheurs de Caniçal ; la première chapelle Saint-Sébastien date du début du XVIe siècle.",
    },
  },
  milagres: {
    original: "Capela do Senhor dos Milagres",
    name: {
      ru: "Часовня Господа Чудес, Машику",
      uk: "Каплиця Господа Чудес, Машику",
      be: "Капліца Госпада Цудаў, Машыку",
      en: "Chapel of the Lord of Miracles, Machico",
      de: "Kapelle Senhor dos Milagres, Machico",
      fr: "Chapelle du Seigneur des Miracles, Machico",
    },
    note: {
      ru: "Барочная часовня на месте эрмиты XV века; здесь хранится распятие Господа Чудес, к которому 8–9 октября идут паломники со всего острова.",
      uk: "Барокова каплиця на місці ерміти XV століття; тут зберігається розп’яття Господа Чудес, до якого 8–9 жовтня йдуть прочани з усього острова.",
      be: "Барочная капліца на месцы эрміты XV стагоддзя; тут захоўваецца распяцце Госпада Цудаў, да якога 8–9 кастрычніка ідуць пілігрымы з усяго выспы.",
      en: "Baroque chapel on the site of a 15th-century hermitage, home of the Lord of Miracles crucifix; pilgrims walk here from across the island on 8–9 October.",
      de: "Barockkapelle an der Stelle einer Einsiedelei aus dem 15. Jahrhundert, Heimat des Kruzifixes Senhor dos Milagres; am 8. und 9. Oktober pilgern Menschen von der ganzen Insel hierher.",
      fr: "Chapelle baroque sur le site d’un ermitage du XVe siècle, qui abrite le crucifix du Seigneur des Miracles ; les 8 et 9 octobre, des pèlerins viennent à pied de toute l’île.",
    },
  },
  "machico-matriz": {
    original: "Igreja Matriz de Machico",
    name: {
      ru: "Главная церковь Машику",
      uk: "Головна церква Машику",
      be: "Галоўная царква Машыку",
      en: "Machico Parish Church",
      de: "Pfarrkirche von Machico",
      fr: "Église paroissiale de Machico",
    },
    note: {
      ru: "Храм Непорочного Зачатия Богородицы конца XV века; мраморные колонны портала — дар короля Мануэла I.",
      uk: "Храм Непорочного Зачаття Богородиці кінця XV століття; мармурові колони порталу — дар короля Мануела I.",
      be: "Храм Беззаганнага Зачацця Багародзіцы канца XV стагоддзя; мармуровыя калоны партала — дар караля Мануэла I.",
      en: "Late-15th-century church of Our Lady of the Conception; the marble portal columns were a gift from King Manuel I.",
      de: "Kirche Nossa Senhora da Conceição vom Ende des 15. Jahrhunderts; die Marmorsäulen des Portals waren ein Geschenk König Manuels I.",
      fr: "Église Notre-Dame-de-la-Conception de la fin du XVe siècle ; les colonnes de marbre du portail furent offertes par le roi Manuel Ier.",
    },
  },
  "porto-da-cruz": {
    original: "Igreja de Nossa Senhora de Guadalupe",
    name: {
      ru: "Церковь Богоматери Гваделупской, Порту-да-Круш",
      uk: "Церква Богоматері Гваделупської, Порту-да-Круш",
      be: "Царква Багародзіцы Гвадэлупскай, Порту-да-Круш",
      en: "Church of Our Lady of Guadalupe, Porto da Cruz",
      de: "Kirche Nossa Senhora de Guadalupe, Porto da Cruz",
      fr: "Église Notre-Dame-de-Guadalupe, Porto da Cruz",
    },
    note: {
      ru: "Приходская церковь Порту-да-Круш у самого океана; история прихода начинается в 1570-х годах.",
      uk: "Парафіяльна церква Порту-да-Круш біля самого океану; історія парафії починається в 1570-х роках.",
      be: "Парафіяльная царква Порту-да-Круш каля самага акіяна; гісторыя парафіі пачынаецца ў 1570-х гадах.",
      en: "Porto da Cruz parish church right by the ocean; the parish dates back to the 1570s.",
      de: "Pfarrkirche von Porto da Cruz direkt am Ozean; die Pfarrei reicht bis in die 1570er-Jahre zurück.",
      fr: "Église paroissiale de Porto da Cruz, au bord de l’océan ; la paroisse remonte aux années 1570.",
    },
  },
  "sao-vicente": {
    original: "Igreja Matriz de São Vicente",
    name: {
      ru: "Главная церковь Сан-Висенте",
      uk: "Головна церква Сан-Вісенте",
      be: "Галоўная царква Сан-Вісэнтэ",
      en: "São Vicente Parish Church",
      de: "Pfarrkirche von São Vicente",
      fr: "Église paroissiale de São Vicente",
    },
    note: {
      ru: "Храм XVII века с маньеристским порталом в центре старого Сан-Висенте.",
      uk: "Храм XVII століття з маньєристським порталом у центрі старого Сан-Вісенте.",
      be: "Храм XVII стагоддзя з маньерысцкім парталам у цэнтры старога Сан-Вісэнтэ.",
      en: "17th-century church with a Mannerist portal in the heart of old São Vicente.",
      de: "Kirche aus dem 17. Jahrhundert mit manieristischem Portal im Herzen des alten São Vicente.",
      fr: "Église du XVIIe siècle au portail maniériste, au cœur du vieux São Vicente.",
    },
  },
  "porto-moniz": {
    original: "Igreja Matriz do Porto Moniz",
    name: {
      ru: "Главная церковь Порту-Мониша",
      uk: "Головна церква Порту-Моніша",
      be: "Галоўная царква Порту-Моніша",
      en: "Porto Moniz Parish Church",
      de: "Pfarrkirche von Porto Moniz",
      fr: "Église paroissiale de Porto Moniz",
    },
    note: {
      ru: "Храм конца XVII века с главным алтарём в золочёной резьбе.",
      uk: "Храм кінця XVII століття з головним вівтарем у позолоченому різьбленні.",
      be: "Храм канца XVII стагоддзя з галоўным алтаром у пазалочанай разьбе.",
      en: "Late-17th-century church with a gilded carved high altar.",
      de: "Kirche vom Ende des 17. Jahrhunderts mit vergoldetem geschnitztem Hochaltar.",
      fr: "Église de la fin du XVIIe siècle au maître-autel sculpté et doré.",
    },
  },
  seixal: {
    original: "Igreja de Santo Antão",
    name: {
      ru: "Церковь Святого Антония Великого, Сейшал",
      uk: "Церква Святого Антонія Великого, Сейшал",
      be: "Царква Святога Антонія Вялікага, Сейшал",
      en: "Church of St Anthony the Great, Seixal",
      de: "Kirche Santo Antão, Seixal",
      fr: "Église Saint-Antoine-le-Grand, Seixal",
    },
    note: {
      ru: "Главный храм Сейшала: приход основан в 1553 году, от церкви открывается вид на океан.",
      uk: "Головний храм Сейшала: парафію засновано в 1553 році, від церкви відкривається вид на океан.",
      be: "Галоўны храм Сейшала: парафія заснавана ў 1553 годзе, ад царквы адкрываецца від на акіян.",
      en: "Seixal’s main church: the parish was founded in 1553, and the church looks out over the ocean.",
      de: "Die Hauptkirche von Seixal: Die Pfarrei wurde 1553 gegründet, und die Kirche blickt auf den Ozean.",
      fr: "L’église principale de Seixal : la paroisse fut fondée en 1553, et l’église domine l’océan.",
    },
  },
  "ribeira-janela": {
    original: "Igreja de Nossa Senhora da Encarnação",
    name: {
      ru: "Церковь Богоматери Воплощения, Рибейра-да-Жанела",
      uk: "Церква Богоматері Втілення, Рібейра-да-Жанела",
      be: "Царква Багародзіцы Увасаблення, Рыбейра-да-Жанела",
      en: "Church of Our Lady of the Incarnation, Ribeira da Janela",
      de: "Kirche Nossa Senhora da Encarnação, Ribeira da Janela",
      fr: "Église Notre-Dame-de-l’Incarnation, Ribeira da Janela",
    },
    note: {
      ru: "Построена в 1699 году на месте часовни, разрушенной селем; по дороге из Фанала к океану.",
      uk: "Збудована в 1699 році на місці каплиці, зруйнованої селем; дорогою з Фанала до океану.",
      be: "Пабудавана ў 1699 годзе на месцы капліцы, разбуранай селем; па дарозе з Фанала да акіяна.",
      en: "Built in 1699 to replace a chapel destroyed by a flood; on the road down from Fanal to the ocean.",
      de: "1699 als Ersatz für eine von einer Flut zerstörte Kapelle erbaut; an der Straße von Fanal hinunter zum Ozean.",
      fr: "Construite en 1699 pour remplacer une chapelle détruite par une crue ; sur la route qui descend de Fanal vers l’océan.",
    },
  },
  curral: {
    original: "Igreja de Nossa Senhora do Livramento",
    name: {
      ru: "Церковь Богоматери Избавления, Долина монахинь",
      uk: "Церква Богоматері Визволення, Долина черниць",
      be: "Царква Багародзіцы Збаўлення, Даліна манашак",
      en: "Church of Our Lady of Deliverance, Curral das Freiras",
      de: "Kirche Nossa Senhora do Livramento, Curral das Freiras",
      fr: "Église Notre-Dame-de-la-Délivrance, Curral das Freiras",
    },
    note: {
      ru: "Приходской храм Долины монахинь начала XIX века — единственный исторический памятник деревни; праздник в последнее воскресенье августа.",
      uk: "Парафіяльний храм Долини черниць початку XIX століття — єдина історична пам’ятка села; свято в останню неділю серпня.",
      be: "Парафіяльны храм Даліны манашак пачатку XIX стагоддзя — адзіны гістарычны помнік вёскі; свята ў апошнюю нядзелю жніўня.",
      en: "Early-19th-century parish church of the Nuns’ Valley, the village’s only historic monument; its feast is on the last Sunday of August.",
      de: "Pfarrkirche des Nonnentals aus dem frühen 19. Jahrhundert, das einzige historische Denkmal des Dorfes; ihr Fest ist am letzten Sonntag im August.",
      fr: "Église paroissiale de la Vallée des Nonnes, du début du XIXe siècle, seul monument historique du village ; sa fête a lieu le dernier dimanche d’août.",
    },
  },
  "camara-sebastiao": {
    original: "Igreja de São Sebastião",
    name: {
      ru: "Церковь Святого Себастьяна, Камара-ди-Лобуш",
      uk: "Церква Святого Себастьяна, Камара-ді-Лобуш",
      be: "Царква Святога Сябасцьяна, Камара-дзі-Лобуш",
      en: "Church of St Sebastian, Câmara de Lobos",
      de: "Kirche São Sebastião, Câmara de Lobos",
      fr: "Église Saint-Sébastien, Câmara de Lobos",
    },
    note: {
      ru: "Главный храм Камара-ди-Лобуш: заложен в 1426 году по приказу инфанта Энрике, барокко; праздник 20 января.",
      uk: "Головний храм Камара-ді-Лобуш: закладений у 1426 році за наказом інфанта Енріке, бароко; свято 20 січня.",
      be: "Галоўны храм Камара-дзі-Лобуш: закладзены ў 1426 годзе па загадзе інфанта Энрыке, барока; свята 20 студзеня.",
      en: "Câmara de Lobos’ main church, founded in 1426 on the orders of Prince Henry the Navigator; Baroque; feast on 20 January.",
      de: "Die Hauptkirche von Câmara de Lobos, 1426 auf Anordnung Heinrichs des Seefahrers gegründet; Barock; Fest am 20. Januar.",
      fr: "L’église principale de Câmara de Lobos, fondée en 1426 sur ordre d’Henri le Navigateur ; baroque ; fête le 20 janvier.",
    },
  },
  "porto-santo-piedade": {
    original: "Igreja de Nossa Senhora da Piedade",
    name: {
      ru: "Церковь Носса-Сеньора-да-Пьедаде, Порту-Санту",
      uk: "Церква Носса-Сеньйора-да-Пʼєдаде, Порту-Санту",
      be: "Царква Носа-Сеньёра-да-Пʼедадэ, Порту-Санту",
      en: "Church of Nossa Senhora da Piedade, Porto Santo",
      de: "Kirche Nossa Senhora da Piedade, Porto Santo",
      fr: "Église Nossa Senhora da Piedade, Porto Santo",
    },
    note: {
      ru: "Главная церковь острова в центре Вила-Балейры: построена в 1430–1446 годах, почти полностью перестроена после набегов корсаров с 1667 года.",
      uk: "Головна церква острова в центрі Віла-Балейри: збудована в 1430–1446 роках, майже повністю перебудована після набігів корсарів з 1667 року.",
      be: "Галоўная царква выспы ў цэнтры Віла-Баляйры: пабудавана ў 1430–1446 гадах, амаль цалкам перабудавана пасля набегаў карсараў з 1667 года.",
      en: "The island’s main church in the centre of Vila Baleira, built in 1430–1446 and almost entirely rebuilt from 1667 after corsair raids.",
      de: "Die Hauptkirche der Insel im Zentrum von Vila Baleira, erbaut 1430–1446 und nach Korsarenüberfällen ab 1667 fast vollständig neu errichtet.",
      fr: "L’église principale de l’île, au centre de Vila Baleira, construite en 1430–1446 et presque entièrement rebâtie à partir de 1667 après les raids de corsaires.",
    },
  },
} satisfies Record<string, Church>;

export type ChurchId = keyof typeof churches;

/** At least one church per tour; a test checks every catalogue tour is covered. */
export const tourChurches: Record<string, [ChurchId, ...ChurchId[]]> = {
  sunrise: ["monte"],
  balcoes: ["monte"],
  "screen-free": ["monte"],
  "family-west": ["porto-moniz", "seixal"],
  "east-north": ["canical-sebastiao", "milagres"],
  funchal: ["santa-catarina", "se"],
  food: ["santa-catarina", "se"],
  blandys: ["santa-catarina", "se"],
  "rum-surf": ["porto-da-cruz"],
  wine: ["sao-vicente", "seixal"],
  curral: ["curral"],
  fanal: ["ribeira-janela"],
  camara: ["camara-sebastiao"],
  "cruise-one": ["santa-catarina", "camara-sebastiao"],
  "cruise-two": ["seixal", "machico-matriz"],
  "photo-tour": ["machico-matriz"],
  "levada-25-fontes": ["sao-vicente"],
  "pico-ruivo": ["monte"],
  "caldeirao-verde": ["porto-da-cruz"],
  "whole-island": ["porto-moniz", "machico-matriz"],
  "christmas-lights": ["camara-sebastiao", "machico-matriz"],
  "porto-santo": ["porto-santo-piedade"],
};

/** Localized name with the original Portuguese name in parentheses, e.g. for Google Maps. */
export function churchLabel(church: Church, lang: Lang): string {
  return `${church.name[lang]} (${church.original})`;
}

export function churchesForTour(tourId: string): Church[] {
  return (tourChurches[tourId] ?? []).map((id) => churches[id]);
}

export const churchCopy = {
  label: {
    ru: "Храм на маршруте",
    uk: "Храм на маршруті",
    be: "Храм на маршруце",
    en: "Church on the route",
    de: "Kirche auf der Route",
    fr: "Église sur l’itinéraire",
  },
  intro: {
    ru: "В каждую экскурсию входит посещение местного храма: история прихода, архитектура и тихая минута внутри. Если идёт служба или храм закрыт, посмотрим его снаружи.",
    uk: "У кожну екскурсію входить відвідування місцевого храму: історія парафії, архітектура і тиха хвилина всередині. Якщо триває служба або храм зачинено, оглянемо його ззовні.",
    be: "У кожную экскурсію ўваходзіць наведванне мясцовага храма: гісторыя парафіі, архітэктура і ціхая хвіліна ўнутры. Калі ідзе служба ці храм зачынены, паглядзім яго звонку.",
    en: "Every tour includes a visit to a local church: the parish’s story, its architecture and a quiet moment inside. If a service is on or the church is closed, we see it from outside.",
    de: "Zu jeder Tour gehört der Besuch einer örtlichen Kirche: die Geschichte der Pfarrei, ihre Architektur und ein stiller Moment im Inneren. Findet gerade ein Gottesdienst statt oder ist die Kirche geschlossen, sehen wir sie von außen.",
    fr: "Chaque excursion comprend la visite d’une église locale : l’histoire de la paroisse, son architecture et un moment de calme à l’intérieur. Si un office est en cours ou si l’église est fermée, nous la voyons de l’extérieur.",
  },
} satisfies Record<string, Text>;
