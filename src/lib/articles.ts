import type { ImageId } from "@/lib/image-credits";
import type { Lang } from "@/lib/i18n/lang";

export type ArticleSection = { heading: string; paragraphs: string[]; list?: string[] };
export type ArticleCopy = {
  title: string;
  /** Search title without the brand suffix. */
  seoTitle: string;
  description: string;
  lead: string;
  sections: ArticleSection[];
  cta: string;
};
export type Article = {
  slug: string;
  updated: string;
  imageId: ImageId;
  relatedTours: string[];
  sources: { label: string; url: string }[];
  /** Optional infographic shown after the first section; src per language. */
  infographic?: {
    src: Record<Lang, string>;
    alt: Record<Lang, string>;
    width: number;
    height: number;
  };
  copy: Record<Lang, ArticleCopy>;
};

export const articles: Article[] = [
  {
    slug: "madeira-islands-porto-santo-desertas",
    updated: "2026-12-12",
    imageId: "own-sao-lourenco-peninsula",
    relatedTours: ["porto-santo", "whole-island", "east-north", "sunrise"],
    sources: [
      {
        label: "Governo da Madeira — Geodiversidade: enquadramento geológico",
        url: "https://geodiversidade.madeira.gov.pt/index.php/en/geodiversity-3/enquadramento-geologico",
      },
      {
        label: "Macaronesian.org — Geology of Madeira",
        url: "https://www.macaronesian.org/en/show/geologia-de-madeira",
      },
      {
        label: "Geldmacher et al. — 40Ar/39Ar age dating of the Madeira Archipelago",
        url: "https://typeset.io/pdf/the-40ar-39ar-age-dating-of-the-madeira-archipelago-and-kaxd2scyja.pdf",
      },
      {
        label: "IFCN — Plano de Ordenamento e Gestão das Ilhas Desertas",
        url: "https://ifcn.madeira.gov.pt/images/Doc_Artigos/IlhasDesertas/POGID.pdf",
      },
      {
        label: "IFCN — LIFE Madeira Monk Seal, Layman's report",
        url: "https://ifcn.madeira.gov.pt/images/Doc_Artigos/Biodiversidade/Projetos/lobomarinho/LaymanLoboPort.pdf",
      },
      {
        label: "DNOTICIAS — Governo da Madeira pede distância e respeito pelo lobo-marinho (2026)",
        url: "https://www.dnoticias.pt/2026/5/20/492688-governo-da-madeira-pede-distancia-e-respeito-pela-especie-do-lobo-marinho/",
      },
      {
        label: "Visit Madeira — Igreja de Nossa Senhora da Piedade, Porto Santo",
        url: "https://visitmadeira.com/en/where-to-go/porto-santo/discovering-porto-santo/mother-church-nossa-senhora-da-piedade/",
      },
      { label: "Porto Santo Line — Lobo Marinho", url: "https://www.portosantoline.pt/en" },
    ],
    copy: {
      ru: {
        title: "Острова Мадейры: Мадейра, Порту-Санту и Дезерташ — чем отличаются и куда поехать",
        seoTitle: "Острова Мадейры: Порту-Санту, Дезерташ и Мадейра — что посмотреть",
        description:
          "Из чего состоит архипелаг Мадейра, как появились острова, чем отличаются Мадейра, Порту-Санту и Дезерташ, что посмотреть на каждом, какие есть туры и кому какой остров подходит.",
        lead: "Мадейра — это не один остров, а целый архипелаг. С южного берега в ясный день видны пустынные Дезерташ, а в двух с половиной часах на пароме лежит Порту-Санту с золотым пляжем. Острова очень разные по возрасту, природе и характеру. Разберёмся, чем они отличаются и как увидеть каждый.",
        sections: [
          {
            heading: "Из чего состоит архипелаг",
            paragraphs: [
              "В архипелаг входят Мадейра, Порту-Санту, три острова Дезерташ — Ильеу-Шан, Дезерта-Гранде и Бужиу — и далеко на юге острова Селваженш. Живут люди только на Мадейре и Порту-Санту. На Дезерта-Гранде и Селважен-Гранде постоянно дежурят только инспекторы заповедников.",
              "Мадейра — самый большой остров, около 736 км². Порту-Санту в семнадцать раз меньше, около 42 км², а все Дезерташ вместе — около 14,5 км².",
            ],
          },
          {
            heading: "Как появились острова",
            paragraphs: [
              "Все острова вулканические: они выросли со дна океана с глубины около 4000 метров. Первым над водой поднялся Порту-Санту — его вулканы работали примерно 11–14 миллионов лет назад. С тех пор ветер и море сильно его сточили, поэтому остров пологий, а из разрушенных пород и ракушек образовался песчаный пляж.",
              "Мадейра намного моложе: её надводная часть начала расти около 7 миллионов лет назад, и вулканы здесь затихли совсем недавно по геологическим меркам. Поэтому на Мадейре высокие острые горы, глубокие ущелья и почти нет песка.",
              "Дезерташ — продолжение того же вулканического хребта, что и Мадейра: между ними под водой сплошная гряда, а Порту-Санту отделён глубиной больше 2000 метров. Дезерташ поднялись из моря около 3,6–3,2 миллиона лет назад.",
            ],
          },
          {
            heading: "Чем отличаются три острова",
            paragraphs: [],
            list: [
              "Мадейра — горы до 1862 метров (Пику-Руйву), реликтовый лавровый лес, левады, зелёный влажный север и солнечный юг. Здесь живёт почти всё население архипелага.",
              "Порту-Санту — сухой и пологий остров с пляжем золотого песка длиной 9 километров. Около пяти тысяч жителей, тишина и спокойное море.",
              "Дезерташ — необитаемые обрывистые острова, природный заповедник. Здесь живёт тюлень-монах — самый редкий тюлень Европы, а на Дезерта-Гранде — гигантский паук-волк, которого нет больше нигде в мире.",
            ],
          },
          {
            heading: "Мадейра: что посмотреть",
            paragraphs: [
              "Мадейра — остров для тех, кто любит горы и дорогу. Рассвет над облаками на Пику-ду-Арейру, тропа по хребту до Пику-Руйву, левады через лавровый лес, водопады 25 источников и Калдейран-Верде.",
              "На побережье — стеклянная площадка Кабу-Жиран, лавовые бассейны Порту-Мониша, чёрный пляж Сейшала и красные скалы мыса Сан-Лоуренсу на востоке. С этого мыса как раз хорошо видны Дезерташ.",
            ],
          },
          {
            heading: "Порту-Санту: что посмотреть",
            paragraphs: [
              "Главное на Порту-Санту — пляж: 9 километров мягкого песка вдоль всего южного берега и спокойное море. Но остров интересен не только пляжем.",
              "В городке Вила-Балейра стоят церковь Носса-Сеньора-да-Пьедаде, построенная в 1430–1446 годах, и дом-музей Колумба: по преданию, мореплаватель жил здесь с женой. У Пику-ди-Ана-Феррейра видны базальтовые столбы, похожие на трубы органа, со смотровой Портела — ветряные мельницы и весь пляж, а на мысе Понта-да-Калета песок заканчивается скалами напротив островка.",
              "Добраться можно паромом Lobo Marinho из Фуншала — около двух с половиной часов в одну сторону — или самолётом. Паром ходит не каждый день и раз в год встаёт на ремонт, обычно в начале года.",
            ],
          },
          {
            heading: "Дезерташ: природа и как туда попасть",
            paragraphs: [
              "Дезерташ — природный заповедник с 1990-х годов. Он охраняет и сушу, и море вокруг островов до глубины 100 метров, всего около 11 500 гектаров. Главная причина — тюлень-монах: в 1988 году у Дезерташ оставалось всего около шести животных, сейчас в архипелаге их около тридцати.",
              "На берег можно сойти только на Дезерта-Гранде, в бухте Дока, где стоит станция инспекторов. Попасть туда можно только на лодке лицензированного оператора из марины Фуншала: это целый день в море, а на суше — несколько часов. При сильной волне выходы отменяют. Тюленя увидеть не гарантируют: если он рядом, к нему не приближаются.",
            ],
          },
          {
            heading: "Какие туры есть на каждом острове",
            paragraphs: [],
            list: [
              "Мадейра — индивидуальные экскурсии на машине: горы и рассвет, левады и водопады, запад с лавовыми бассейнами, восток и север, вся Мадейра за один день.",
              "Порту-Санту — день на соседнем острове: утренний паром из Фуншала, пляж, смотровые, Вила-Балейра с домом Колумба и вечерний паром обратно.",
              "Дезерташ — морская прогулка на целый день с лицензированным оператором из марины Фуншала. Я могу отвезти вас к марине и забрать вечером.",
            ],
          },
          {
            heading: "Какой остров кому подходит",
            paragraphs: [],
            list: [
              "Мадейра — тем, кто хочет гор, троп, видов и разной погоды за один день. На неделю на архипелаге это главный остров.",
              "Порту-Санту — семьям с детьми и тем, кто хочет просто пляж и тишину. Хватит одного дня, а для отдыха у моря — нескольких.",
              "Дезерташ — любителям моря и дикой природы, которые нормально переносят качку и готовы к тому, что выход может отмениться из-за погоды.",
            ],
          },
          {
            heading: "Как я вожу гостей",
            paragraphs: [
              "Я живу на Мадейре и вожу гостей по острову на своей машине, до четырёх человек. На Порту-Санту мы едем вместе: я везу машину на пароме, и на острове мы ни от кого не зависим. Напишите, сколько у вас дней и что хочется увидеть, — подскажу, как совместить острова и подстроить маршрут под погоду.",
            ],
          },
        ],
        cta: "Обсудить поездку на Порту-Санту или по Мадейре",
      },
      uk: {
        title:
          "Острови Мадейри: Мадейра, Порту-Санту і Дезерташ — чим відрізняються і куди поїхати",
        seoTitle: "Острови Мадейри: Порту-Санту, Дезерташ і Мадейра — що подивитися",
        description:
          "З чого складається архіпелаг Мадейра, як з'явилися острови, чим відрізняються Мадейра, Порту-Санту і Дезерташ, що подивитися на кожному, які є тури і кому який острів підходить.",
        lead: "Мадейра — це не один острів, а цілий архіпелаг. З південного берега в ясний день видно безлюдні Дезерташ, а за дві з половиною години поромом лежить Порту-Санту із золотим пляжем. Острови дуже різні за віком, природою і характером. Розберімося, чим вони відрізняються і як побачити кожен.",
        sections: [
          {
            heading: "З чого складається архіпелаг",
            paragraphs: [
              "До архіпелагу входять Мадейра, Порту-Санту, три острови Дезерташ — Ільєу-Шан, Дезерта-Гранде і Бужіу — і далеко на півдні острови Селважеш. Люди живуть лише на Мадейрі та Порту-Санту. На Дезерта-Гранде і Селважен-Гранде постійно чергують тільки інспектори заповідників.",
              "Мадейра — найбільший острів, близько 736 км². Порту-Санту в сімнадцять разів менший, близько 42 км², а всі Дезерташ разом — близько 14,5 км².",
            ],
          },
          {
            heading: "Як з'явилися острови",
            paragraphs: [
              "Усі острови вулканічні: вони виросли з дна океану з глибини близько 4000 метрів. Першим над водою піднявся Порту-Санту — його вулкани діяли приблизно 11–14 мільйонів років тому. Відтоді вітер і море сильно його сточили, тому острів пологий, а з подрібнених порід і черепашок утворився піщаний пляж.",
              "Мадейра значно молодша: її надводна частина почала рости близько 7 мільйонів років тому, а вулкани тут затихли зовсім нещодавно за геологічними мірками. Тому на Мадейрі високі гострі гори, глибокі ущелини й майже немає піску.",
              "Дезерташ — продовження того самого вулканічного хребта, що й Мадейра: між ними під водою суцільна гряда, а Порту-Санту відокремлений глибиною понад 2000 метрів. Дезерташ піднялися з моря близько 3,6–3,2 мільйона років тому.",
            ],
          },
          {
            heading: "Чим відрізняються три острови",
            paragraphs: [],
            list: [
              "Мадейра — гори до 1862 метрів (Піку-Руйву), реліктовий лавровий ліс, левади, зелена волога північ і сонячний південь. Тут живе майже все населення архіпелагу.",
              "Порту-Санту — сухий і пологий острів із пляжем золотого піску завдовжки 9 кілометрів. Близько п'яти тисяч жителів, тиша і спокійне море.",
              "Дезерташ — безлюдні урвисті острови, природний заповідник. Тут живе тюлень-монах — найрідкісніший тюлень Європи, а на Дезерта-Гранде — гігантський павук-вовк, якого більше немає ніде у світі.",
            ],
          },
          {
            heading: "Мадейра: що подивитися",
            paragraphs: [
              "Мадейра — острів для тих, хто любить гори й дорогу. Світанок над хмарами на Піку-ду-Арейру, стежка хребтом до Піку-Руйву, левади крізь лавровий ліс, водоспади 25 джерел і Калдейран-Верде.",
              "На узбережжі — скляний майданчик Кабу-Жиран, лавові басейни Порту-Моніша, чорний пляж Сейшала і червоні скелі мису Сан-Лоуренсу на сході. З цього мису якраз добре видно Дезерташ.",
            ],
          },
          {
            heading: "Порту-Санту: що подивитися",
            paragraphs: [
              "Головне на Порту-Санту — пляж: 9 кілометрів м'якого піску вздовж усього південного берега і спокійне море. Але острів цікавий не лише пляжем.",
              "У містечку Віла-Балейра стоять церква Носса-Сеньйора-да-Пʼєдаде, збудована в 1430–1446 роках, і будинок-музей Колумба: за переказом, мореплавець жив тут із дружиною. Біля Піку-ді-Ана-Феррейра видно базальтові стовпи, схожі на труби органа, з оглядового майданчика Портела — вітряки і весь пляж, а на мисі Понта-да-Калета пісок закінчується скелями навпроти острівця.",
              "Дістатися можна поромом Lobo Marinho з Фуншала — близько двох з половиною годин в один бік — або літаком. Пором ходить не щодня і раз на рік стає на ремонт, зазвичай на початку року.",
            ],
          },
          {
            heading: "Дезерташ: природа і як туди потрапити",
            paragraphs: [
              "Дезерташ — природний заповідник з 1990-х років. Він охороняє і суходіл, і море навколо островів до глибини 100 метрів, усього близько 11 500 гектарів. Головна причина — тюлень-монах: у 1988 році біля Дезерташ залишалося лише близько шести тварин, зараз в архіпелазі їх близько тридцяти.",
              "Зійти на берег можна тільки на Дезерта-Гранде, у бухті Дока, де стоїть станція інспекторів. Потрапити туди можна лише на човні ліцензованого оператора з марини Фуншала: це цілий день у морі, а на суші — кілька годин. За сильної хвилі виходи скасовують. Побачити тюленя не гарантують: якщо він поруч, до нього не наближаються.",
            ],
          },
          {
            heading: "Які тури є на кожному острові",
            paragraphs: [],
            list: [
              "Мадейра — індивідуальні екскурсії на машині: гори і світанок, левади і водоспади, захід із лавовими басейнами, схід і північ, уся Мадейра за один день.",
              "Порту-Санту — день на сусідньому острові: ранковий пором із Фуншала, пляж, оглядові майданчики, Віла-Балейра з будинком Колумба і вечірній пором назад.",
              "Дезерташ — морська прогулянка на цілий день із ліцензованим оператором з марини Фуншала. Я можу відвезти вас до марини й забрати ввечері.",
            ],
          },
          {
            heading: "Який острів кому підходить",
            paragraphs: [],
            list: [
              "Мадейра — тим, хто хоче гір, стежок, краєвидів і різної погоди за один день. На тиждень на архіпелазі це головний острів.",
              "Порту-Санту — сім'ям із дітьми і тим, хто хоче просто пляж і тишу. Для знайомства вистачить одного дня, а для відпочинку біля моря — кількох.",
              "Дезерташ — любителям моря і дикої природи, які нормально переносять хитавицю і готові до того, що вихід можуть скасувати через погоду.",
            ],
          },
          {
            heading: "Як я вожу гостей",
            paragraphs: [
              "Я живу на Мадейрі й вожу гостей островом на своїй машині, до чотирьох осіб. На Порту-Санту ми їдемо разом: я везу машину на поромі, і на острові ми ні від кого не залежимо. Напишіть, скільки у вас днів і що хочеться побачити, — підкажу, як поєднати острови й підлаштувати маршрут під погоду.",
            ],
          },
        ],
        cta: "Обговорити поїздку на Порту-Санту або Мадейрою",
      },
      be: {
        title:
          "Астравы Мадэйры: Мадэйра, Порту-Санту і Дэзерташ — чым адрозніваюцца і куды паехаць",
        seoTitle: "Астравы Мадэйры: Порту-Санту, Дэзерташ і Мадэйра — што паглядзець",
        description:
          "З чаго складаецца архіпелаг Мадэйра, як з'явіліся астравы, чым адрозніваюцца Мадэйра, Порту-Санту і Дэзерташ, што паглядзець на кожным, якія ёсць туры і каму які востраў падыходзіць.",
        lead: "Мадэйра — гэта не адзін востраў, а цэлы архіпелаг. З паўднёвага берага ў ясны дзень бачныя бязлюдныя Дэзерташ, а за дзве з паловай гадзіны паромам ляжыць Порту-Санту з залатым пляжам. Астравы вельмі розныя па ўзросце, прыродзе і характары. Разбярэмся, чым яны адрозніваюцца і як убачыць кожны.",
        sections: [
          {
            heading: "З чаго складаецца архіпелаг",
            paragraphs: [
              "У архіпелаг уваходзяць Мадэйра, Порту-Санту, тры астравы Дэзерташ — Ільеу-Шан, Дэзерта-Грандэ і Бужыу — і далёка на поўдні астравы Сэлважэнш. Людзі жывуць толькі на Мадэйры і Порту-Санту. На Дэзерта-Грандэ і Сэлважэн-Грандэ пастаянна дзяжураць толькі інспектары запаведнікаў.",
              "Мадэйра — самы вялікі востраў, каля 736 км². Порту-Санту ў семнаццаць разоў меншы, каля 42 км², а ўсе Дэзерташ разам — каля 14,5 км².",
            ],
          },
          {
            heading: "Як з'явіліся астравы",
            paragraphs: [
              "Усе астравы вулканічныя: яны выраслі з дна акіяна з глыбіні каля 4000 метраў. Першым над вадой падняўся Порту-Санту — яго вулканы дзейнічалі прыкладна 11–14 мільёнаў гадоў таму. З таго часу вецер і мора моцна яго сцерлі, таму востраў пакаты, а з раздробленых парод і ракавін утварыўся пясчаны пляж.",
              "Мадэйра значна маладзейшая: яе надводная частка пачала расці каля 7 мільёнаў гадоў таму, а вулканы тут сціхлі зусім нядаўна па геалагічных мерках. Таму на Мадэйры высокія вострыя горы, глыбокія цясніны і амаль няма пяску.",
              "Дэзерташ — працяг таго ж вулканічнага хрыбта, што і Мадэйра: паміж імі пад вадой суцэльная града, а Порту-Санту аддзелены глыбінёй больш за 2000 метраў. Дэзерташ падняліся з мора каля 3,6–3,2 мільёна гадоў таму.",
            ],
          },
          {
            heading: "Чым адрозніваюцца тры астравы",
            paragraphs: [],
            list: [
              "Мадэйра — горы да 1862 метраў (Піку-Руйву), рэліктавы лаўровы лес, левады, зялёная вільготная поўнач і сонечны поўдзень. Тут жыве амаль усё насельніцтва архіпелага.",
              "Порту-Санту — сухі і пакаты востраў з пляжам залатога пяску даўжынёй 9 кіламетраў. Каля пяці тысяч жыхароў, цішыня і спакойнае мора.",
              "Дэзерташ — бязлюдныя абрывістыя астравы, прыродны запаведнік. Тут жыве цюлень-манах — самы рэдкі цюлень Еўропы, а на Дэзерта-Грандэ — гіганцкі павук-воўк, якога больш няма нідзе ў свеце.",
            ],
          },
          {
            heading: "Мадэйра: што паглядзець",
            paragraphs: [
              "Мадэйра — востраў для тых, хто любіць горы і дарогу. Узыход сонца над аблокамі на Піку-ду-Арэйру, сцежка па хрыбце да Піку-Руйву, левады праз лаўровы лес, вадаспады 25 крыніц і Калдэйран-Вердэ.",
              "На ўзбярэжжы — шкляная пляцоўка Кабу-Жыран, лававыя басейны Порту-Моніша, чорны пляж Сейшала і чырвоныя скалы мыса Сан-Лаурэнсу на ўсходзе. З гэтага мыса якраз добра бачныя Дэзерташ.",
            ],
          },
          {
            heading: "Порту-Санту: што паглядзець",
            paragraphs: [
              "Галоўнае на Порту-Санту — пляж: 9 кіламетраў мяккага пяску ўздоўж усяго паўднёвага берага і спакойнае мора. Але востраў цікавы не толькі пляжам.",
              "У мястэчку Віла-Баляйра стаяць царква Носа-Сеньёра-да-Пʼедадэ, пабудаваная ў 1430–1446 гадах, і дом-музей Калумба: паводле падання, марэплавец жыў тут з жонкай. Каля Піку-дзі-Ана-Фярэйра бачныя базальтавыя слупы, падобныя на трубы аргана, з агляднай пляцоўкі Партэла — ветракі і ўвесь пляж, а на мысе Понта-да-Калета пясок заканчваецца скаламі насупраць астраўка.",
              "Дабрацца можна паромам Lobo Marinho з Фуншала — каля дзвюх з паловай гадзін у адзін бок — або самалётам. Паром ходзіць не кожны дзень і раз на год становіцца на рамонт, звычайна на пачатку года.",
            ],
          },
          {
            heading: "Дэзерташ: прырода і як туды трапіць",
            paragraphs: [
              "Дэзерташ — прыродны запаведнік з 1990-х гадоў. Ён ахоўвае і сушу, і мора вакол астравоў да глыбіні 100 метраў, усяго каля 11 500 гектараў. Галоўная прычына — цюлень-манах: у 1988 годзе каля Дэзерташ заставалася толькі каля шасці жывёл, цяпер у архіпелагу іх каля трыццаці.",
              "Сысці на бераг можна толькі на Дэзерта-Грандэ, у бухце Дока, дзе стаіць станцыя інспектараў. Трапіць туды можна толькі на лодцы ліцэнзаванага аператара з марыны Фуншала: гэта цэлы дзень у моры, а на сушы — некалькі гадзін. Пры моцнай хвалі выхады адмяняюць. Убачыць цюленя не гарантуюць: калі ён побач, да яго не набліжаюцца.",
            ],
          },
          {
            heading: "Якія туры ёсць на кожным востраве",
            paragraphs: [],
            list: [
              "Мадэйра — індывідуальныя экскурсіі на машыне: горы і ўзыход сонца, левады і вадаспады, захад з лававымі басейнамі, усход і поўнач, уся Мадэйра за адзін дзень.",
              "Порту-Санту — дзень на суседнім востраве: ранішні паром з Фуншала, пляж, аглядныя пляцоўкі, Віла-Баляйра з домам Калумба і вячэрні паром назад.",
              "Дэзерташ — марская прагулка на цэлы дзень з ліцэнзаваным аператарам з марыны Фуншала. Я магу адвезці вас да марыны і забраць увечары.",
            ],
          },
          {
            heading: "Які востраў каму падыходзіць",
            paragraphs: [],
            list: [
              "Мадэйра — тым, хто хоча гор, сцежак, краявідаў і рознага надвор'я за адзін дзень. На тыдзень на архіпелагу гэта галоўны востраў.",
              "Порту-Санту — сем'ям з дзецьмі і тым, хто хоча проста пляж і цішыню. Каб пазнаёміцца, хопіць аднаго дня, а для адпачынку ля мора — некалькіх.",
              "Дэзерташ — аматарам мора і дзікай прыроды, якія нармальна пераносяць качку і гатовыя да таго, што выхад могуць адмяніць з-за надвор'я.",
            ],
          },
          {
            heading: "Як я вожу гасцей",
            paragraphs: [
              "Я жыву на Мадэйры і вожу гасцей па востраве на сваёй машыне, да чатырох чалавек. На Порту-Санту мы едзем разам: я вязу машыну на пароме, і на востраве мы ні ад кога не залежым. Напішыце, колькі ў вас дзён і што хочацца ўбачыць, — падкажу, як спалучыць астравы і падладзіць маршрут пад надвор'е.",
            ],
          },
        ],
        cta: "Абмеркаваць паездку на Порту-Санту або па Мадэйры",
      },
      en: {
        title:
          "The Madeira Islands: Madeira, Porto Santo and the Desertas — how they differ and where to go",
        seoTitle: "Madeira Islands: Porto Santo, Desertas and Madeira — what to see",
        description:
          "What the Madeira archipelago is made of, how the islands formed, how Madeira, Porto Santo and the Desertas differ, what to see on each, which tours exist and who each island suits.",
        lead: "Madeira is not one island but an archipelago. On a clear day the empty Desertas are visible from the south coast, and two and a half hours away by ferry lies Porto Santo with its golden beach. The islands differ a lot in age, nature and character. Here is how they differ and how to see each one.",
        sections: [
          {
            heading: "What the archipelago is made of",
            paragraphs: [
              "The archipelago includes Madeira, Porto Santo, the three Desertas islands — Ilhéu Chão, Deserta Grande and Bugio — and, far to the south, the Selvagens. People live only on Madeira and Porto Santo. On Deserta Grande and Selvagem Grande only nature wardens are permanently stationed.",
              "Madeira is the largest island, about 736 km². Porto Santo is seventeen times smaller, about 42 km², and all the Desertas together cover about 14.5 km².",
            ],
          },
          {
            heading: "How the islands formed",
            paragraphs: [
              "All the islands are volcanic: they rose from the ocean floor at a depth of about 4,000 metres. Porto Santo came up first — its volcanoes were active roughly 11–14 million years ago. Since then wind and sea have worn it down, so the island is gently rolling, and broken rock and shells have turned into a sandy beach.",
              "Madeira is much younger: the part above sea level began to grow about 7 million years ago, and its volcanoes went quiet only recently in geological terms. That is why Madeira has high, sharp mountains, deep ravines and almost no sand.",
              "The Desertas continue the same volcanic ridge as Madeira: a continuous ridge runs under the sea between them, while Porto Santo is separated by depths of more than 2,000 metres. The Desertas rose from the sea about 3.6–3.2 million years ago.",
            ],
          },
          {
            heading: "How the three islands differ",
            paragraphs: [],
            list: [
              "Madeira — mountains up to 1,862 metres (Pico Ruivo), ancient laurel forest, levadas, a green, damp north and a sunny south. Almost the whole population of the archipelago lives here.",
              "Porto Santo — a dry, gently rolling island with a golden sand beach 9 kilometres long. About five thousand inhabitants, quiet and a calm sea.",
              "The Desertas — uninhabited islands with sheer cliffs, a nature reserve. The Mediterranean monk seal, Europe's rarest seal, lives here, and on Deserta Grande a giant wolf spider found nowhere else in the world.",
            ],
          },
          {
            heading: "Madeira: what to see",
            paragraphs: [
              "Madeira is the island for people who love mountains and the road. Sunrise above the clouds at Pico do Areeiro, the ridge trail to Pico Ruivo, levadas through the laurel forest, the 25 Fontes and Caldeirão Verde waterfalls.",
              "On the coast: the Cabo Girão glass skywalk, the lava pools of Porto Moniz, Seixal's black beach and the red cliffs of Ponta de São Lourenço in the east. From that headland you also get a good view of the Desertas.",
            ],
          },
          {
            heading: "Porto Santo: what to see",
            paragraphs: [
              "The main thing on Porto Santo is the beach: 9 kilometres of soft sand along the whole south coast and a calm sea. But the island is more than its beach.",
              "In the town of Vila Baleira stand the church of Nossa Senhora da Piedade, built in 1430–1446, and Columbus House: according to tradition, the navigator lived here with his wife. At Pico de Ana Ferreira you can see basalt columns that look like organ pipes, from the Portela viewpoint the windmills and the whole beach, and at Ponta da Calheta the sand ends in rocks facing a small islet.",
              "You get there on the Lobo Marinho ferry from Funchal — about two and a half hours each way — or by plane. The ferry does not sail every day and stops once a year for maintenance, usually early in the year.",
            ],
          },
          {
            heading: "The Desertas: nature and how to get there",
            paragraphs: [
              "The Desertas have been a nature reserve since the 1990s. It protects both the land and the sea around the islands down to 100 metres, about 11,500 hectares in all. The main reason is the monk seal: in 1988 only about six animals were left around the Desertas; today there are about thirty in the archipelago.",
              "You can only go ashore on Deserta Grande, in the bay of Doca, where the wardens' station stands. The only way there is a boat with a licensed operator from Funchal marina: a whole day at sea and a few hours on land. Trips are cancelled when the sea is rough. Seeing a seal is not guaranteed, and if one is nearby, boats keep their distance.",
            ],
          },
          {
            heading: "Which tours each island offers",
            paragraphs: [],
            list: [
              "Madeira — private tours by car: mountains and sunrise, levadas and waterfalls, the west with its lava pools, the east and north, the whole of Madeira in one day.",
              "Porto Santo — a day on the neighbouring island: the morning ferry from Funchal, the beach, viewpoints, Vila Baleira with Columbus House and the evening ferry back.",
              "The Desertas — a full-day boat trip with a licensed operator from Funchal marina. I can drive you to the marina and pick you up in the evening.",
            ],
          },
          {
            heading: "Which island suits whom",
            paragraphs: [],
            list: [
              "Madeira — for anyone who wants mountains, trails, views and several kinds of weather in one day. For a week in the archipelago, this is the main island.",
              "Porto Santo — for families with children and anyone who simply wants a beach and quiet. One day is enough to see it; for a beach holiday, stay a few days.",
              "The Desertas — for lovers of the sea and wildlife who cope well with a rolling boat and accept that the trip may be cancelled because of the weather.",
            ],
          },
          {
            heading: "How I show guests the islands",
            paragraphs: [
              "I live on Madeira and drive guests around the island in my own car, up to four people. We go to Porto Santo together: I take the car on the ferry, so on the island we don't depend on anyone. Tell me how many days you have and what you'd like to see, and I'll suggest how to combine the islands and fit the route to the weather.",
            ],
          },
        ],
        cta: "Plan a day on Porto Santo or around Madeira",
      },
      de: {
        title:
          "Die Inseln Madeiras: Madeira, Porto Santo und die Desertas — Unterschiede und Ausflüge",
        seoTitle: "Inseln Madeiras: Porto Santo, Desertas und Madeira — Sehenswertes",
        description:
          "Woraus der Madeira-Archipel besteht, wie die Inseln entstanden sind, worin sich Madeira, Porto Santo und die Desertas unterscheiden, was es jeweils zu sehen gibt, welche Touren es gibt und für wen sich welche Insel eignet.",
        lead: "Madeira ist nicht eine Insel, sondern ein Archipel. An klaren Tagen sieht man von der Südküste die leeren Desertas, und zweieinhalb Stunden mit der Fähre entfernt liegt Porto Santo mit seinem goldenen Strand. Die Inseln unterscheiden sich stark in Alter, Natur und Charakter. Hier erfahren Sie, worin, und wie Sie jede davon sehen.",
        sections: [
          {
            heading: "Woraus der Archipel besteht",
            paragraphs: [
              "Zum Archipel gehören Madeira, Porto Santo, die drei Desertas-Inseln — Ilhéu Chão, Deserta Grande und Bugio — und weit im Süden die Selvagens. Bewohnt sind nur Madeira und Porto Santo. Auf Deserta Grande und Selvagem Grande sind lediglich Naturschutzwärter ständig stationiert.",
              "Madeira ist mit etwa 736 km² die größte Insel. Porto Santo ist siebzehnmal kleiner, etwa 42 km², und alle Desertas zusammen haben rund 14,5 km².",
            ],
          },
          {
            heading: "Wie die Inseln entstanden sind",
            paragraphs: [
              "Alle Inseln sind vulkanisch: Sie wuchsen aus etwa 4.000 Metern Tiefe vom Meeresboden empor. Als erste tauchte Porto Santo auf — seine Vulkane waren vor etwa 11–14 Millionen Jahren aktiv. Seitdem haben Wind und Meer die Insel stark abgetragen; sie ist flach gewellt, und aus zerkleinertem Gestein und Muscheln entstand ein Sandstrand.",
              "Madeira ist viel jünger: Der Teil über dem Meer begann vor etwa 7 Millionen Jahren zu wachsen, und die Vulkane sind erdgeschichtlich erst vor kurzem verstummt. Deshalb hat Madeira hohe, scharfe Berge, tiefe Schluchten und kaum Sand.",
              "Die Desertas setzen denselben vulkanischen Rücken fort wie Madeira: Unter Wasser verbindet sie ein durchgehender Kamm, während Porto Santo durch Tiefen von über 2.000 Metern getrennt ist. Die Desertas stiegen vor etwa 3,6–3,2 Millionen Jahren aus dem Meer.",
            ],
          },
          {
            heading: "Worin sich die drei Inseln unterscheiden",
            paragraphs: [],
            list: [
              "Madeira — Berge bis 1.862 Meter (Pico Ruivo), uralter Lorbeerwald, Levadas, ein grüner, feuchter Norden und ein sonniger Süden. Hier lebt fast die gesamte Bevölkerung des Archipels.",
              "Porto Santo — eine trockene, flach gewellte Insel mit einem 9 Kilometer langen goldenen Sandstrand. Rund fünftausend Einwohner, Ruhe und ein ruhiges Meer.",
              "Die Desertas — unbewohnte Inseln mit steilen Klippen, ein Naturreservat. Hier lebt die Mittelmeer-Mönchsrobbe, Europas seltenste Robbe, und auf Deserta Grande eine riesige Wolfspinne, die es sonst nirgends auf der Welt gibt.",
            ],
          },
          {
            heading: "Madeira: Sehenswertes",
            paragraphs: [
              "Madeira ist die Insel für alle, die Berge und Straßen lieben. Sonnenaufgang über den Wolken am Pico do Areeiro, der Gratweg zum Pico Ruivo, Levadas durch den Lorbeerwald, die Wasserfälle der 25 Fontes und des Caldeirão Verde.",
              "An der Küste: die Glasplattform am Cabo Girão, die Lavapools von Porto Moniz, der schwarze Strand von Seixal und die roten Klippen der Ponta de São Lourenço im Osten. Von dieser Landspitze aus sieht man auch die Desertas gut.",
            ],
          },
          {
            heading: "Porto Santo: Sehenswertes",
            paragraphs: [
              "Das Wichtigste auf Porto Santo ist der Strand: 9 Kilometer weicher Sand entlang der ganzen Südküste und ein ruhiges Meer. Doch die Insel bietet mehr als nur Strand.",
              "Im Städtchen Vila Baleira stehen die 1430–1446 erbaute Kirche Nossa Senhora da Piedade und das Kolumbushaus: Der Überlieferung nach lebte der Seefahrer hier mit seiner Frau. Am Pico de Ana Ferreira sieht man Basaltsäulen, die wie Orgelpfeifen aussehen, vom Aussichtspunkt Portela die Windmühlen und den ganzen Strand, und an der Ponta da Calheta endet der Sand in Felsen gegenüber einer kleinen Insel.",
              "Man erreicht die Insel mit der Fähre Lobo Marinho ab Funchal — etwa zweieinhalb Stunden pro Strecke — oder mit dem Flugzeug. Die Fähre fährt nicht täglich und geht einmal im Jahr in die Wartung, meist zu Jahresbeginn.",
            ],
          },
          {
            heading: "Die Desertas: Natur und Anreise",
            paragraphs: [
              "Die Desertas sind seit den 1990er-Jahren ein Naturreservat. Geschützt sind das Land und das Meer rund um die Inseln bis in 100 Meter Tiefe, insgesamt etwa 11.500 Hektar. Hauptgrund ist die Mönchsrobbe: 1988 gab es an den Desertas nur noch etwa sechs Tiere, heute sind es im Archipel rund dreißig.",
              "An Land gehen darf man nur auf Deserta Grande, in der Bucht Doca, wo die Station der Wärter steht. Dorthin kommt man nur mit dem Boot eines lizenzierten Anbieters ab der Marina von Funchal: ein ganzer Tag auf See und einige Stunden an Land. Bei starkem Seegang fallen Fahrten aus. Eine Robbe zu sehen ist nicht garantiert, und wenn eine in der Nähe ist, halten Boote Abstand.",
            ],
          },
          {
            heading: "Welche Touren es auf jeder Insel gibt",
            paragraphs: [],
            list: [
              "Madeira — private Touren mit dem Auto: Berge und Sonnenaufgang, Levadas und Wasserfälle, der Westen mit den Lavapools, Osten und Norden, ganz Madeira an einem Tag.",
              "Porto Santo — ein Tag auf der Nachbarinsel: Morgenfähre ab Funchal, Strand, Aussichtspunkte, Vila Baleira mit dem Kolumbushaus und Abendfähre zurück.",
              "Die Desertas — ein ganztägiger Bootsausflug mit einem lizenzierten Anbieter ab der Marina von Funchal. Ich kann Sie zur Marina bringen und am Abend abholen.",
            ],
          },
          {
            heading: "Welche Insel zu wem passt",
            paragraphs: [],
            list: [
              "Madeira — für alle, die Berge, Wege, Ausblicke und mehrere Wetterlagen an einem Tag wollen. Bei einer Woche im Archipel ist das die Hauptinsel.",
              "Porto Santo — für Familien mit Kindern und alle, die einfach Strand und Ruhe suchen. Ein Tag reicht zum Kennenlernen, für Badeurlaub ein paar Tage.",
              "Die Desertas — für Meeres- und Naturfreunde, die Seegang gut vertragen und damit rechnen, dass die Fahrt wetterbedingt ausfallen kann.",
            ],
          },
          {
            heading: "Wie ich Gäste über die Inseln führe",
            paragraphs: [
              "Ich lebe auf Madeira und fahre Gäste im eigenen Auto über die Insel, bis zu vier Personen; die Touren finden auf Englisch statt. Nach Porto Santo fahren wir gemeinsam: Ich nehme das Auto mit auf die Fähre, sodass wir auf der Insel von niemandem abhängig sind. Schreiben Sie mir, wie viele Tage Sie haben und was Sie sehen möchten — ich schlage vor, wie sich die Inseln verbinden lassen und die Route zum Wetter passt.",
            ],
          },
        ],
        cta: "Einen Tag auf Porto Santo oder Madeira planen",
      },
      fr: {
        title:
          "Les îles de Madère : Madère, Porto Santo et les Desertas — différences et excursions",
        seoTitle: "Îles de Madère : Porto Santo, Desertas et Madère — que voir",
        description:
          "De quoi se compose l’archipel de Madère, comment les îles se sont formées, ce qui distingue Madère, Porto Santo et les Desertas, que voir sur chacune, quelles excursions existent et à qui chaque île convient.",
        lead: "Madère n’est pas une île mais un archipel. Par temps clair, on voit depuis la côte sud les Desertas désertes, et à deux heures et demie de ferry se trouve Porto Santo et sa plage dorée. Les îles diffèrent beaucoup par leur âge, leur nature et leur caractère. Voici en quoi, et comment découvrir chacune.",
        sections: [
          {
            heading: "De quoi se compose l’archipel",
            paragraphs: [
              "L’archipel comprend Madère, Porto Santo, les trois îles Desertas — Ilhéu Chão, Deserta Grande et Bugio — et, loin au sud, les Selvagens. Seules Madère et Porto Santo sont habitées. Sur Deserta Grande et Selvagem Grande, seuls des gardes de la nature sont présents en permanence.",
              "Madère est la plus grande île, environ 736 km². Porto Santo est dix-sept fois plus petite, environ 42 km², et l’ensemble des Desertas couvre environ 14,5 km².",
            ],
          },
          {
            heading: "Comment les îles se sont formées",
            paragraphs: [
              "Toutes les îles sont volcaniques : elles se sont élevées depuis le fond de l’océan, à environ 4 000 mètres de profondeur. Porto Santo est apparue la première — ses volcans étaient actifs il y a environ 11 à 14 millions d’années. Depuis, le vent et la mer l’ont fortement érodée : l’île est douce et vallonnée, et la roche broyée et les coquillages ont formé une plage de sable.",
              "Madère est bien plus jeune : sa partie émergée a commencé à se former il y a environ 7 millions d’années, et ses volcans ne se sont tus que récemment à l’échelle géologique. C’est pourquoi Madère a de hautes montagnes acérées, des ravins profonds et presque pas de sable.",
              "Les Desertas prolongent la même dorsale volcanique que Madère : une crête continue les relie sous la mer, tandis que Porto Santo en est séparée par plus de 2 000 mètres de fond. Les Desertas sont sorties de la mer il y a environ 3,6 à 3,2 millions d’années.",
            ],
          },
          {
            heading: "Ce qui distingue les trois îles",
            paragraphs: [],
            list: [
              "Madère — des montagnes jusqu’à 1 862 mètres (Pico Ruivo), une forêt de lauriers millénaire, des levadas, un nord vert et humide et un sud ensoleillé. Presque toute la population de l’archipel vit ici.",
              "Porto Santo — une île sèche et douce, avec une plage de sable doré de 9 kilomètres. Environ cinq mille habitants, le calme et une mer tranquille.",
              "Les Desertas — des îles inhabitées aux falaises abruptes, une réserve naturelle. On y trouve le phoque moine, le phoque le plus rare d’Europe, et sur Deserta Grande une araignée-loup géante qui n’existe nulle part ailleurs au monde.",
            ],
          },
          {
            heading: "Madère : que voir",
            paragraphs: [
              "Madère est l’île de ceux qui aiment la montagne et la route. Le lever du soleil au-dessus des nuages au Pico do Areeiro, le sentier de crête jusqu’au Pico Ruivo, les levadas à travers la forêt de lauriers, les cascades des 25 Fontes et du Caldeirão Verde.",
              "Sur la côte : la plateforme de verre de Cabo Girão, les piscines de lave de Porto Moniz, la plage noire de Seixal et les falaises rouges de la pointe de São Lourenço à l’est. Depuis ce cap, on voit aussi très bien les Desertas.",
            ],
          },
          {
            heading: "Porto Santo : que voir",
            paragraphs: [
              "L’essentiel à Porto Santo, c’est la plage : 9 kilomètres de sable fin le long de toute la côte sud et une mer calme. Mais l’île ne se résume pas à sa plage.",
              "Dans la petite ville de Vila Baleira se trouvent l’église Nossa Senhora da Piedade, construite en 1430–1446, et la maison de Colomb : selon la tradition, le navigateur y vécut avec son épouse. Au Pico de Ana Ferreira, on voit des colonnes de basalte semblables à des tuyaux d’orgue, depuis le belvédère de Portela les moulins à vent et toute la plage, et à Ponta da Calheta le sable s’achève sur des rochers face à un îlot.",
              "On s’y rend avec le ferry Lobo Marinho depuis Funchal — environ deux heures et demie par trajet — ou en avion. Le ferry ne navigue pas tous les jours et s’arrête une fois par an pour maintenance, généralement en début d’année.",
            ],
          },
          {
            heading: "Les Desertas : nature et accès",
            paragraphs: [
              "Les Desertas sont une réserve naturelle depuis les années 1990. Elle protège la terre et la mer autour des îles jusqu’à 100 mètres de profondeur, soit environ 11 500 hectares. La raison principale est le phoque moine : en 1988, il ne restait qu’environ six animaux autour des Desertas ; on en compte aujourd’hui une trentaine dans l’archipel.",
              "On ne peut débarquer que sur Deserta Grande, dans la baie de Doca, où se trouve la station des gardes. On n’y accède qu’en bateau avec un opérateur agréé depuis la marina de Funchal : une journée entière en mer et quelques heures à terre. Les sorties sont annulées par mer forte. Voir un phoque n’est pas garanti, et si l’un d’eux est proche, les bateaux gardent leurs distances.",
            ],
          },
          {
            heading: "Quelles excursions sur chaque île",
            paragraphs: [],
            list: [
              "Madère — des visites privées en voiture : montagnes et lever du soleil, levadas et cascades, l’ouest et ses piscines de lave, l’est et le nord, tout Madère en une journée.",
              "Porto Santo — une journée sur l’île voisine : ferry du matin depuis Funchal, plage, belvédères, Vila Baleira et la maison de Colomb, ferry du soir pour le retour.",
              "Les Desertas — une sortie en mer d’une journée avec un opérateur agréé depuis la marina de Funchal. Je peux vous conduire à la marina et revenir vous chercher le soir.",
            ],
          },
          {
            heading: "Quelle île pour qui",
            paragraphs: [],
            list: [
              "Madère — pour qui veut des montagnes, des sentiers, des panoramas et plusieurs météos en une journée. Pour une semaine dans l’archipel, c’est l’île principale.",
              "Porto Santo — pour les familles avec enfants et ceux qui cherchent simplement une plage et du calme. Une journée suffit pour la découvrir, quelques jours pour des vacances balnéaires.",
              "Les Desertas — pour les amoureux de la mer et de la nature sauvage qui supportent bien la houle et acceptent qu’une sortie puisse être annulée à cause de la météo.",
            ],
          },
          {
            heading: "Comment je fais découvrir les îles",
            paragraphs: [
              "Je vis à Madère et je fais découvrir l’île à mes hôtes dans ma propre voiture, jusqu’à quatre personnes ; les visites se font en anglais. Nous allons ensemble à Porto Santo : j’embarque la voiture sur le ferry, si bien que sur l’île nous ne dépendons de personne. Dites-moi combien de jours vous avez et ce que vous aimeriez voir — je vous proposerai comment combiner les îles et adapter l’itinéraire à la météo.",
            ],
          },
        ],
        cta: "Organiser une journée à Porto Santo ou à Madère",
      },
    },
  },
  {
    slug: "new-year-madeira",
    updated: "2026-12-10",
    imageId: "fireworks",
    relatedTours: ["christmas-lights", "funchal", "sunrise", "whole-island"],
    sources: [
      {
        label: "Visit Madeira — Natal e Fim de Ano",
        url: "https://visitmadeira.com/pt/a-acontecer/eventos/festas-de-natal-e-fim-de-ano/",
      },
      {
        label: "DNOTICIAS — 59 postos de fogo-de-artifício 2026/2027",
        url: "https://www.dnoticias.pt/2026/7/8/498305-madeira-tera-59-postos-de-lancamento-de-fogo-de-artificio-na-despedida-de-2026/",
      },
    ],
    copy: {
      en: {
        title: "New Year on Madeira 2026/2027: fireworks, lights and the festive programme",
        seoTitle: "Christmas & New Year in Funchal 2026/27: Market, Lights, Fireworks",
        description:
          "When the lights go on, where to watch the New Year fireworks in Funchal, what Market Night is and how to plan the festive days on Madeira.",
        lead: "From 1 December 2026 to 10 January 2027 Funchal is in festive mode: the lights, the Christmas market, Market Night and the New Year fireworks over the bay. Here is what happens when, and how to plan those days.",
        sections: [
          {
            heading: "The festive season: key dates",
            paragraphs: [
              "Madeira’s official festive programme runs from 1 December 2026 to 10 January 2027. The centre of Funchal and the slopes above the bay are lit up, and a Christmas market opens on Avenida Arriaga.",
            ],
            list: [
              "1 December — the Christmas lights are switched on in Funchal",
              "15–23 December — Missas do Parto: early-morning masses with singing in churches across the island",
              "23 December — Market Night (Noite do Mercado) at Mercado dos Lavradores: songs, food and crowds until morning",
              "31 December, midnight — the New Year fireworks over Funchal bay",
              "5 January — Cantar os Reis: carol singing on the eve of Epiphany",
            ],
          },
          {
            heading: "The New Year fireworks",
            paragraphs: [
              "Funchal’s fireworks are among the best known in the world. They start exactly at midnight and usually last about eight minutes. For 2027 the plan has 59 launch sites: 27 on the hillsides around the city, 25 along the seafront, 5 on platforms at sea and 2 on Porto Santo, so the display surrounds the whole bay.",
              "Cruise ships anchor in the bay for the night — in recent years there have been more than ten — and become part of the view.",
            ],
          },
          {
            heading: "Where to watch",
            paragraphs: [],
            list: [
              "Funchal seafront (Avenida do Mar) — at the heart of it but very crowded: arrive early, by 10–11 pm.",
              "Santa Catarina Park and the terraces above the port — a good view of the bay close to the centre.",
              "Viewpoints on the hills above the city, such as Pico dos Barcelos — you see the whole amphitheatre of lights, but parking fills up early.",
              "From the water — on a boat trip, if you book well ahead.",
            ],
          },
          {
            heading: "Weather and practical tips",
            paragraphs: [
              "December in Funchal averages around 18 °C, with daytime highs up to 21 °C. Winter storms do happen: last New Year’s Eve the programme was cut short by bad weather, although the fireworks still went ahead. Bring a waterproof jacket and keep an eye on the forecast.",
              "On New Year’s Eve some central streets are closed and free taxis are hard to find. Plan how you will get back to your hotel before the evening.",
            ],
          },
          {
            heading: "What to do during the day",
            paragraphs: [
              "The festive days are a good time to get out of the city: Pico do Areeiro in the morning, the Porto Moniz lava pools or the São Lourenço peninsula in the east. Pavel will plan the route around the weather and bring you back to Funchal for the evening programme.",
            ],
          },
        ],
        cta: "Planning the festive days on Madeira? Send a request — Pavel will suggest a route for a free day and tell you where best to watch the fireworks.",
      },
      de: {
        title: "Silvester auf Madeira 2026/2027: Feuerwerk, Lichter und das Festprogramm",
        seoTitle: "Weihnachten & Silvester in Funchal 2026/27: Markt, Lichter, Feuerwerk",
        description:
          "Wann die Lichter angehen, wo man das Silvesterfeuerwerk in Funchal sieht, was die Marktnacht ist und wie man die Festtage auf Madeira plant.",
        lead: "Vom 1. Dezember 2026 bis zum 10. Januar 2027 ist Funchal im Festmodus: Lichter, Weihnachtsmarkt, Marktnacht und das Silvesterfeuerwerk über der Bucht. Hier steht, was wann passiert und wie Sie diese Tage planen.",
        sections: [
          {
            heading: "Die Festzeit: wichtige Termine",
            paragraphs: [
              "Das offizielle Festprogramm Madeiras läuft vom 1. Dezember 2026 bis zum 10. Januar 2027. Das Zentrum von Funchal und die Hänge über der Bucht sind beleuchtet, und an der Avenida Arriaga öffnet ein Weihnachtsmarkt.",
            ],
            list: [
              "1. Dezember — die Weihnachtsbeleuchtung in Funchal wird eingeschaltet",
              "15.–23. Dezember — Missas do Parto: frühmorgendliche Messen mit Gesang in Kirchen auf der ganzen Insel",
              "23. Dezember — Marktnacht (Noite do Mercado) im Mercado dos Lavradores: Lieder, Essen und Trubel bis zum Morgen",
              "31. Dezember, Mitternacht — das Silvesterfeuerwerk über der Bucht von Funchal",
              "5. Januar — Cantar os Reis: Dreikönigssingen am Vorabend des Dreikönigstags",
            ],
          },
          {
            heading: "Das Silvesterfeuerwerk",
            paragraphs: [
              "Das Feuerwerk von Funchal gehört zu den bekanntesten der Welt. Es beginnt genau um Mitternacht und dauert meist etwa acht Minuten. Für 2027 sind 59 Abschussstellen geplant: 27 an den Hängen rund um die Stadt, 25 entlang der Uferpromenade, 5 auf Plattformen im Meer und 2 auf Porto Santo — so umrahmt das Feuerwerk die ganze Bucht.",
              "Kreuzfahrtschiffe ankern über Nacht in der Bucht — in den letzten Jahren waren es mehr als zehn — und werden Teil des Bildes.",
            ],
          },
          {
            heading: "Wo man zuschaut",
            paragraphs: [],
            list: [
              "Uferpromenade von Funchal (Avenida do Mar) — mittendrin, aber sehr voll: kommen Sie früh, bis 22–23 Uhr.",
              "Parque de Santa Catarina und die Terrassen über dem Hafen — guter Blick auf die Bucht nahe dem Zentrum.",
              "Aussichtspunkte auf den Hügeln über der Stadt, etwa Pico dos Barcelos — Sie sehen das ganze Lichteramphitheater, aber die Parkplätze sind früh voll.",
              "Vom Wasser aus — bei einer Bootsfahrt, wenn Sie früh genug buchen.",
            ],
          },
          {
            heading: "Wetter und praktische Tipps",
            paragraphs: [
              "Im Dezember liegt die Durchschnittstemperatur in Funchal bei etwa 18 °C, tagsüber bis 21 °C. Winterstürme kommen vor: Letztes Silvester wurde das Programm wegen schlechten Wetters gekürzt, das Feuerwerk fand aber trotzdem statt. Nehmen Sie eine Regenjacke mit und behalten Sie die Vorhersage im Blick.",
              "An Silvester sind einige zentrale Straßen gesperrt, und freie Taxis sind schwer zu finden. Planen Sie schon vor dem Abend, wie Sie zum Hotel zurückkommen.",
            ],
          },
          {
            heading: "Was man tagsüber unternimmt",
            paragraphs: [
              "Die Festtage eignen sich gut für einen Ausflug aus der Stadt: morgens der Pico do Areeiro, die Lavapools von Porto Moniz oder die Halbinsel São Lourenço im Osten. Pavel plant die Route passend zum Wetter und bringt Sie rechtzeitig zum Abendprogramm nach Funchal zurück.",
            ],
          },
        ],
        cta: "Sie planen die Festtage auf Madeira? Senden Sie eine Anfrage — Pavel schlägt eine Route für einen freien Tag vor und sagt Ihnen, wo man das Feuerwerk am besten sieht.",
      },
      fr: {
        title:
          "Nouvel An à Madère 2026/2027 : feu d’artifice, illuminations et programme des fêtes",
        seoTitle: "Noël et Nouvel An à Funchal 2026/27 : marché, lumières, feu d’artifice",
        description:
          "Quand s’allument les illuminations, où voir le feu d’artifice du Nouvel An à Funchal, ce qu’est la Nuit du marché et comment organiser les fêtes à Madère.",
        lead: "Du 1er décembre 2026 au 10 janvier 2027, Funchal est en fête : illuminations, marché de Noël, Nuit du marché et feu d’artifice du Nouvel An sur la baie. Voici ce qui se passe et quand, et comment organiser ces journées.",
        sections: [
          {
            heading: "La saison des fêtes : dates clés",
            paragraphs: [
              "Le programme officiel des fêtes de Madère se déroule du 1er décembre 2026 au 10 janvier 2027. Le centre de Funchal et les collines au-dessus de la baie sont illuminés, et un marché de Noël ouvre sur l’Avenida Arriaga.",
            ],
            list: [
              "1er décembre — allumage des illuminations de Noël à Funchal",
              "15–23 décembre — Missas do Parto : messes à l’aube avec chants dans les églises de toute l’île",
              "23 décembre — Nuit du marché (Noite do Mercado) au Mercado dos Lavradores : chants, cuisine et foule jusqu’au matin",
              "31 décembre, minuit — feu d’artifice du Nouvel An sur la baie de Funchal",
              "5 janvier — Cantar os Reis : chants de l’Épiphanie la veille du jour des Rois",
            ],
          },
          {
            heading: "Le feu d’artifice du Nouvel An",
            paragraphs: [
              "Le feu d’artifice de Funchal est l’un des plus célèbres au monde. Il commence à minuit précise et dure généralement environ huit minutes. Pour 2027, 59 points de tir sont prévus : 27 sur les collines autour de la ville, 25 le long du front de mer, 5 sur des plateformes en mer et 2 à Porto Santo, si bien que le spectacle entoure toute la baie.",
              "Des navires de croisière mouillent dans la baie pour la nuit — plus de dix ces dernières années — et font partie du spectacle.",
            ],
          },
          {
            heading: "Où le regarder",
            paragraphs: [],
            list: [
              "Front de mer de Funchal (Avenida do Mar) — au cœur de la fête mais très fréquenté : arrivez tôt, vers 22–23 h.",
              "Parc de Santa Catarina et terrasses au-dessus du port — belle vue sur la baie près du centre.",
              "Belvédères sur les collines au-dessus de la ville, comme le Pico dos Barcelos — vous voyez tout l’amphithéâtre de lumières, mais les parkings se remplissent tôt.",
              "Depuis la mer — lors d’une sortie en bateau, si vous réservez longtemps à l’avance.",
            ],
          },
          {
            heading: "Météo et conseils pratiques",
            paragraphs: [
              "En décembre, la température moyenne à Funchal tourne autour de 18 °C, avec des maximales jusqu’à 21 °C. Les tempêtes d’hiver arrivent : l’an dernier, le programme du réveillon a été écourté par le mauvais temps, mais le feu d’artifice a bien eu lieu. Prévoyez une veste imperméable et surveillez la météo.",
              "Le soir du 31, certaines rues du centre sont fermées et les taxis libres se font rares. Prévoyez avant la soirée comment rentrer à votre hôtel.",
            ],
          },
          {
            heading: "Que faire dans la journée",
            paragraphs: [
              "Les jours de fête sont l’occasion de sortir de la ville : le Pico do Areeiro le matin, les piscines de lave de Porto Moniz ou la péninsule de São Lourenço à l’est. Pavel prévoit l’itinéraire selon la météo et vous ramène à Funchal pour le programme du soir.",
            ],
          },
        ],
        cta: "Vous préparez les fêtes à Madère ? Envoyez une demande — Pavel vous proposera un itinéraire pour une journée libre et vous dira où voir au mieux le feu d’artifice.",
      },
      be: {
        title: "Новы год на Мадэйры 2026/2027: феерверк, агні і святочная праграма",
        seoTitle: "Каляды і Новы год у Фуншале 2026/27: кірмаш, агні, феерверк",
        description:
          "Калі ўключаюць ілюмінацыю, адкуль глядзець навагодні феерверк у Фуншале, што такое Ноч рынку і як спланаваць святы на Мадэйры.",
        lead: "З 1 снежня 2026 па 10 студзеня 2027 года Фуншал жыве святам: ілюмінацыя, калядны кірмаш, Ноч рынку і навагодні феерверк над бухтай. Расказваем, што і калі глядзець і як спланаваць гэтыя дні.",
        sections: [
          {
            heading: "Святочны сезон: галоўныя даты",
            paragraphs: [
              "Афіцыйная святочная праграма Мадэйры доўжыцца з 1 снежня 2026 года па 10 студзеня 2027 года. Цэнтр Фуншала і схілы над бухтай упрыгожваюць агнямі, на праспекце Арыяга працуе калядны кірмаш.",
            ],
            list: [
              "1 снежня — уключэнне святочнай ілюмінацыі ў Фуншале",
              "15–23 снежня — Missas do Parto: ранішнія імшы са спевамі ў храмах выспы",
              "23 снежня — Ноч рынку (Noite do Mercado) ля рынку Лаўрадорэш: песні, пачастункі і натоўп да раніцы",
              "31 снежня, поўнач — навагодні феерверк над бухтай Фуншала",
              "5 студзеня — Cantar os Reis: калядкі напярэдадні Богаяўлення",
            ],
          },
          {
            heading: "Навагодні феерверк",
            paragraphs: [
              "Феерверк над Фуншалам — адзін з самых вядомых у свеце. Яго запускаюць роўна апоўначы, звычайна ён доўжыцца каля 8 хвілін. На сустрэчу 2027 года запланавана 59 пунктаў запуску: 27 на схілах вакол горада, 25 уздоўж набярэжнай, 5 на платформах у моры і 2 на востраве Порту-Санту. Таму агні акружаюць бухту з усіх бакоў.",
              "На гэтую ноч у бухту заходзяць круізныя лайнеры — у апошнія гады іх бывала больш за дзесяць, і яны таксама становяцца часткай карціны.",
            ],
          },
          {
            heading: "Адкуль глядзець",
            paragraphs: [],
            list: [
              "Набярэжная Фуншала (Avenida do Mar) — у цэнтры падзей, але вельмі людна: прыходзьце загадзя, да 22–23 гадзін.",
              "Парк Санта-Катарына і пляцоўкі над портам — добры агляд бухты побач з цэнтрам.",
              "Аглядныя пляцоўкі на схілах над горадам, напрыклад Піку-душ-Барсэлуш, — відаць увесь амфітэатр агнёў, але паркоўкі запаўняюцца рана.",
              "З вады — на прагулачнай лодцы, калі забраніраваць загадзя.",
            ],
          },
          {
            heading: "Надвор’е і практычныя парады",
            paragraphs: [
              "У снежні ў Фуншале ў сярэднім каля 18 °C, удзень бывае да 21 °C. Але зімой здараюцца штормы: на мінулы Новы год з-за непагадзі святочную праграму скарацілі, хоць феерверк усё ж запусцілі. Вазьміце непрамакальную куртку і сачыце за прагнозам.",
              "У навагоднюю ноч частку вуліц у цэнтры перакрываюць, а вольнае таксі знайсці цяжка. Падумайце, як вярнуцца ў гатэль, яшчэ да вечара.",
            ],
          },
          {
            heading: "Чым заняцца ўдзень",
            paragraphs: [
              "Святочныя дні — добры час, каб выбрацца з горада: раніцай на Піку-ду-Арэйру, да лававых басейнаў Порту-Моніш або на ўсход да мыса Сан-Лоўрэнсу. Павел падбярэ маршрут пад надвор’е і верне вас у Фуншал да вячэрняй праграмы.",
            ],
          },
        ],
        cta: "Хочаце спланаваць святочныя дні на Мадэйры? Пакіньце заяўку — Павел прапануе маршрут на вольны дзень і падкажа, адкуль лепш глядзець феерверк.",
      },
      uk: {
        title: "Новий рік на Мадейрі 2026/2027: феєрверк, вогні та святкова програма",
        seoTitle: "Різдво і Новий рік у Фуншалі 2026/27: ярмарок, вогні, феєрверк",
        description:
          "Коли вмикають ілюмінацію, звідки дивитися новорічний феєрверк у Фуншалі, що таке Ніч ринку і як спланувати свята на Мадейрі.",
        lead: "З 1 грудня 2026 по 10 січня 2027 року Фуншал живе святом: ілюмінація, різдвяний ярмарок, Ніч ринку і новорічний феєрверк над затокою. Розповідаємо, що й коли дивитися і як спланувати ці дні.",
        sections: [
          {
            heading: "Святковий сезон: головні дати",
            paragraphs: [
              "Офіційна святкова програма Мадейри триває з 1 грудня 2026 року по 10 січня 2027 року. Центр Фуншала і схили над затокою прикрашають вогнями, на проспекті Арріага працює різдвяний ярмарок.",
            ],
            list: [
              "1 грудня — увімкнення святкової ілюмінації у Фуншалі",
              "15–23 грудня — Missas do Parto: ранкові меси зі співом у храмах острова",
              "23 грудня — Ніч ринку (Noite do Mercado) біля ринку Лаврадореш: пісні, частування й натовпи до ранку",
              "31 грудня, опівночі — новорічний феєрверк над затокою Фуншала",
              "5 січня — Cantar os Reis: колядки напередодні Богоявлення",
            ],
          },
          {
            heading: "Новорічний феєрверк",
            paragraphs: [
              "Феєрверк над Фуншалом — один із найвідоміших у світі. Його запускають рівно опівночі, зазвичай він триває близько 8 хвилин. На зустріч 2027 року заплановано 59 точок запуску: 27 на схилах довкола міста, 25 уздовж набережної, 5 на платформах у морі та 2 на острові Порту-Санту. Тому вогні оточують затоку з усіх боків.",
              "Цієї ночі в затоку заходять круїзні лайнери — останніми роками їх бувало понад десять, і вони теж стають частиною картини.",
            ],
          },
          {
            heading: "Звідки дивитися",
            paragraphs: [],
            list: [
              "Набережна Фуншала (Avenida do Mar) — у центрі подій, але дуже людно: приходьте заздалегідь, до 22–23 години.",
              "Парк Санта-Катаріна й майданчики над портом — добрий огляд затоки поруч із центром.",
              "Оглядові майданчики на схилах над містом, наприклад Піку-душ-Барселуш, — видно весь амфітеатр вогнів, але парковки заповнюються рано.",
              "З води — на прогулянковому човні, якщо забронювати заздалегідь.",
            ],
          },
          {
            heading: "Погода й практичні поради",
            paragraphs: [
              "У грудні у Фуншалі в середньому близько 18 °C, удень буває до 21 °C. Але взимку трапляються шторми: минулого Нового року через негоду святкову програму скоротили, хоча феєрверк усе ж запустили. Візьміть непромокальну куртку й стежте за прогнозом.",
              "У новорічну ніч частину вулиць у центрі перекривають, а вільне таксі знайти важко. Подумайте, як повернутися до готелю, ще до вечора.",
            ],
          },
          {
            heading: "Чим зайнятися вдень",
            paragraphs: [
              "Святкові дні — добрий час, щоб вибратися з міста: зранку на Піку-ду-Арейру, до лавових басейнів Порту-Моніш або на схід до мису Сан-Лоуренсу. Павло підбере маршрут під погоду й поверне вас у Фуншал до вечірньої програми.",
            ],
          },
        ],
        cta: "Хочете спланувати святкові дні на Мадейрі? Залиште заявку — Павло запропонує маршрут на вільний день і підкаже, звідки краще дивитися феєрверк.",
      },
      ru: {
        title: "Новый год на Мадейре 2026/2027: фейерверк, огни и праздничная программа",
        seoTitle: "Рождество и Новый год в Фуншале 2026/27: ярмарка, огни, фейерверк",
        description:
          "Когда включают иллюминацию, где смотреть новогодний фейерверк в Фуншале, что такое Ночь рынка и как спланировать праздники на Мадейре.",
        lead: "С 1 декабря 2026 по 10 января 2027 года Фуншал живёт праздником: иллюминация, рождественский рынок, Ночь рынка и новогодний фейерверк над бухтой. Рассказываем, что и когда смотреть и как спланировать эти дни.",
        sections: [
          {
            heading: "Праздничный сезон: главные даты",
            paragraphs: [
              "Официальная праздничная программа Мадейры идёт с 1 декабря 2026 года по 10 января 2027 года. Центр Фуншала и склоны над бухтой украшают огнями, на проспекте Арриага работает рождественский рынок.",
            ],
            list: [
              "1 декабря — включение праздничной иллюминации в Фуншале",
              "15–23 декабря — Missas do Parto: ранние утренние мессы с песнями в храмах острова",
              "23 декабря — Ночь рынка (Noite do Mercado) у рынка Лаврадореш: песни, угощения и толпы до утра",
              "31 декабря, полночь — новогодний фейерверк над бухтой Фуншала",
              "5 января — Cantar os Reis: колядки накануне Богоявления",
            ],
          },
          {
            heading: "Новогодний фейерверк",
            paragraphs: [
              "Фейерверк над Фуншалом — один из самых известных в мире. Его запускают ровно в полночь, обычно он длится около 8 минут. На встречу 2027 года запланировано 59 точек запуска: 27 на склонах вокруг города, 25 вдоль набережной, 5 на платформах в море и 2 на острове Порту-Санту. Поэтому огни окружают бухту со всех сторон.",
              "На эту ночь в бухту заходят круизные лайнеры — в последние годы их бывало больше десяти, и они тоже становятся частью картины.",
            ],
          },
          {
            heading: "Откуда смотреть",
            paragraphs: [],
            list: [
              "Набережная Фуншала (Avenida do Mar) — в центре событий, но очень людно: приходите заранее, к 22–23 часам.",
              "Парк Санта-Катарина и площадки над портом — хороший обзор бухты рядом с центром.",
              "Смотровые на склонах над городом, например Пику-душ-Барселуш, — видно весь амфитеатр огней, но парковки заполняются рано.",
              "С воды — на прогулочной лодке, если забронировать заранее.",
            ],
          },
          {
            heading: "Погода и практичные советы",
            paragraphs: [
              "В декабре в Фуншале в среднем около 18 °C, днём бывает до 21 °C. Но зимой случаются шторма: в прошлый Новый год из-за непогоды праздничную программу сократили, хотя фейерверк всё-таки запустили. Возьмите непромокаемую куртку и следите за прогнозом.",
              "В новогоднюю ночь часть улиц в центре перекрывают, а свободное такси найти трудно. Продумайте, как вернуться в отель, ещё до вечера.",
            ],
          },
          {
            heading: "Чем заняться днём",
            paragraphs: [
              "Праздничные дни — хорошее время, чтобы выбраться из города: утром на Пику-ду-Арейру, к лавовым бассейнам Порту-Мониш или на восток к мысу Сан-Лоуренсу. Павел подберёт маршрут под погоду и вернёт вас в Фуншал к вечерней программе.",
            ],
          },
        ],
        cta: "Хотите спланировать праздничные дни на Мадейре? Оставьте заявку — Павел предложит маршрут на свободный день и подскажет, откуда лучше смотреть фейерверк.",
      },
    },
  },
  {
    slug: "cruise-shore-excursion-funchal",
    updated: "2026-11-30",
    imageId: "cabo-girao",
    relatedTours: ["cruise-one", "cruise-two", "camara", "funchal"],
    sources: [],
    copy: {
      en: {
        title:
          "Madeira shore excursion from a cruise ship: what to see during your stop in Funchal",
        seoTitle: "Funchal Shore Excursion: What to See in a Port Day",
        description:
          "Where cruise ships dock in Funchal, how far it is to the centre, what fits into 4, 6 and 8 hours, and how to get back on board without stress.",
        lead: "Cruise ships in Funchal dock right next to the city, and in one day you can see far more than the seafront. Here is how to plan your port day and which route suits the time you have.",
        sections: [
          {
            heading: "Where cruise ships dock",
            paragraphs: [
              "Cruise ships berth at Pontinha pier, the long breakwater in Funchal bay. The terminal has tourist information, cash machines, a café and Wi‑Fi, with taxis at the exit. The city centre is a 15–30 minute walk, depending on which berth your ship uses.",
            ],
          },
          {
            heading: "How much time you have",
            paragraphs: [
              "Count from the moment you go ashore to all aboard, the time you must be back on the ship. It is usually about half an hour before departure; the exact time is in the ship’s daily programme. A good plan builds in a buffer so the last hour does not become a race.",
            ],
          },
          {
            heading: "What fits into a port day",
            paragraphs: [],
            list: [
              "4 hours — Funchal and nearby: the Old Town, Mercado dos Lavradores and viewpoints over the bay, or Câmara de Lobos and Cabo Girão.",
              "6 hours — the south and the mountains: Câmara de Lobos, the Cabo Girão glass platform and the Eira do Serrado viewpoint above the Nuns’ Valley.",
              "8 hours — further afield: the west with the Porto Moniz lava pools, or the east with the São Lourenço peninsula and Machico.",
              "An overnight or two-day call — the west and the east of the island over two days.",
            ],
          },
          {
            heading: "On your own or with a guide",
            paragraphs: [
              "Funchal is easy to explore on foot. But the mountains, the north and the west mean steep winding roads and an hour’s drive each way, and you cannot reach them in a port day without a car. A private guide with a car meets you at the port, plans the route around the ship’s schedule and brings you back to the pier with time to spare. Up to four guests per car; a child seat is free.",
            ],
          },
          {
            heading: "What to take",
            paragraphs: [],
            list: [
              "Your cruise card and ID — they are checked at the port gate",
              "Comfortable shoes and a light jacket: the mountains are cooler than the coast",
              "A little cash for coffee and small purchases",
              "Your guide’s phone number, in case going ashore is delayed",
            ],
          },
        ],
        cta: "Send your ship’s name and port hours — Pavel will suggest a route with a buffer for getting back on board.",
      },
      de: {
        title:
          "Landausflug auf Madeira vom Kreuzfahrtschiff: was Sie beim Stopp in Funchal sehen können",
        seoTitle: "Landausflug Funchal: Was man an einem Hafentag sieht",
        description:
          "Wo Kreuzfahrtschiffe in Funchal anlegen, wie weit es ins Zentrum ist, was in 4, 6 und 8 Stunden passt und wie Sie stressfrei wieder an Bord kommen.",
        lead: "Kreuzfahrtschiffe legen in Funchal direkt an der Stadt an, und an einem Tag sehen Sie viel mehr als nur die Uferpromenade. So planen Sie Ihren Hafentag und wählen die Route, die zu Ihrer Zeit passt.",
        sections: [
          {
            heading: "Wo Kreuzfahrtschiffe anlegen",
            paragraphs: [
              "Kreuzfahrtschiffe liegen an der Mole Pontinha, dem langen Wellenbrecher in der Bucht von Funchal. Im Terminal gibt es Touristeninformation, Geldautomaten, ein Café und WLAN, am Ausgang warten Taxis. Ins Stadtzentrum sind es 15–30 Minuten zu Fuß, je nach Liegeplatz Ihres Schiffs.",
            ],
          },
          {
            heading: "Wie viel Zeit Sie haben",
            paragraphs: [
              "Rechnen Sie ab dem Landgang bis „all aboard“, der Zeit, zu der Sie wieder an Bord sein müssen. Das ist meist etwa eine halbe Stunde vor dem Ablegen; die genaue Zeit steht im Tagesprogramm des Schiffs. Ein guter Plan hat einen Puffer, damit die letzte Stunde nicht zum Wettlauf wird.",
            ],
          },
          {
            heading: "Was an einen Hafentag passt",
            paragraphs: [],
            list: [
              "4 Stunden — Funchal und Umgebung: Altstadt, Mercado dos Lavradores und Aussichtspunkte über der Bucht, oder Câmara de Lobos und Cabo Girão.",
              "6 Stunden — der Süden und die Berge: Câmara de Lobos, die Glasplattform von Cabo Girão und der Aussichtspunkt Eira do Serrado über dem Nonnental.",
              "8 Stunden — weiter hinaus: der Westen mit den Lavapools von Porto Moniz oder der Osten mit der Halbinsel São Lourenço und Machico.",
              "Ein Aufenthalt über Nacht oder zwei Tage — Westen und Osten der Insel an zwei Tagen.",
            ],
          },
          {
            heading: "Auf eigene Faust oder mit Guide",
            paragraphs: [
              "Funchal lässt sich gut zu Fuß erkunden. Die Berge, der Norden und der Westen bedeuten aber steile, kurvige Straßen und eine Stunde Fahrt pro Strecke — ohne Auto sind sie an einem Hafentag nicht erreichbar. Ein privater Guide mit Auto holt Sie am Hafen ab, plant die Route nach dem Fahrplan des Schiffs und bringt Sie mit Zeitreserve zur Mole zurück. Bis zu vier Gäste pro Auto; ein Kindersitz ist kostenlos.",
            ],
          },
          {
            heading: "Was Sie mitnehmen sollten",
            paragraphs: [],
            list: [
              "Bordkarte und Ausweis — sie werden am Hafentor kontrolliert",
              "Bequeme Schuhe und eine leichte Jacke: In den Bergen ist es kühler als an der Küste",
              "Etwas Bargeld für Kaffee und kleine Einkäufe",
              "Die Telefonnummer Ihres Guides, falls sich der Landgang verzögert",
            ],
          },
        ],
        cta: "Senden Sie den Namen Ihres Schiffs und die Hafenzeiten — Pavel schlägt eine Route mit Zeitpuffer für die Rückkehr an Bord vor.",
      },
      fr: {
        title:
          "Excursion à Madère depuis un bateau de croisière : que voir pendant l’escale à Funchal",
        seoTitle: "Excursion d’escale à Funchal : que voir en une journée",
        description:
          "Où accostent les navires de croisière à Funchal, la distance jusqu’au centre, ce que l’on peut faire en 4, 6 et 8 heures, et comment remonter à bord sans stress.",
        lead: "À Funchal, les navires de croisière accostent tout près de la ville, et en une journée on peut voir bien plus que le front de mer. Voici comment organiser votre escale et quel itinéraire choisir selon le temps dont vous disposez.",
        sections: [
          {
            heading: "Où accostent les navires",
            paragraphs: [
              "Les navires de croisière accostent à la jetée de Pontinha, la longue digue de la baie de Funchal. Le terminal dispose d’un point d’information touristique, de distributeurs, d’un café et du Wi‑Fi, avec des taxis à la sortie. Le centre-ville est à 15–30 minutes à pied, selon le poste d’amarrage de votre navire.",
            ],
          },
          {
            heading: "Combien de temps vous avez",
            paragraphs: [
              "Comptez à partir de la descente à terre jusqu’à l’heure de « all aboard », celle à laquelle vous devez être de retour à bord. C’est généralement une demi-heure environ avant le départ ; l’heure exacte figure dans le programme du jour du navire. Un bon plan prévoit une marge pour que la dernière heure ne tourne pas à la course.",
            ],
          },
          {
            heading: "Ce que l’on peut faire en une escale",
            paragraphs: [],
            list: [
              "4 heures — Funchal et ses environs : la vieille ville, le Mercado dos Lavradores et les belvédères sur la baie, ou Câmara de Lobos et Cabo Girão.",
              "6 heures — le sud et la montagne : Câmara de Lobos, la plateforme vitrée de Cabo Girão et le belvédère d’Eira do Serrado au-dessus de la Vallée des Nonnes.",
              "8 heures — plus loin : l’ouest avec les piscines de lave de Porto Moniz, ou l’est avec la péninsule de São Lourenço et Machico.",
              "Escale de nuit ou de deux jours — l’ouest et l’est de l’île sur deux journées.",
            ],
          },
          {
            heading: "Seul ou avec un guide",
            paragraphs: [
              "Funchal se découvre facilement à pied. Mais la montagne, le nord et l’ouest, ce sont des routes raides et sinueuses et une heure de trajet dans chaque sens : sans voiture, impossible de les atteindre pendant une escale. Un guide privé avec voiture vous attend au port, organise l’itinéraire selon les horaires du navire et vous ramène à la jetée avec de la marge. Jusqu’à quatre personnes par voiture ; le siège enfant est gratuit.",
            ],
          },
          {
            heading: "Que prendre avec vous",
            paragraphs: [],
            list: [
              "Votre carte de croisière et une pièce d’identité — elles sont contrôlées à l’entrée du port",
              "Des chaussures confortables et une veste légère : il fait plus frais en montagne que sur la côte",
              "Un peu d’argent liquide pour un café et de petits achats",
              "Le numéro de téléphone de votre guide, au cas où la descente à terre serait retardée",
            ],
          },
        ],
        cta: "Envoyez le nom de votre navire et les horaires d’escale — Pavel vous proposera un itinéraire avec une marge pour remonter à bord.",
      },
      be: {
        title: "Экскурсія з круізнага лайнера на Мадэйры: што паспець за стаянку ў Фуншале",
        seoTitle: "Экскурсія з лайнера ў Фуншале: што паспець за стаянку",
        description:
          "Дзе швартуюцца лайнеры ў Фуншале, колькі ісці да цэнтра, што паспець за 4, 6 і 8 гадзін і як спакойна вярнуцца на борт.",
        lead: "Лайнеры ў Фуншале стаяць каля самага горада, і за адзін дзень можна ўбачыць значна больш, чым набярэжную. Расказваем, як спланаваць стаянку і які маршрут выбраць пад ваш час.",
        sections: [
          {
            heading: "Дзе швартуюцца лайнеры",
            paragraphs: [
              "Круізныя судны швартуюцца ля пірса Понтынья — доўгага мола ў бухце Фуншала. У тэрмінале ёсць турыстычная інфармацыя, банкаматы, кавярня і Wi‑Fi, ля выхаду стаяць таксі. Да цэнтра горада 15–30 хвілін пешшу — залежыць ад таго, ля якога прычала стаіць ваш лайнер.",
            ],
          },
          {
            heading: "Колькі ў вас часу",
            paragraphs: [
              "Лічыце час ад выхаду на бераг да all aboard — моманту, калі трэба вярнуцца на борт. Звычайна гэта прыкладна за паўгадзіны да адыходу судна, дакладны час пазначаны ў суднавай праграме. Добры план закладвае запас на вяртанне, каб апошняя гадзіна не ператварылася ў гонку.",
            ],
          },
          {
            heading: "Што паспець за стаянку",
            paragraphs: [],
            list: [
              "4 гадзіны — Фуншал і бліжэйшыя ваколіцы: стары горад, рынак Лаўрадорэш і аглядныя над бухтай або Камара-дзі-Лобуш і Кабу-Жыран.",
              "6 гадзін — поўдзень і горы: Камара-дзі-Лобуш, шкляная пляцоўка Кабу-Жыран і аглядная Эйра-ду-Сераду над Далінай манашак.",
              "8 гадзін — далей ад порта: захад з лававымі басейнамі Порту-Моніш або ўсход з мысам Сан-Лоўрэнсу і Машыку.",
              "Ноч або два дні ў порце — захад і ўсход выспы за два дні.",
            ],
          },
          {
            heading: "Самастойна ці з гідам",
            paragraphs: [
              "Па Фуншале лёгка гуляць самастойна. Але горы, поўнач і захад — гэта стромкія серпанціны і гадзіна дарогі ў адзін бок, і без машыны за стаянку туды не дабрацца. Прыватны гід з машынай сустрэне вас ля порта, складзе маршрут паводле раскладу судна і верне да прычала з запасам. У машыне да 4 чалавек, дзіцячае крэсла бясплатна.",
            ],
          },
          {
            heading: "Што ўзяць з сабой",
            paragraphs: [],
            list: [
              "Суднавую картку і дакумент — іх правяраюць на ўваходзе ў порт",
              "Зручны абутак і лёгкую куртку: у гарах халадней, чым каля мора",
              "Крыху наяўных на каву і дробныя пакупкі",
              "Тэлефон гіда — на выпадак, калі высадка затрымаецца",
            ],
          },
        ],
        cta: "Напішыце назву лайнера і час стаянкі — Павел прапануе маршрут з запасам на вяртанне.",
      },
      uk: {
        title: "Екскурсія з круїзного лайнера на Мадейрі: що встигнути за стоянку у Фуншалі",
        seoTitle: "Екскурсія з лайнера у Фуншалі: що встигнути за стоянку",
        description:
          "Де швартуються лайнери у Фуншалі, скільки йти до центру, що встигнути за 4, 6 і 8 годин і як спокійно повернутися на борт.",
        lead: "Лайнери у Фуншалі стоять біля самого міста, і за один день можна побачити значно більше, ніж набережну. Розповідаємо, як спланувати стоянку і який маршрут обрати під ваш час.",
        sections: [
          {
            heading: "Де швартуються лайнери",
            paragraphs: [
              "Круїзні судна швартуються біля пірса Понтінья — довгого молу в затоці Фуншала. У терміналі є туристична інформація, банкомати, кав’ярня і Wi‑Fi, біля виходу стоять таксі. До центру міста 15–30 хвилин пішки — залежно від того, біля якого причалу стоїть ваш лайнер.",
            ],
          },
          {
            heading: "Скільки у вас часу",
            paragraphs: [
              "Рахуйте час від виходу на берег до all aboard — моменту, коли потрібно повернутися на борт. Зазвичай це приблизно за пів години до відходу судна, точний час указано в судновій програмі. Добрий план закладає запас на повернення, щоб остання година не перетворилася на перегони.",
            ],
          },
          {
            heading: "Що встигнути за стоянку",
            paragraphs: [],
            list: [
              "4 години — Фуншал і найближчі околиці: старе місто, ринок Лаврадореш і оглядові над затокою або Камара-ді-Лобуш і Кабу-Жиран.",
              "6 годин — південь і гори: Камара-ді-Лобуш, скляний майданчик Кабу-Жиран і оглядова Ейра-ду-Серраду над Долиною черниць.",
              "8 годин — далі від порту: захід із лавовими басейнами Порту-Моніш або схід із мисом Сан-Лоуренсу й Машику.",
              "Ніч або два дні в порту — захід і схід острова за два дні.",
            ],
          },
          {
            heading: "Самостійно чи з гідом",
            paragraphs: [
              "Фуншалом легко гуляти самостійно. Але гори, північ і захід — це круті серпантини й година дороги в один бік, і без машини за стоянку туди не дістатися. Приватний гід із машиною зустріне вас біля порту, складе маршрут за розкладом судна й поверне до причалу із запасом. У машині до 4 осіб, дитяче крісло безкоштовно.",
            ],
          },
          {
            heading: "Що взяти з собою",
            paragraphs: [],
            list: [
              "Суднову картку й документ — їх перевіряють на вході до порту",
              "Зручне взуття й легку куртку: у горах прохолодніше, ніж біля моря",
              "Трохи готівки на каву й дрібні покупки",
              "Телефон гіда — на випадок, якщо висадка затримається",
            ],
          },
        ],
        cta: "Напишіть назву лайнера й час стоянки — Павло запропонує маршрут із запасом на повернення.",
      },
      ru: {
        title: "Экскурсия с круизного лайнера на Мадейре: что успеть за стоянку в Фуншале",
        seoTitle: "Экскурсия с лайнера в Фуншале: что успеть за стоянку",
        description:
          "Где швартуются лайнеры в Фуншале, сколько идти до центра, что успеть за 4, 6 и 8 часов и как спокойно вернуться на борт.",
        lead: "Лайнеры в Фуншале стоят у самого города, и за один день можно увидеть гораздо больше, чем набережную. Рассказываем, как спланировать стоянку и какой маршрут выбрать под ваше время.",
        sections: [
          {
            heading: "Где швартуются лайнеры",
            paragraphs: [
              "Круизные суда швартуются у пирса Понтинья — длинного мола в бухте Фуншала. В терминале есть туристическая информация, банкоматы, кафе и Wi‑Fi, у выхода стоят такси. До центра города 15–30 минут пешком — зависит от того, у какого причала стоит ваш лайнер.",
            ],
          },
          {
            heading: "Сколько у вас времени",
            paragraphs: [
              "Считайте время от выхода на берег до all aboard — момента, когда нужно вернуться на борт. Обычно это примерно за полчаса до отхода судна, точное время указано в судовой программе. Хороший план закладывает запас на возвращение, чтобы последний час не превратился в гонку.",
            ],
          },
          {
            heading: "Что успеть за стоянку",
            paragraphs: [],
            list: [
              "4 часа — Фуншал и ближайшие окрестности: старый город, рынок Лаврадореш и смотровые над бухтой или Камара-ди-Лобуш и Кабу-Жиран.",
              "6 часов — юг и горы: Камара-ди-Лобуш, стеклянная площадка Кабу-Жиран и смотровая Эйра-ду-Серраду над Долиной монахинь.",
              "8 часов — дальше от порта: запад с лавовыми бассейнами Порту-Мониш или восток с мысом Сан-Лоуренсу и Машику.",
              "Ночь или два дня в порту — запад и восток острова за два дня.",
            ],
          },
          {
            heading: "Самостоятельно или с гидом",
            paragraphs: [
              "По Фуншалу легко гулять самостоятельно. Но горы, север и запад — это крутые серпантины и час дороги в одну сторону, и без машины за стоянку туда не добраться. Частный гид с машиной встретит вас у порта, построит маршрут по расписанию судна и вернёт к причалу с запасом. В машине до 4 человек, детское кресло бесплатно.",
            ],
          },
          {
            heading: "Что взять с собой",
            paragraphs: [],
            list: [
              "Судовую карту и документ — их проверяют при входе в порт",
              "Удобную обувь и лёгкую куртку: в горах прохладнее, чем у моря",
              "Немного наличных на кофе и мелкие покупки",
              "Телефон гида — на случай, если высадка задержится",
            ],
          },
        ],
        cta: "Напишите название лайнера и время стоянки — Павел предложит маршрут с запасом на возвращение.",
      },
    },
  },
  {
    slug: "madeira-trail-fees",
    updated: "2026-11-30",
    imageId: "levada",
    relatedTours: ["balcoes", "levada-25-fontes", "caldeirao-verde", "pico-ruivo"],
    sources: [
      {
        label: "Visit Madeira — FAQ: walking trail fees",
        url: "https://visitmadeira.com/en/travel-info/faq/",
      },
      {
        label: "JM Madeira — Portaria n.º 662/2026",
        url: "https://www.jm-madeira.pt/not%C3%ADcias/regi-o/30010174/novas-taxas-dos-percursos-pedestres-ja-foram-publicadas.html",
      },
      {
        label: "DNOTICIAS — trail fees 2026 and 2027",
        url: "https://www.dnoticias.pt/2026/11/14/512942-que-taxas-relacionadas-com-o-turismo-aumentam-em-2027/",
      },
    ],
    copy: {
      en: {
        title: "Madeira trail fees in 2026 and 2027: prices and how to pay",
        seoTitle: "Madeira Trail Fees 2026–2027: Prices and SIMplifica",
        description:
          "What Madeira’s levada and mountain trails cost now and from 1 April 2027, how to pay on SIMplifica and what happens without a ticket.",
        lead: "To walk one of Madeira’s classified trails (those with a PR code) you need to pay an access fee online in advance. From 1 April 2027 the fees rise two- to fourfold. Here are the current figures and rules.",
        sections: [
          {
            heading: "What it costs now (2026)",
            paragraphs: [
              "In 2026 the fee for classified trails (PR) is €4.50 per person. The exception is PR1 Vereda do Areeiro at €10.50. Madeira residents do not pay.",
            ],
          },
          {
            heading: "Prices from 1 April 2027",
            paragraphs: [
              "The new rates were set by Portaria n.º 662/2026, published on 25 November 2026. They apply to visitors aged over 12.",
            ],
            list: [
              "€7.50 — the general rate for most trails, including Vereda do Areeiro as far as the Pedra Rija viewpoint, Levada do Moinho, Levada do Rei and Vereda do Fanal",
              "€15 — Pico Ruivo, Ponta de São Lourenço (PR8), Caldeirão Verde (PR9) and Balcões (PR11)",
              "€18 — the full Vereda do Areeiro (PR1) to Pico Ruivo and Encumeada, and the Rabaçal network including the 25 Fontes levada (PR6)",
            ],
          },
          {
            heading: "Prices may still change",
            paragraphs: [
              "Madeira’s regional president has said the increase could be reviewed if visitor numbers fall. If you are travelling in spring 2027, check the prices before your trip.",
            ],
          },
          {
            heading: "How to pay",
            paragraphs: [
              "Tickets are bought online in advance on the Madeira government’s SIMplifica portal: choose the trail, date and number of people and pay by card. Pay before you set off, as mobile internet is often patchy in the mountains. Walking a trail without a booking is an offence: you may be asked to leave the trail and fined.",
            ],
          },
          {
            heading: "Fees on Pavel’s tours",
            paragraphs: [
              "Each guest pays their own fee on SIMplifica; Pavel will tell you in advance which ticket to buy and for what time.",
            ],
            list: [
              "Ribeiro Frio & Balcões (PR11): €4.50, from April 2027 — €15",
              "Levada das 25 Fontes (PR6): €4.50, from April 2027 — €18",
              "Levada do Caldeirão Verde (PR9): €4.50, from April 2027 — €15",
              "Pico do Areeiro to Pico Ruivo hike (PR1): €10.50, from April 2027 — €18",
              "Pico do Areeiro sunrise and East Madeira with São Lourenço: a fee applies only if we walk the trail",
            ],
          },
        ],
        cta: "Want to walk a levada with a guide? Send a request — Pavel will pick a trail to suit the weather and your fitness.",
      },
      de: {
        title: "Wandergebühren auf Madeira 2026 und 2027: Preise und Bezahlung",
        seoTitle: "Wandergebühren Madeira 2026–2027: Preise und SIMplifica",
        description:
          "Was Levada- und Bergwanderwege auf Madeira jetzt und ab dem 1. April 2027 kosten, wie man bei SIMplifica bezahlt und was ohne Ticket passiert.",
        lead: "Für einen der klassifizierten Wanderwege Madeiras (mit PR-Code) müssen Sie vorab online eine Zugangsgebühr zahlen. Ab dem 1. April 2027 steigen die Gebühren auf das Zwei- bis Vierfache. Hier die aktuellen Zahlen und Regeln.",
        sections: [
          {
            heading: "Was es jetzt kostet (2026)",
            paragraphs: [
              "2026 beträgt die Gebühr für klassifizierte Wege (PR) 4,50 € pro Person. Ausnahme ist PR1 Vereda do Areeiro mit 10,50 €. Einwohner Madeiras zahlen nichts.",
            ],
          },
          {
            heading: "Preise ab 1. April 2027",
            paragraphs: [
              "Die neuen Tarife wurden mit der Portaria n.º 662/2026 vom 25. November 2026 festgelegt. Sie gelten für Besucher über 12 Jahre.",
            ],
            list: [
              "7,50 € — der allgemeine Tarif für die meisten Wege, darunter Vereda do Areeiro bis zum Aussichtspunkt Pedra Rija, Levada do Moinho, Levada do Rei und Vereda do Fanal",
              "15 € — Pico Ruivo, Ponta de São Lourenço (PR8), Caldeirão Verde (PR9) und Balcões (PR11)",
              "18 € — die gesamte Vereda do Areeiro (PR1) bis Pico Ruivo und Encumeada sowie das Wegenetz von Rabaçal einschließlich der Levada der 25 Fontes (PR6)",
            ],
          },
          {
            heading: "Die Preise können sich noch ändern",
            paragraphs: [
              "Der Regionalpräsident Madeiras hat erklärt, dass die Erhöhung überprüft werden könnte, wenn die Besucherzahlen sinken. Wenn Sie im Frühjahr 2027 reisen, prüfen Sie die Preise vor der Reise.",
            ],
          },
          {
            heading: "Wie man bezahlt",
            paragraphs: [
              "Tickets kauft man vorab online auf dem Portal SIMplifica der Regierung Madeiras: Weg, Datum und Personenzahl wählen und mit Karte bezahlen. Zahlen Sie vor dem Aufbruch, denn in den Bergen ist das mobile Internet oft lückenhaft. Ohne Buchung einen Weg zu begehen ist eine Ordnungswidrigkeit: Man kann Sie auffordern, den Weg zu verlassen, und ein Bußgeld verhängen.",
            ],
          },
          {
            heading: "Gebühren bei Pavels Touren",
            paragraphs: [
              "Jeder Gast zahlt seine Gebühr selbst bei SIMplifica; Pavel sagt Ihnen vorab, welches Ticket Sie für welche Uhrzeit kaufen sollen.",
            ],
            list: [
              "Ribeiro Frio & Balcões (PR11): 4,50 €, ab April 2027 — 15 €",
              "Levada der 25 Fontes (PR6): 4,50 €, ab April 2027 — 18 €",
              "Levada do Caldeirão Verde (PR9): 4,50 €, ab April 2027 — 15 €",
              "Wanderung Pico do Areeiro – Pico Ruivo (PR1): 10,50 €, ab April 2027 — 18 €",
              "Sonnenaufgang am Pico do Areeiro und Ost-Madeira mit São Lourenço: Gebühr nur, wenn wir den Weg gehen",
            ],
          },
        ],
        cta: "Möchten Sie eine Levada mit Guide gehen? Senden Sie eine Anfrage — Pavel wählt einen Weg passend zum Wetter und zu Ihrer Kondition.",
      },
      fr: {
        title: "Droits d’accès aux sentiers de Madère en 2026 et 2027 : tarifs et paiement",
        seoTitle: "Sentiers de Madère 2026–2027 : tarifs et SIMplifica",
        description:
          "Ce que coûtent aujourd’hui et à partir du 1er avril 2027 les levadas et sentiers de montagne de Madère, comment payer sur SIMplifica et ce qui se passe sans billet.",
        lead: "Pour parcourir l’un des sentiers classés de Madère (ceux qui ont un code PR), il faut payer à l’avance un droit d’accès en ligne. À partir du 1er avril 2027, les tarifs sont multipliés par deux à quatre. Voici les chiffres et les règles en vigueur.",
        sections: [
          {
            heading: "Ce que cela coûte aujourd’hui (2026)",
            paragraphs: [
              "En 2026, le droit d’accès aux sentiers classés (PR) est de 4,50 € par personne. Exception : le PR1 Vereda do Areeiro, à 10,50 €. Les résidents de Madère ne paient pas.",
            ],
          },
          {
            heading: "Tarifs à partir du 1er avril 2027",
            paragraphs: [
              "Les nouveaux tarifs ont été fixés par la Portaria n.º 662/2026, publiée le 25 novembre 2026. Ils s’appliquent aux visiteurs de plus de 12 ans.",
            ],
            list: [
              "7,50 € — tarif général pour la plupart des sentiers, dont la Vereda do Areeiro jusqu’au belvédère de Pedra Rija, la Levada do Moinho, la Levada do Rei et la Vereda do Fanal",
              "15 € — Pico Ruivo, Ponta de São Lourenço (PR8), Caldeirão Verde (PR9) et Balcões (PR11)",
              "18 € — la Vereda do Areeiro complète (PR1) jusqu’au Pico Ruivo et à Encumeada, et le réseau de Rabaçal, dont la levada des 25 Fontes (PR6)",
            ],
          },
          {
            heading: "Les tarifs peuvent encore changer",
            paragraphs: [
              "Le président du gouvernement régional de Madère a indiqué que la hausse pourrait être revue si la fréquentation baissait. Si vous voyagez au printemps 2027, vérifiez les tarifs avant le départ.",
            ],
          },
          {
            heading: "Comment payer",
            paragraphs: [
              "Les billets s’achètent à l’avance en ligne sur le portail SIMplifica du gouvernement de Madère : choisissez le sentier, la date et le nombre de personnes, puis payez par carte. Payez avant de partir, car l’internet mobile est souvent capricieux en montagne. Emprunter un sentier sans réservation est une infraction : on peut vous demander de quitter le sentier et vous verbaliser.",
            ],
          },
          {
            heading: "Les droits d’accès lors des sorties avec Pavel",
            paragraphs: [
              "Chaque participant paie lui-même son droit d’accès sur SIMplifica ; Pavel vous indique à l’avance quel billet acheter et pour quelle heure.",
            ],
            list: [
              "Ribeiro Frio & Balcões (PR11) : 4,50 €, à partir d’avril 2027 — 15 €",
              "Levada des 25 Fontes (PR6) : 4,50 €, à partir d’avril 2027 — 18 €",
              "Levada do Caldeirão Verde (PR9) : 4,50 €, à partir d’avril 2027 — 15 €",
              "Randonnée Pico do Areeiro – Pico Ruivo (PR1) : 10,50 €, à partir d’avril 2027 — 18 €",
              "Lever du soleil au Pico do Areeiro et est de Madère avec São Lourenço : droit d’accès uniquement si nous empruntons le sentier",
            ],
          },
        ],
        cta: "Envie de parcourir une levada avec un guide ? Envoyez une demande — Pavel choisira un sentier adapté à la météo et à votre forme.",
      },
      be: {
        title: "Зборы на сцежках Мадэйры ў 2026 і 2027 годзе: цэны і як аплаціць",
        seoTitle: "Зборы на сцежках Мадэйры 2026–2027: цэны і SIMplifica",
        description:
          "Колькі каштуе ўваход на левады і горныя сцежкі Мадэйры зараз і з 1 красавіка 2027 года, як аплаціць на SIMplifica і што будзе без білета.",
        lead: "Каб прайсці па класіфікаванай сцежцы Мадэйры (з кодам PR), трэба загадзя аплаціць збор анлайн. З 1 красавіка 2027 года цэны вырастуць у 2–4 разы. Сабралі актуальныя лічбы і правілы.",
        sections: [
          {
            heading: "Колькі каштуе зараз (2026)",
            paragraphs: [
              "У 2026 годзе збор на класіфікаваных сцежках (PR) — 4,50 € з чалавека. Выключэнне — PR1 Верэда-ду-Арэйру: 10,50 €. Жыхары Мадэйры не плацяць.",
            ],
          },
          {
            heading: "Цэны з 1 красавіка 2027 года",
            paragraphs: [
              "Новыя стаўкі зацверджаны пастановай Portaria n.º 662/2026, апублікаванай 25 лістапада 2026 года. Яны дзейнічаюць для гасцей выспы старэйшых за 12 гадоў.",
            ],
            list: [
              "7,50 € — агульная стаўка для большасці сцежак, у тым ліку Верэда-ду-Арэйру да агляднай Педра-Рыжа, Левада-ду-Мойнью, Левада-ду-Рэй і Верэда-ду-Фанал",
              "15 € — Піку-Руйву, мыс Сан-Лоўрэнсу (PR8), Калдэйран-Вердэ (PR9) і Балкойш (PR11)",
              "18 € — поўны маршрут Верэда-ду-Арэйру (PR1) да Піку-Руйву і Энкумеады, а таксама сетка сцежак Рабасала з левадай 25 крыніц (PR6)",
            ],
          },
          {
            heading: "Цэны яшчэ могуць змяніцца",
            paragraphs: [
              "Кіраўнік урада Мадэйры дапусціў, што павышэнне перагледзяць, калі паток турыстаў зменшыцца. Калі едзеце вясной 2027 года, праверце цэны перад паездкай.",
            ],
          },
          {
            heading: "Як аплаціць",
            paragraphs: [
              "Білет купляюць загадзя анлайн на партале SIMplifica ўрада Мадэйры: выбіраеце сцежку, дату і колькасць людзей і плаціце карткай. Аплаціце да паездкі — у гарах мабільны інтэрнэт часта не ловіць. Выхад на сцежку без браніравання — парушэнне: могуць папрасіць пакінуць сцежку і выпісаць штраф.",
            ],
          },
          {
            heading: "Зборы на экскурсіях Паўла",
            paragraphs: [
              "Збор кожны госць аплачвае сам на SIMplifica, Павел загадзя падкажа, які білет купіць і на які час.",
            ],
            list: [
              "Рыбейру-Фрыу і Балкойш (PR11): 4,50 €, з красавіка 2027 — 15 €",
              "Левада 25 крыніц (PR6): 4,50 €, з красавіка 2027 — 18 €",
              "Левада Калдэйран-Вердэ (PR9): 4,50 €, з красавіка 2027 — 15 €",
              "Паход Піку-ду-Арэйру — Піку-Руйву (PR1): 10,50 €, з красавіка 2027 — 18 €",
              "Узыход сонца на Піку-ду-Арэйру і ўсход з мысам Сан-Лоўрэнсу: збор патрэбны, толькі калі ідзём па сцежцы",
            ],
          },
        ],
        cta: "Хочаце прайсці па левадзе з гідам? Пакіньце заяўку — Павел падбярэ сцежку пад надвор’е і вашу падрыхтоўку.",
      },
      uk: {
        title: "Збори на стежках Мадейри у 2026 і 2027 році: ціни та як оплатити",
        seoTitle: "Збори на стежках Мадейри 2026–2027: ціни та SIMplifica",
        description:
          "Скільки коштує вхід на левади й гірські стежки Мадейри зараз і з 1 квітня 2027 року, як оплатити на SIMplifica і що буде без квитка.",
        lead: "Щоб пройти класифікованою стежкою Мадейри (з кодом PR), потрібно заздалегідь оплатити збір онлайн. З 1 квітня 2027 року ціни зростуть у 2–4 рази. Зібрали актуальні цифри й правила.",
        sections: [
          {
            heading: "Скільки коштує зараз (2026)",
            paragraphs: [
              "У 2026 році збір на класифікованих стежках (PR) — 4,50 € з особи. Виняток — PR1 Вереда-ду-Арейру: 10,50 €. Мешканці Мадейри не платять.",
            ],
          },
          {
            heading: "Ціни з 1 квітня 2027 року",
            paragraphs: [
              "Нові ставки затверджено постановою Portaria n.º 662/2026, опублікованою 25 листопада 2026 року. Вони діють для гостей острова, старших за 12 років.",
            ],
            list: [
              "7,50 € — загальна ставка для більшості стежок, зокрема Вереда-ду-Арейру до оглядової Педра-Ріжа, Левада-ду-Мойнью, Левада-ду-Рей і Вереда-ду-Фанал",
              "15 € — Піку-Руйву, мис Сан-Лоуренсу (PR8), Калдейран-Верде (PR9) і Балкойш (PR11)",
              "18 € — повний маршрут Вереда-ду-Арейру (PR1) до Піку-Руйву й Енкумеади, а також мережа стежок Рабасала з левадою 25 джерел (PR6)",
            ],
          },
          {
            heading: "Ціни ще можуть змінитися",
            paragraphs: [
              "Голова уряду Мадейри припустив, що підвищення переглянуть, якщо потік туристів зменшиться. Якщо їдете навесні 2027 року, перевірте ціни перед поїздкою.",
            ],
          },
          {
            heading: "Як оплатити",
            paragraphs: [
              "Квиток купують заздалегідь онлайн на порталі SIMplifica уряду Мадейри: обираєте стежку, дату й кількість людей і платите карткою. Оплатіть до поїздки — у горах мобільний інтернет часто не ловить. Вихід на стежку без бронювання — порушення: можуть попросити залишити стежку й виписати штраф.",
            ],
          },
          {
            heading: "Збори на екскурсіях Павла",
            paragraphs: [
              "Збір кожен гість оплачує сам на SIMplifica, Павло заздалегідь підкаже, який квиток купити і на який час.",
            ],
            list: [
              "Рібейру-Фріу та Балкойш (PR11): 4,50 €, з квітня 2027 — 15 €",
              "Левада 25 джерел (PR6): 4,50 €, з квітня 2027 — 18 €",
              "Левада Калдейран-Верде (PR9): 4,50 €, з квітня 2027 — 15 €",
              "Похід Піку-ду-Арейру — Піку-Руйву (PR1): 10,50 €, з квітня 2027 — 18 €",
              "Світанок на Піку-ду-Арейру та схід із мисом Сан-Лоуренсу: збір потрібен, лише якщо йдемо стежкою",
            ],
          },
        ],
        cta: "Хочете пройти левадою з гідом? Залиште заявку — Павло підбере стежку під погоду й вашу підготовку.",
      },
      ru: {
        title: "Сборы на тропах Мадейры в 2026 и 2027 году: цены и как оплатить",
        seoTitle: "Сборы на тропах Мадейры 2026–2027: цены и SIMplifica",
        description:
          "Сколько стоит вход на левады и горные тропы Мадейры сейчас и с 1 апреля 2027 года, как оплатить на SIMplifica и что будет без билета.",
        lead: "Чтобы пройти по классифицированной тропе Мадейры (с кодом PR), нужно заранее оплатить сбор онлайн. С 1 апреля 2027 года цены вырастут в 2–4 раза. Собрали актуальные цифры и правила.",
        sections: [
          {
            heading: "Сколько стоит сейчас (2026)",
            paragraphs: [
              "В 2026 году сбор на классифицированных тропах (PR) — 4,50 € с человека. Исключение — PR1 Вереда-ду-Арейру: 10,50 €. Жители Мадейры не платят.",
            ],
          },
          {
            heading: "Цены с 1 апреля 2027 года",
            paragraphs: [
              "Новые ставки утверждены постановлением Portaria n.º 662/2026, опубликованным 25 ноября 2026 года. Они действуют для гостей острова старше 12 лет.",
            ],
            list: [
              "7,50 € — общая ставка для большинства троп, в том числе Вереда-ду-Арейру до смотровой Педра-Рижа, Левада-ду-Мойнью, Левада-ду-Рей и Вереда-ду-Фанал",
              "15 € — Пику-Руйву, мыс Сан-Лоуренсу (PR8), Калдейран-Верде (PR9) и Балкойш (PR11)",
              "18 € — полный маршрут Вереда-ду-Арейру (PR1) к Пику-Руйву и Энкумеаде, а также сеть троп Рабасала с левадой 25 источников (PR6)",
            ],
          },
          {
            heading: "Цены ещё могут измениться",
            paragraphs: [
              "Глава правительства Мадейры допустил, что повышение пересмотрят, если поток туристов снизится. Если едете весной 2027 года, проверьте цены перед поездкой.",
            ],
          },
          {
            heading: "Как оплатить",
            paragraphs: [
              "Билет покупают заранее онлайн на портале SIMplifica правительства Мадейры: выбираете тропу, дату и число людей и платите картой. Оплатите до поездки — в горах мобильный интернет часто не ловит. Выход на тропу без брони — нарушение: могут попросить уйти с тропы и выписать штраф.",
            ],
          },
          {
            heading: "Сборы на экскурсиях Павла",
            paragraphs: [
              "Сбор каждый гость оплачивает сам на SIMplifica, Павел заранее подскажет, какой билет купить и на какое время.",
            ],
            list: [
              "Рибейру-Фриу и Балкойш (PR11): 4,50 €, с апреля 2027 — 15 €",
              "Левада 25 источников (PR6): 4,50 €, с апреля 2027 — 18 €",
              "Левада Калдейран-Верде (PR9): 4,50 €, с апреля 2027 — 15 €",
              "Поход Пику-ду-Арейру — Пику-Руйву (PR1): 10,50 €, с апреля 2027 — 18 €",
              "Рассвет на Пику-ду-Арейру и восток с мысом Сан-Лоуренсу: сбор нужен, только если идём по тропе",
            ],
          },
        ],
        cta: "Хотите пройти по леваде с гидом? Оставьте заявку — Павел подберёт тропу под погоду и вашу подготовку.",
      },
    },
  },
  {
    slug: "funchal-cruise-embarkation-day",
    updated: "2026-12-04",
    imageId: "machico",
    relatedTours: ["cruise-one", "east-north", "camara", "funchal"],
    sources: [
      {
        label: "Echo Boomer — MSC: 15 itinerários com embarque no Funchal, inverno 2026/2027",
        url: "https://echoboomer.pt/msc-cruzeiros-15-itinerarios-embarque-funchal-inverno/",
      },
      {
        label: "MSC Cruises — Cruise Embarkation",
        url: "https://www.msccruises.com/manage-booking/before-you-go/embarkation",
      },
    ],
    copy: {
      ru: {
        title: "Круиз начинается в Фуншале: как провести день посадки или высадки",
        seoTitle: "Круиз из Фуншала: экскурсия в день посадки на лайнер",
        description:
          "Зимой MSC Fantasia по вторникам уходит из Фуншала на Канары. Как провести день до посадки или после высадки: из аэропорта с багажом к терминалу или от лайнера к самолёту.",
        lead: "С 15 декабря 2026 по 23 марта 2027 года MSC Fantasia каждую неделю начинает и заканчивает в Фуншале семидневные круизы по Канарам. Многие прилетают на Мадейру утром, а регистрация на лайнер начинается только по времени из билета. Эти часы можно провести на острове, а не в ожидании у терминала.",
        sections: [
          {
            heading: "Какие круизы стартуют в Фуншале",
            paragraphs: [
              "Этой зимой MSC Fantasia делает 15 семидневных рейсов из Фуншала: Лансароте, Гран-Канария, Ла-Пальма, Тенерифе, Фуэртевентура и обратно на Мадейру. Посадка и высадка проходят в один и тот же день — обычно во вторник. Точное время прихода и отхода судна указано в вашем билете и в приложении MSC for Me.",
            ],
          },
          {
            heading: "Сколько у вас времени",
            paragraphs: [
              "У MSC регистрация начинается в час, указанный в билете, а посадка закрывается за 2 часа до отхода лайнера. От аэропорта до круизного терминала около 20–25 минут по скоростной дороге. Я заранее считаю маршрут так, чтобы вы были у терминала к своему времени регистрации, без гонки в последний час.",
            ],
          },
          {
            heading: "Что успеть",
            paragraphs: [],
            list: [
              "Прилетаете утром и садитесь на лайнер вечером — встречу в аэропорту. Я живу в Машику, это в нескольких минутах от аэропорта. Начнём с востока: смотровая Пику-ду-Фашу над Машику, бухта и жёлтая крепость 1706 года, затем Фуншал и терминал.",
              "Сходите с лайнера и улетаете вечером — заберу у терминала. Камара-ди-Лобуш, стеклянная площадка Кабу-Жиран, панорама Эйра-ду-Серраду, а оттуда в аэропорт к вашему рейсу.",
              "Прилетели накануне или остаётесь после круиза — можно выбрать любой маршрут на целый день: запад с лавовыми бассейнами Порту-Мониш, горы над облаками или левады.",
            ],
          },
          {
            heading: "Что с чемоданами",
            paragraphs: [
              "Чемоданы весь день едут в багажнике машины, к ним не нужно возвращаться. Напишите заранее, сколько у вас мест багажа, — я подтвержу, что всё помещается. На посадке MSC доставляет багаж прямо в каюту, но обычно уже ближе к вечеру, поэтому документы, лекарства и самое нужное держите в ручной клади.",
            ],
          },
          {
            heading: "Сколько стоит",
            paragraphs: [
              "Цена за машину, а не за человека: до 4 гостей, от 200 € за 5 часов, каждый следующий час +40 €. Входные билеты, дегустации и обед оплачиваются отдельно. Предоплата не нужна, детское кресло бесплатно.",
            ],
          },
        ],
        cta: "Напишите название лайнера, дату и время вашего рейса — Павел предложит маршрут от аэропорта до терминала (или от терминала до аэропорта) с запасом времени.",
      },
      uk: {
        title: "Круїз починається у Фуншалі: як провести день посадки або висадки",
        seoTitle: "Круїз із Фуншала: екскурсія в день посадки на лайнер",
        description:
          "Узимку MSC Fantasia щовівторка вирушає з Фуншала на Канари. Як провести день до посадки або після висадки: з аеропорту з багажем до терміналу чи від лайнера до літака.",
        lead: "З 15 грудня 2026 по 23 березня 2027 року MSC Fantasia щотижня починає й закінчує у Фуншалі семиденні круїзи Канарами. Багато хто прилітає на Мадейру зранку, а реєстрація на лайнер починається лише за часом із квитка. Ці години можна провести на острові, а не в очікуванні біля терміналу.",
        sections: [
          {
            heading: "Які круїзи стартують у Фуншалі",
            paragraphs: [
              "Цієї зими MSC Fantasia робить 15 семиденних рейсів із Фуншала: Лансароте, Гран-Канарія, Ла-Пальма, Тенерифе, Фуертевентура і назад на Мадейру. Посадка й висадка відбуваються в один і той самий день — зазвичай у вівторок. Точний час приходу й відходу судна вказано у вашому квитку та в застосунку MSC for Me.",
            ],
          },
          {
            heading: "Скільки у вас часу",
            paragraphs: [
              "У MSC реєстрація починається о годині, зазначеній у квитку, а посадка закривається за 2 години до відходу лайнера. Від аеропорту до круїзного терміналу близько 20–25 хвилин швидкісною дорогою. Я заздалегідь розраховую маршрут так, щоб ви були біля терміналу до свого часу реєстрації, без перегонів в останню годину.",
            ],
          },
          {
            heading: "Що встигнути",
            paragraphs: [],
            list: [
              "Прилітаєте зранку й сідаєте на лайнер увечері — зустріну в аеропорту. Я живу в Машику, за кілька хвилин від аеропорту. Почнемо зі сходу: оглядова Піку-ду-Фашу над Машику, затока й жовта фортеця 1706 року, потім Фуншал і термінал.",
              "Сходите з лайнера й відлітаєте ввечері — заберу біля терміналу. Камара-ді-Лобуш, скляний майданчик Кабу-Жиран, панорама Ейра-ду-Серраду, а звідти до аеропорту на ваш рейс.",
              "Прилетіли напередодні або залишаєтеся після круїзу — можна обрати будь-який маршрут на цілий день: захід із лавовими басейнами Порту-Моніш, гори над хмарами чи левади.",
            ],
          },
          {
            heading: "Що з валізами",
            paragraphs: [
              "Валізи весь день їдуть у багажнику машини, до них не треба повертатися. Напишіть заздалегідь, скільки у вас місць багажу, — я підтверджу, що все поміститься. Під час посадки MSC доставляє багаж просто в каюту, але зазвичай ближче до вечора, тож документи, ліки й найнеобхідніше тримайте в ручній поклажі.",
            ],
          },
          {
            heading: "Скільки коштує",
            paragraphs: [
              "Ціна за машину, а не за людину: до 4 гостей, від 200 € за 5 годин, кожна наступна година +40 €. Вхідні квитки, дегустації та обід оплачуються окремо. Передоплата не потрібна, дитяче крісло безкоштовно.",
            ],
          },
        ],
        cta: "Напишіть назву лайнера, дату й час вашого рейсу — Павло запропонує маршрут від аеропорту до терміналу (або від терміналу до аеропорту) із запасом часу.",
      },
      be: {
        title: "Круіз пачынаецца ў Фуншале: як правесці дзень пасадкі або высадкі",
        seoTitle: "Круіз з Фуншала: экскурсія ў дзень пасадкі на лайнер",
        description:
          "Зімой MSC Fantasia па аўторках адыходзіць з Фуншала на Канары. Як правесці дзень да пасадкі або пасля высадкі: з аэрапорта з багажом да тэрмінала ці ад лайнера да самалёта.",
        lead: "З 15 снежня 2026 па 23 сакавіка 2027 года MSC Fantasia кожны тыдзень пачынае і заканчвае ў Фуншале сямідзённыя круізы па Канарах. Шмат хто прылятае на Мадэйру раніцай, а рэгістрацыя на лайнер пачынаецца толькі ў час з білета. Гэтыя гадзіны можна правесці на востраве, а не ў чаканні каля тэрмінала.",
        sections: [
          {
            heading: "Якія круізы стартуюць у Фуншале",
            paragraphs: [
              "Гэтай зімой MSC Fantasia робіць 15 сямідзённых рэйсаў з Фуншала: Лансаротэ, Гран-Канарыя, Ла-Пальма, Тэнэрыфэ, Фуэртэвентура і назад на Мадэйру. Пасадка і высадка праходзяць у адзін і той жа дзень — звычайна ў аўторак. Дакладны час прыходу і адыходу судна пазначаны ў вашым білеце і ў дадатку MSC for Me.",
            ],
          },
          {
            heading: "Колькі ў вас часу",
            paragraphs: [
              "У MSC рэгістрацыя пачынаецца ў час, пазначаны ў білеце, а пасадка закрываецца за 2 гадзіны да адыходу лайнера. Ад аэрапорта да круізнага тэрмінала каля 20–25 хвілін па хуткаснай дарозе. Я загадзя разлічваю маршрут так, каб вы былі каля тэрмінала да свайго часу рэгістрацыі, без гонкі ў апошнюю гадзіну.",
            ],
          },
          {
            heading: "Што паспець",
            paragraphs: [],
            list: [
              "Прылятаеце раніцай і садзіцеся на лайнер увечары — сустрэну ў аэрапорце. Я жыву ў Машыку, гэта за некалькі хвілін ад аэрапорта. Пачнём з усходу: аглядная Піку-ду-Фашу над Машыку, бухта і жоўтая крэпасць 1706 года, потым Фуншал і тэрмінал.",
              "Сыходзіце з лайнера і вылятаеце ўвечары — забяру каля тэрмінала. Камара-дзі-Лобуш, шкляная пляцоўка Кабу-Жыран, панарама Эйра-ду-Сераду, а адтуль у аэрапорт на ваш рэйс.",
              "Прыляцелі напярэдадні або застаяцеся пасля круіза — можна выбраць любы маршрут на цэлы дзень: захад з лававымі басейнамі Порту-Моніш, горы над аблокамі ці левады.",
            ],
          },
          {
            heading: "Што з чамаданамі",
            paragraphs: [
              "Чамаданы ўвесь дзень едуць у багажніку машыны, да іх не трэба вяртацца. Напішыце загадзя, колькі ў вас месцаў багажу, — я пацверджу, што ўсё змяшчаецца. На пасадцы MSC дастаўляе багаж проста ў каюту, але звычайна бліжэй да вечара, таму дакументы, лекі і самае патрэбнае трымайце ў ручной паклажы.",
            ],
          },
          {
            heading: "Колькі каштуе",
            paragraphs: [
              "Цана за машыну, а не за чалавека: да 4 гасцей, ад 200 € за 5 гадзін, кожная наступная гадзіна +40 €. Уваходныя білеты, дэгустацыі і абед аплачваюцца асобна. Перадаплата не патрэбна, дзіцячае крэсла бясплатна.",
            ],
          },
        ],
        cta: "Напішыце назву лайнера, дату і час вашага рэйса — Павел прапануе маршрут ад аэрапорта да тэрмінала (або ад тэрмінала да аэрапорта) з запасам часу.",
      },
      en: {
        title: "Your cruise starts in Funchal: how to spend embarkation or disembarkation day",
        seoTitle: "Cruise from Funchal: a private tour on embarkation day",
        description:
          "This winter MSC Fantasia sails from Funchal to the Canaries every Tuesday. How to spend the day before boarding or after leaving the ship: from the airport with your luggage to the terminal, or from the ship to your flight.",
        lead: "From 15 December 2026 to 23 March 2027, MSC Fantasia starts and ends seven-night Canary Islands cruises in Funchal every week. Many guests land on Madeira in the morning, but check-in only opens at the time on their ticket. You can spend those hours seeing the island instead of waiting outside the terminal.",
        sections: [
          {
            heading: "Which cruises start in Funchal",
            paragraphs: [
              "This winter MSC Fantasia runs 15 seven-night cruises from Funchal: Lanzarote, Gran Canaria, La Palma, Tenerife, Fuerteventura and back to Madeira. Embarkation and disembarkation happen on the same day, usually a Tuesday. The ship’s exact arrival and departure times are on your ticket and in the MSC for Me app.",
            ],
          },
          {
            heading: "How much time you have",
            paragraphs: [
              "With MSC, check-in starts at the time printed on your ticket, and check-in and boarding close 2 hours before the ship departs. The airport is about 20–25 minutes from the cruise terminal on the expressway. I plan the route so you reach the terminal for your check-in slot, with no race in the last hour.",
            ],
          },
          {
            heading: "What fits into the day",
            paragraphs: [],
            list: [
              "Landing in the morning and boarding in the evening — I meet you at the airport. I live in Machico, a few minutes away. We start in the east: the Pico do Facho viewpoint above Machico, the bay and its yellow 1706 fort, then Funchal and the terminal.",
              "Leaving the ship and flying out in the evening — I pick you up at the terminal. Câmara de Lobos, the Cabo Girão glass platform, the Eira do Serrado viewpoint, then on to the airport for your flight.",
              "Arriving the day before or staying on after the cruise — choose any full-day route: the west and the Porto Moniz lava pools, the mountains above the clouds, or a levada walk.",
            ],
          },
          {
            heading: "What about the luggage",
            paragraphs: [
              "Your suitcases stay in the car boot all day, so there is no need to go back for them. Tell me in advance how many bags you have and I will confirm they fit. At embarkation MSC delivers luggage to your cabin, usually from late afternoon, so keep documents, medicines and essentials in your hand luggage.",
            ],
          },
          {
            heading: "What it costs",
            paragraphs: [
              "The price is per car, not per person: up to 4 guests, from €200 for 5 hours and €40 for each extra hour. Entrance tickets, tastings and lunch are paid separately. No prepayment; a child seat is free.",
            ],
          },
        ],
        cta: "Send your ship’s name, the date and your flight time — Pavel will suggest a route from the airport to the terminal (or the other way round) with time to spare.",
      },
      de: {
        title: "Ihre Kreuzfahrt beginnt in Funchal: so nutzen Sie den Ein- oder Ausschiffungstag",
        seoTitle: "Kreuzfahrt ab Funchal: private Tour am Einschiffungstag",
        description:
          "Diesen Winter fährt die MSC Fantasia jeden Dienstag von Funchal zu den Kanaren. So verbringen Sie den Tag vor dem Einschiffen oder nach dem Ausschiffen: vom Flughafen mit Gepäck zum Terminal oder vom Schiff zum Flug.",
        lead: "Vom 15. Dezember 2026 bis zum 23. März 2027 beginnt und endet die MSC Fantasia jede Woche siebentägige Kanaren-Kreuzfahrten in Funchal. Viele Gäste landen morgens auf Madeira, der Check-in öffnet aber erst zu der Zeit auf dem Ticket. Diese Stunden können Sie nutzen, um die Insel zu sehen, statt vor dem Terminal zu warten.",
        sections: [
          {
            heading: "Welche Kreuzfahrten in Funchal beginnen",
            paragraphs: [
              "Diesen Winter fährt die MSC Fantasia 15 siebentägige Kreuzfahrten ab Funchal: Lanzarote, Gran Canaria, La Palma, Teneriffa, Fuerteventura und zurück nach Madeira. Ein- und Ausschiffung finden am selben Tag statt, meist an einem Dienstag. Die genauen Ankunfts- und Abfahrtszeiten stehen auf Ihrem Ticket und in der App MSC for Me.",
            ],
          },
          {
            heading: "Wie viel Zeit Sie haben",
            paragraphs: [
              "Bei MSC beginnt der Check-in zu der auf dem Ticket angegebenen Zeit; Check-in und Einschiffung schließen 2 Stunden vor dem Ablegen. Vom Flughafen zum Kreuzfahrtterminal sind es über die Schnellstraße etwa 20–25 Minuten. Ich plane die Route so, dass Sie pünktlich zu Ihrem Check-in-Fenster am Terminal sind, ohne Wettlauf in der letzten Stunde.",
            ],
          },
          {
            heading: "Was an diesen Tag passt",
            paragraphs: [],
            list: [
              "Landung am Morgen und Einschiffung am Abend — ich hole Sie am Flughafen ab. Ich wohne in Machico, wenige Minuten entfernt. Wir beginnen im Osten: Aussichtspunkt Pico do Facho über Machico, die Bucht mit ihrem gelben Fort von 1706, dann Funchal und das Terminal.",
              "Ausschiffung und Abflug am Abend — ich hole Sie am Terminal ab. Câmara de Lobos, die Glasplattform von Cabo Girão, der Aussichtspunkt Eira do Serrado und dann zum Flughafen.",
              "Anreise am Vortag oder Verlängerung nach der Kreuzfahrt — wählen Sie eine beliebige Tagestour: den Westen mit den Lavapools von Porto Moniz, die Berge über den Wolken oder eine Levada-Wanderung.",
            ],
          },
          {
            heading: "Und das Gepäck?",
            paragraphs: [
              "Ihre Koffer bleiben den ganzen Tag im Kofferraum, Sie müssen also nicht zurück, um sie zu holen. Sagen Sie mir vorab, wie viele Gepäckstücke Sie haben, und ich bestätige, dass sie passen. Bei der Einschiffung bringt MSC das Gepäck in die Kabine, meist ab dem späten Nachmittag — Dokumente, Medikamente und das Nötigste gehören also ins Handgepäck.",
            ],
          },
          {
            heading: "Was es kostet",
            paragraphs: [
              "Der Preis gilt pro Auto, nicht pro Person: bis zu 4 Gäste, ab 200 € für 5 Stunden und 40 € für jede weitere Stunde. Eintritte, Verkostungen und Mittagessen werden separat bezahlt. Keine Vorauszahlung; ein Kindersitz ist kostenlos.",
            ],
          },
        ],
        cta: "Senden Sie den Namen Ihres Schiffs, das Datum und Ihre Flugzeit — Pavel schlägt eine Route vom Flughafen zum Terminal (oder umgekehrt) mit Zeitreserve vor.",
      },
      fr: {
        title:
          "Votre croisière part de Funchal : comment profiter du jour d’embarquement ou de débarquement",
        seoTitle: "Croisière au départ de Funchal : une sortie privée le jour J",
        description:
          "Cet hiver, le MSC Fantasia part de Funchal vers les Canaries chaque mardi. Comment occuper la journée avant l’embarquement ou après le débarquement : de l’aéroport au terminal avec vos bagages, ou du navire à votre vol.",
        lead: "Du 15 décembre 2026 au 23 mars 2027, le MSC Fantasia commence et termine chaque semaine des croisières de sept nuits aux Canaries à Funchal. Beaucoup de passagers atterrissent à Madère le matin, mais l’enregistrement n’ouvre qu’à l’heure indiquée sur le billet. Ces heures peuvent servir à découvrir l’île plutôt qu’à attendre devant le terminal.",
        sections: [
          {
            heading: "Quelles croisières partent de Funchal",
            paragraphs: [
              "Cet hiver, le MSC Fantasia effectue 15 croisières de sept nuits au départ de Funchal : Lanzarote, Grande Canarie, La Palma, Tenerife, Fuerteventura et retour à Madère. Embarquement et débarquement ont lieu le même jour, généralement un mardi. Les heures exactes d’arrivée et de départ figurent sur votre billet et dans l’application MSC for Me.",
            ],
          },
          {
            heading: "Combien de temps vous avez",
            paragraphs: [
              "Chez MSC, l’enregistrement commence à l’heure imprimée sur votre billet, et l’enregistrement comme l’embarquement ferment 2 heures avant le départ du navire. L’aéroport est à environ 20–25 minutes du terminal de croisière par la voie rapide. Je prévois l’itinéraire pour que vous arriviez au terminal à votre créneau d’enregistrement, sans course dans la dernière heure.",
            ],
          },
          {
            heading: "Ce que l’on peut faire dans la journée",
            paragraphs: [],
            list: [
              "Arrivée le matin et embarquement le soir — je vous attends à l’aéroport. J’habite à Machico, à quelques minutes. On commence par l’est : le belvédère du Pico do Facho au-dessus de Machico, la baie et son fort jaune de 1706, puis Funchal et le terminal.",
              "Débarquement et vol le soir — je vous prends au terminal. Câmara de Lobos, la plateforme vitrée de Cabo Girão, le belvédère d’Eira do Serrado, puis direction l’aéroport pour votre vol.",
              "Arrivée la veille ou séjour prolongé après la croisière — choisissez n’importe quel itinéraire à la journée : l’ouest et les piscines de lave de Porto Moniz, la montagne au-dessus des nuages, ou une marche le long d’une levada.",
            ],
          },
          {
            heading: "Et les bagages ?",
            paragraphs: [
              "Vos valises restent toute la journée dans le coffre : inutile de repasser les chercher. Dites-moi à l’avance combien vous avez de bagages et je vous confirmerai qu’ils rentrent. À l’embarquement, MSC livre les bagages en cabine, généralement à partir de la fin d’après-midi : gardez vos papiers, médicaments et affaires essentielles dans votre bagage à main.",
            ],
          },
          {
            heading: "Combien cela coûte",
            paragraphs: [
              "Le prix s’entend par voiture, et non par personne : jusqu’à 4 personnes, à partir de 200 € pour 5 heures et 40 € par heure supplémentaire. Entrées, dégustations et déjeuner sont à régler à part. Aucun acompte ; le siège enfant est gratuit.",
            ],
          },
        ],
        cta: "Envoyez le nom de votre navire, la date et l’heure de votre vol — Pavel vous proposera un itinéraire de l’aéroport au terminal (ou l’inverse) avec de la marge.",
      },
    },
  },
  {
    slug: "queimadas-forest-park",
    updated: "2026-12-07",
    imageId: "santana",
    relatedTours: ["caldeirao-verde", "east-north", "levada-25-fontes", "whole-island"],
    sources: [
      {
        label: "Visit Madeira — Queimadas Forest Park",
        url: "https://www.visitmadeira.com/en/what-to-do/nature-seekers/laurissilva-forest/queimadas-forest-park",
      },
      {
        label: "Visit Madeira — PR 9 Levada do Caldeirão Verde",
        url: "https://visitmadeira.com/en/what-to-do/nature-seekers/activities/hiking/pr-9-levada-do-caldeirao-verde/",
      },
      {
        label: "Visit Madeira — PR 9.1 Levada do Caldeirão Verde, um caminho para todos",
        url: "https://www.visitmadeira.com/en/what-to-do/nature-seekers/activities/hiking/pr-91-levada-do-caldeirao-verde-um-caminho-para-todos",
      },
      {
        label: "IFCN Madeira — Árvores e bosques singulares: Parque Florestal das Queimadas",
        url: "https://ifcn.madeira.gov.pt/images/FotosArtigos/Florestas/ASMAC/ASMAC97.pdf",
      },
    ],
    copy: {
      ru: {
        title:
          "Лесной парк Кеймадаш (Parque Florestal das Queimadas): лавровый лес, домик с соломенной крышей и начало левады Калдейран-Верде",
        seoTitle: "Парк Кеймадаш на Мадейре: левада Калдейран-Верде, билеты, как добраться",
        description:
          "Лесной парк Кеймадаш над Сантаной: реликтовый лавровый лес, традиционный домик с соломенной крышей, тропы PR9 и PR9.1, цены на билеты и парковку, и как я провожу здесь экскурсии.",
        lead: "Кеймадаш — лесной парк в горах над Сантаной, на северном побережье Мадейры. Отсюда начинается одна из самых красивых левад острова, к водопаду Калдейран-Верде, а рядом с парковкой стоит треугольный домик с соломенной крышей. Рассказываю, что здесь посмотреть, какую тропу выбрать и как я вожу сюда гостей.",
        sections: [
          {
            heading: "Что это за место",
            paragraphs: [
              "Парк находится в муниципалитете Сантана, на высоте около 900 метров. Вокруг — лавровый лес Лауриссилва, который ЮНЕСКО внесло в список Всемирного наследия в 1999 году. Здесь растут вековые лавры, тил и мадейрская черника, а в кронах часто слышно мадейрского королька и лаврового голубя.",
              "Это одно из самых посещаемых лесных мест Мадейры: сюда приезжают и туристы, и местные — гулять, устраивать пикники и начинать походы.",
            ],
          },
          {
            heading: "Домик с соломенной крышей",
            paragraphs: [
              "У входа в парк стоит Casa das Queimadas — дом, построенный по образцу традиционных домиков Сантаны: треугольный, с крышей из соломы. Когда-то это был приют для путников и лесников, сейчас внутри «Дом мадейрских традиций» с коллекцией предметов старого крестьянского быта. Рядом — пруд с утками, столы для пикника и небольшое кафе.",
            ],
          },
          {
            heading: "Какие тропы начинаются в Кеймадаш",
            paragraphs: [],
            list: [
              "PR9 — Левада Калдейран-Верде. Вдоль канала через лес и несколько тоннелей к «Зелёному котлу», где водопад падает в каменную чашу. До водопада около 6,5 км в одну сторону, весь маршрут до Калдейран-ду-Инферну — 8,7 км. Сложность средняя, высота 870–1020 м. Тропа местами узкая, с обрывами и мокрыми камнями.",
              "PR9.1 — «Дорога для всех». Ровная широкая дорожка 1,9 км до парка Пику-дас-Педраш, около 45 минут. Без тоннелей и обрывов — подходит для детей, пожилых гостей и тех, кто хочет просто погулять по лесу.",
            ],
          },
          {
            heading: "Билеты и парковка",
            paragraphs: [
              "За вход на тропы PR9 и PR9.1 платят онлайн на портале SIMplifica: сейчас 4,50 € с человека старше 12 лет, дети до 12 лет бесплатно. С 1 апреля 2027 года сбор на PR9 вырастет до 15 €. Парковка у парка платная — 2 € в час. Дорога к ней узкая и крутая, с двусторонним движением и слепыми поворотами, а в середине дня мест часто не хватает.",
            ],
          },
          {
            heading: "Как я провожу экскурсии в Кеймадаш",
            paragraphs: [],
            list: [
              "Полный день на леваде Калдейран-Верде — около 7 часов, 280 € за машину до 4 человек. Забираю из отеля, заранее оформляем билеты на тропу, а накануне я проверяю погоду и официальный статус тропы.",
              "Лёгкая прогулка по PR9.1 — её можно добавить в день по востоку и северу острова, вместе с домиками Сантаны. Хороший вариант для семей с детьми и для тех, кто не готов к длинному походу.",
              "Приезжаем пораньше — до основного потока машин. Утром в лесу тише, а туман между стволами выглядит особенно красиво.",
              "Дорогу и парковку беру на себя: вам не нужно ехать по горному серпантину самим.",
            ],
          },
          {
            heading: "Что взять с собой",
            paragraphs: [],
            list: [
              "Обувь с хорошей подошвой — камни у левады часто мокрые",
              "Дождевик и тёплую кофту: на высоте 900 метров прохладнее, чем на побережье",
              "Фонарик или налобный фонарь для тоннелей на PR9",
              "Воду и перекус",
            ],
          },
        ],
        cta: "Хотите пройти леваду Калдейран-Верде или просто погулять по лесу Кеймадаш? Напишите даты — Павел подберёт день по погоде и оформит билеты на тропу.",
      },
      uk: {
        title:
          "Лісовий парк Кеймадаш (Parque Florestal das Queimadas): лавровий ліс, будиночок із солом’яним дахом і початок левади Калдейран-Верде",
        seoTitle: "Парк Кеймадаш на Мадейрі: левада Калдейран-Верде, квитки, як дістатися",
        description:
          "Лісовий парк Кеймадаш над Сантаною: реліктовий лавровий ліс, традиційний будиночок із солом’яним дахом, стежки PR9 і PR9.1, ціни на квитки й паркування, і як я проводжу тут екскурсії.",
        lead: "Кеймадаш — лісовий парк у горах над Сантаною, на північному узбережжі Мадейри. Звідси починається одна з найгарніших левад острова, до водоспаду Калдейран-Верде, а біля паркування стоїть трикутний будиночок із солом’яним дахом. Розповідаю, що тут подивитися, яку стежку обрати і як я вожу сюди гостей.",
        sections: [
          {
            heading: "Що це за місце",
            paragraphs: [
              "Парк розташований у муніципалітеті Сантана, на висоті близько 900 метрів. Довкола — лавровий ліс Лаурісілва, який ЮНЕСКО внесло до списку Світової спадщини 1999 року. Тут ростуть столітні лаври, тіл і мадейрська чорниця, а в кронах часто чути мадейрського королька й лаврового голуба.",
              "Це одне з найвідвідуваніших лісових місць Мадейри: сюди приїжджають і туристи, і місцеві — гуляти, влаштовувати пікніки й починати походи.",
            ],
          },
          {
            heading: "Будиночок із солом’яним дахом",
            paragraphs: [
              "Біля входу до парку стоїть Casa das Queimadas — будинок за зразком традиційних будиночків Сантани: трикутний, із дахом із соломи. Колись це був притулок для подорожніх і лісників, тепер усередині «Дім мадейрських традицій» із колекцією предметів старого селянського побуту. Поруч — ставок із качками, столи для пікніка й невелике кафе.",
            ],
          },
          {
            heading: "Які стежки починаються в Кеймадаш",
            paragraphs: [],
            list: [
              "PR9 — Левада Калдейран-Верде. Уздовж каналу через ліс і кілька тунелів до «Зеленого котла», де водоспад падає в кам’яну чашу. До водоспаду близько 6,5 км в один бік, весь маршрут до Калдейран-ду-Інферну — 8,7 км. Складність середня, висота 870–1020 м. Стежка місцями вузька, з урвищами й мокрим камінням.",
              "PR9.1 — «Дорога для всіх». Рівна широка доріжка 1,9 км до парку Піку-даш-Педраш, близько 45 хвилин. Без тунелів і урвищ — підходить для дітей, літніх гостей і тих, хто хоче просто погуляти лісом.",
            ],
          },
          {
            heading: "Квитки й паркування",
            paragraphs: [
              "За вхід на стежки PR9 і PR9.1 платять онлайн на порталі SIMplifica: зараз 4,50 € з особи старше 12 років, діти до 12 років безкоштовно. З 1 квітня 2027 року збір на PR9 зросте до 15 €. Паркування біля парку платне — 2 € на годину. Дорога до нього вузька й крута, із двостороннім рухом і сліпими поворотами, а в середині дня місць часто бракує.",
            ],
          },
          {
            heading: "Як я проводжу екскурсії в Кеймадаш",
            paragraphs: [],
            list: [
              "Повний день на леваді Калдейран-Верде — близько 7 годин, 280 € за машину до 4 осіб. Забираю з готелю, заздалегідь оформлюємо квитки на стежку, а напередодні я перевіряю погоду й офіційний статус стежки.",
              "Легка прогулянка PR9.1 — її можна додати до дня сходом і північчю острова, разом із будиночками Сантани. Добрий варіант для сімей із дітьми й для тих, хто не готовий до довгого походу.",
              "Приїжджаємо раніше — до основного потоку машин. Зранку в лісі тихіше, а туман між стовбурами виглядає особливо гарно.",
              "Дорогу й паркування беру на себе: вам не потрібно їхати гірським серпантином самим.",
            ],
          },
          {
            heading: "Що взяти з собою",
            paragraphs: [],
            list: [
              "Взуття з добрим протектором — каміння біля левади часто мокре",
              "Дощовик і теплу кофту: на висоті 900 метрів прохолодніше, ніж на узбережжі",
              "Ліхтарик або налобний ліхтар для тунелів на PR9",
              "Воду й перекус",
            ],
          },
        ],
        cta: "Хочете пройти леваду Калдейран-Верде або просто погуляти лісом Кеймадаш? Напишіть дати — Павло підбере день за погодою й оформить квитки на стежку.",
      },
      be: {
        title:
          "Лясны парк Кеймадаш (Parque Florestal das Queimadas): лаўровы лес, домік з саламяным дахам і пачатак левады Калдэйран-Вердэ",
        seoTitle: "Парк Кеймадаш на Мадэйры: левада Калдэйран-Вердэ, білеты, як дабрацца",
        description:
          "Лясны парк Кеймадаш над Сантанай: рэліктавы лаўровы лес, традыцыйны домік з саламяным дахам, сцежкі PR9 і PR9.1, кошты білетаў і паркоўкі, і як я праводжу тут экскурсіі.",
        lead: "Кеймадаш — лясны парк у гарах над Сантанай, на паўночным узбярэжжы Мадэйры. Адсюль пачынаецца адна з самых прыгожых левад выспы, да вадаспаду Калдэйран-Вердэ, а каля паркоўкі стаіць трохвугольны домік з саламяным дахам. Расказваю, што тут паглядзець, якую сцежку выбраць і як я вязу сюды гасцей.",
        sections: [
          {
            heading: "Што гэта за месца",
            paragraphs: [
              "Парк знаходзіцца ў муніцыпалітэце Сантана, на вышыні каля 900 метраў. Вакол — лаўровы лес Лаўрысілва, які ЮНЕСКА ўнесла ў спіс Сусветнай спадчыны ў 1999 годзе. Тут растуць векавыя лаўры, тыл і мадэйрская чарніца, а ў кронах часта чуваць мадэйрскага каралька і лаўровага голуба.",
              "Гэта адно з самых наведвальных лясных месцаў Мадэйры: сюды прыязджаюць і турысты, і мясцовыя — гуляць, ладзіць пікнікі і пачынаць паходы.",
            ],
          },
          {
            heading: "Домік з саламяным дахам",
            paragraphs: [
              "Каля ўваходу ў парк стаіць Casa das Queimadas — дом па ўзоры традыцыйных домікаў Сантаны: трохвугольны, з дахам з саломы. Калісьці гэта быў прытулак для падарожнікаў і ляснікоў, цяпер унутры «Дом мадэйрскіх традыцый» з калекцыяй рэчаў старога сялянскага побыту. Побач — сажалка з качкамі, сталы для пікніка і невялікая кавярня.",
            ],
          },
          {
            heading: "Якія сцежкі пачынаюцца ў Кеймадаш",
            paragraphs: [],
            list: [
              "PR9 — Левада Калдэйран-Вердэ. Уздоўж канала праз лес і некалькі тунэляў да «Зялёнага катла», дзе вадаспад падае ў каменную чашу. Да вадаспаду каля 6,5 км у адзін бок, увесь маршрут да Калдэйран-ду-Інфэрну — 8,7 км. Складанасць сярэдняя, вышыня 870–1020 м. Сцежка месцамі вузкая, з абрывамі і мокрымі камянямі.",
              "PR9.1 — «Дарога для ўсіх». Роўная шырокая дарожка 1,9 км да парку Піку-даш-Пэдраш, каля 45 хвілін. Без тунэляў і абрываў — падыходзіць для дзяцей, пажылых гасцей і тых, хто хоча проста пагуляць па лесе.",
            ],
          },
          {
            heading: "Білеты і паркоўка",
            paragraphs: [
              "За ўваход на сцежкі PR9 і PR9.1 плацяць анлайн на партале SIMplifica: цяпер 4,50 € з чалавека старэйшага за 12 гадоў, дзеці да 12 гадоў бясплатна. З 1 красавіка 2027 года збор на PR9 вырасце да 15 €. Паркоўка каля парку платная — 2 € за гадзіну. Дарога да яе вузкая і крутая, з двухбаковым рухам і сляпымі паваротамі, а ў сярэдзіне дня месцаў часта не хапае.",
            ],
          },
          {
            heading: "Як я праводжу экскурсіі ў Кеймадаш",
            paragraphs: [],
            list: [
              "Поўны дзень на леваде Калдэйран-Вердэ — каля 7 гадзін, 280 € за машыну да 4 чалавек. Забіраю з гатэля, загадзя афармляем білеты на сцежку, а напярэдадні я правяраю надвор’е і афіцыйны статус сцежкі.",
              "Лёгкая прагулка па PR9.1 — яе можна дадаць у дзень па ўсходзе і поўначы выспы, разам з домікамі Сантаны. Добры варыянт для сем’яў з дзецьмі і для тых, хто не гатовы да доўгага паходу.",
              "Прыязджаем раней — да асноўнага патоку машын. Раніцай у лесе цішэй, а туман паміж стваламі выглядае асабліва прыгожа.",
              "Дарогу і паркоўку бяру на сябе: вам не трэба ехаць па горным серпантыне самім.",
            ],
          },
          {
            heading: "Што ўзяць з сабой",
            paragraphs: [],
            list: [
              "Абутак з добрай падэшвай — камяні каля левады часта мокрыя",
              "Дажджавік і цёплую кофту: на вышыні 900 метраў халадней, чым на ўзбярэжжы",
              "Ліхтарык або налобны ліхтар для тунэляў на PR9",
              "Ваду і перакус",
            ],
          },
        ],
        cta: "Хочаце прайсці леваду Калдэйран-Вердэ ці проста пагуляць па лесе Кеймадаш? Напішыце даты — Павел падбярэ дзень па надвор’і і аформіць білеты на сцежку.",
      },
      en: {
        title:
          "Queimadas Forest Park (Parque Florestal das Queimadas): laurel forest, a thatched house and the start of the Caldeirão Verde levada",
        seoTitle: "Queimadas Forest Park, Madeira: Caldeirão Verde levada, tickets, access",
        description:
          "Queimadas Forest Park above Santana: ancient laurel forest, a traditional thatched house, the PR9 and PR9.1 trails, ticket and parking prices, and how I run my tours here.",
        lead: "Queimadas is a forest park in the hills above Santana, on Madeira’s north coast. One of the island’s most beautiful levadas starts here, leading to the Caldeirão Verde waterfall, and next to the car park stands a triangular house with a thatched roof. Here is what to see, which trail to choose and how I bring guests here.",
        sections: [
          {
            heading: "What kind of place it is",
            paragraphs: [
              "The park lies in the municipality of Santana, at around 900 metres. It is surrounded by the Laurissilva laurel forest, a UNESCO World Heritage Site since 1999. Old laurels, til trees and Madeira blueberry grow here, and you can often hear the Madeira firecrest and the laurel pigeon in the canopy.",
              "It is one of Madeira’s busiest forest spots: tourists and locals alike come here to walk, picnic and set off on hikes.",
            ],
          },
          {
            heading: "The thatched house",
            paragraphs: [
              "At the park entrance stands Casa das Queimadas, built like the traditional houses of Santana: triangular, with a thatched roof. It was once a shelter for travellers and foresters; today it is the House of Madeiran Traditions, with a collection of objects from old rural life. Next to it are a duck pond, picnic tables and a small café.",
            ],
          },
          {
            heading: "Trails that start at Queimadas",
            paragraphs: [],
            list: [
              "PR9 — Levada do Caldeirão Verde. Along the channel through the forest and several tunnels to the ‘Green Cauldron’, where a waterfall drops into a rocky bowl. About 6.5 km one way to the waterfall; the full trail to Caldeirão do Inferno is 8.7 km. Moderate difficulty, altitude 870–1,020 m. In places the path is narrow, with drops and wet stones.",
              "PR9.1 — ‘A path for everyone’. A flat, wide 1.9 km track to Pico das Pedras park, about 45 minutes. No tunnels or drops — good for children, older guests and anyone who just wants a forest walk.",
            ],
          },
          {
            heading: "Tickets and parking",
            paragraphs: [
              "Access to the PR9 and PR9.1 trails is paid online on the SIMplifica portal: currently €4.50 per person over 12, free for children up to 12. From 1 April 2027 the PR9 fee rises to €15. Parking at the park costs €2 per hour. The road up is narrow and steep, two-way with blind bends, and by midday spaces often run out.",
            ],
          },
          {
            heading: "How I run tours at Queimadas",
            paragraphs: [],
            list: [
              "A full day on the Caldeirão Verde levada — about 7 hours, €280 per car for up to 4 guests. I pick you up at your hotel, we book the trail tickets in advance, and the day before I check the weather and the official trail status.",
              "An easy walk on PR9.1 — it can be added to a day in the east and north of the island, together with the Santana houses. A good option for families with children and anyone not ready for a long hike.",
              "We arrive early, before the main stream of cars. The forest is quieter in the morning, and mist between the trunks looks especially beautiful.",
              "I handle the drive and the parking, so you don’t have to tackle the mountain road yourself.",
            ],
          },
          {
            heading: "What to bring",
            paragraphs: [],
            list: [
              "Shoes with a good grip — the stones by the levada are often wet",
              "A rain jacket and a warm layer: it is cooler at 900 metres than on the coast",
              "A torch or headlamp for the tunnels on PR9",
              "Water and a snack",
            ],
          },
        ],
        cta: "Want to walk the Caldeirão Verde levada or just stroll through the Queimadas forest? Send your dates — Pavel will pick a day by the forecast and book the trail tickets.",
      },
      de: {
        title:
          "Waldpark Queimadas (Parque Florestal das Queimadas): Lorbeerwald, ein Strohdachhaus und der Start der Levada Caldeirão Verde",
        seoTitle: "Waldpark Queimadas, Madeira: Levada Caldeirão Verde, Tickets, Anfahrt",
        description:
          "Der Waldpark Queimadas oberhalb von Santana: uralter Lorbeerwald, ein traditionelles Strohdachhaus, die Wege PR9 und PR9.1, Ticket- und Parkpreise und wie ich hier meine Touren gestalte.",
        lead: "Queimadas ist ein Waldpark in den Hügeln oberhalb von Santana an der Nordküste Madeiras. Hier beginnt eine der schönsten Levadas der Insel, die zum Wasserfall Caldeirão Verde führt, und neben dem Parkplatz steht ein dreieckiges Haus mit Strohdach. Was Sie sehen können, welchen Weg Sie wählen und wie ich Gäste hierher bringe.",
        sections: [
          {
            heading: "Was für ein Ort das ist",
            paragraphs: [
              "Der Park liegt in der Gemeinde Santana auf etwa 900 Metern Höhe. Ringsum wächst der Lorbeerwald Laurissilva, seit 1999 UNESCO-Weltnaturerbe. Hier stehen alte Lorbeerbäume, Stinklorbeer und Madeira-Heidelbeere, und in den Baumkronen hört man oft das Madeiragoldhähnchen und die Lorbeertaube.",
              "Es ist einer der meistbesuchten Waldorte Madeiras: Touristen wie Einheimische kommen zum Spazieren, Picknicken und als Ausgangspunkt für Wanderungen.",
            ],
          },
          {
            heading: "Das Strohdachhaus",
            paragraphs: [
              "Am Parkeingang steht die Casa das Queimadas, gebaut wie die traditionellen Häuser von Santana: dreieckig, mit Strohdach. Früher war sie eine Unterkunft für Reisende und Förster; heute ist sie das Haus der Madeirensischen Traditionen mit einer Sammlung von Gegenständen aus dem alten Landleben. Daneben gibt es einen Ententeich, Picknicktische und ein kleines Café.",
            ],
          },
          {
            heading: "Wege, die in Queimadas beginnen",
            paragraphs: [],
            list: [
              "PR9 — Levada do Caldeirão Verde. Entlang des Kanals durch den Wald und mehrere Tunnel zum „Grünen Kessel“, wo ein Wasserfall in ein Felsbecken stürzt. Etwa 6,5 km einfach bis zum Wasserfall; der ganze Weg bis Caldeirão do Inferno misst 8,7 km. Mittlere Schwierigkeit, Höhe 870–1.020 m. Stellenweise ist der Pfad schmal, mit Abgründen und nassen Steinen.",
              "PR9.1 — „Ein Weg für alle“. Ein flacher, breiter Weg von 1,9 km zum Park Pico das Pedras, etwa 45 Minuten. Keine Tunnel, keine Abgründe — gut für Kinder, ältere Gäste und alle, die einfach durch den Wald spazieren möchten.",
            ],
          },
          {
            heading: "Tickets und Parken",
            paragraphs: [
              "Der Zugang zu den Wegen PR9 und PR9.1 wird online auf dem Portal SIMplifica bezahlt: derzeit 4,50 € pro Person über 12 Jahre, Kinder bis 12 frei. Ab dem 1. April 2027 steigt die Gebühr für PR9 auf 15 €. Parken am Park kostet 2 € pro Stunde. Die Zufahrt ist schmal und steil, mit Gegenverkehr und unübersichtlichen Kurven, und gegen Mittag sind die Plätze oft belegt.",
            ],
          },
          {
            heading: "Wie ich Touren in Queimadas gestalte",
            paragraphs: [],
            list: [
              "Ein ganzer Tag an der Levada Caldeirão Verde — etwa 7 Stunden, 280 € pro Auto für bis zu 4 Gäste. Ich hole Sie im Hotel ab, wir buchen die Wegtickets vorab, und am Vortag prüfe ich Wetter und offiziellen Wegstatus.",
              "Ein leichter Spaziergang auf PR9.1 — lässt sich mit einem Tag im Osten und Norden der Insel und den Häusern von Santana verbinden. Eine gute Wahl für Familien mit Kindern und alle, die keine lange Wanderung möchten.",
              "Wir kommen früh, vor dem Hauptstrom der Autos. Morgens ist der Wald ruhiger, und Nebel zwischen den Stämmen sieht besonders schön aus.",
              "Fahren und Parken übernehme ich, Sie müssen sich also nicht selbst auf die Bergstraße wagen.",
            ],
          },
          {
            heading: "Was Sie mitnehmen sollten",
            paragraphs: [],
            list: [
              "Schuhe mit gutem Profil — die Steine an der Levada sind oft nass",
              "Regenjacke und eine warme Schicht: Auf 900 Metern ist es kühler als an der Küste",
              "Taschen- oder Stirnlampe für die Tunnel auf PR9",
              "Wasser und einen Snack",
            ],
          },
        ],
        cta: "Möchten Sie die Levada Caldeirão Verde gehen oder einfach durch den Wald von Queimadas spazieren? Senden Sie Ihre Daten — Pavel wählt einen Tag nach der Vorhersage und bucht die Wegtickets.",
      },
      fr: {
        title:
          "Parc forestier de Queimadas (Parque Florestal das Queimadas) : forêt de lauriers, maison au toit de chaume et départ de la levada du Caldeirão Verde",
        seoTitle: "Parc de Queimadas, Madère : levada du Caldeirão Verde, billets, accès",
        description:
          "Le parc forestier de Queimadas au-dessus de Santana : forêt de lauriers ancestrale, maison traditionnelle au toit de chaume, sentiers PR9 et PR9.1, prix des billets et du parking, et comment j’y organise mes sorties.",
        lead: "Queimadas est un parc forestier dans les hauteurs de Santana, sur la côte nord de Madère. C’est le point de départ de l’une des plus belles levadas de l’île, qui mène à la cascade du Caldeirão Verde, et à côté du parking se dresse une maison triangulaire au toit de chaume. Voici ce qu’il faut voir, quel sentier choisir et comment j’y emmène mes visiteurs.",
        sections: [
          {
            heading: "Quel genre de lieu",
            paragraphs: [
              "Le parc se trouve sur la commune de Santana, à environ 900 mètres d’altitude. Il est entouré par la forêt de lauriers Laurissilva, inscrite au patrimoine mondial de l’UNESCO depuis 1999. On y trouve de vieux lauriers, des tils et la myrtille de Madère, et l’on entend souvent dans la canopée le roitelet de Madère et le pigeon trocaz.",
              "C’est l’un des lieux forestiers les plus fréquentés de Madère : touristes et habitants y viennent pour se promener, pique-niquer et partir en randonnée.",
            ],
          },
          {
            heading: "La maison au toit de chaume",
            paragraphs: [
              "À l’entrée du parc se trouve la Casa das Queimadas, construite comme les maisons traditionnelles de Santana : triangulaire, avec un toit de chaume. C’était autrefois un abri pour les voyageurs et les forestiers ; c’est aujourd’hui la Maison des traditions madériennes, avec une collection d’objets de l’ancienne vie rurale. À côté, un étang aux canards, des tables de pique-nique et un petit café.",
            ],
          },
          {
            heading: "Les sentiers qui partent de Queimadas",
            paragraphs: [],
            list: [
              "PR9 — Levada do Caldeirão Verde. Le long du canal à travers la forêt et plusieurs tunnels jusqu’au « Chaudron vert », où une cascade tombe dans un bassin rocheux. Environ 6,5 km aller jusqu’à la cascade ; le sentier complet jusqu’au Caldeirão do Inferno fait 8,7 km. Difficulté modérée, altitude 870–1 020 m. Par endroits, le chemin est étroit, avec du vide et des pierres mouillées.",
              "PR9.1 — « Un chemin pour tous ». Un chemin plat et large de 1,9 km jusqu’au parc de Pico das Pedras, environ 45 minutes. Ni tunnels ni vide — idéal pour les enfants, les personnes âgées et tous ceux qui veulent simplement se promener en forêt.",
            ],
          },
          {
            heading: "Billets et parking",
            paragraphs: [
              "L’accès aux sentiers PR9 et PR9.1 se paie en ligne sur le portail SIMplifica : actuellement 4,50 € par personne de plus de 12 ans, gratuit jusqu’à 12 ans. À partir du 1er avril 2027, le PR9 passe à 15 €. Le parking du parc coûte 2 € de l’heure. La route d’accès est étroite et raide, à double sens avec des virages sans visibilité, et vers midi les places manquent souvent.",
            ],
          },
          {
            heading: "Comment j’organise les sorties à Queimadas",
            paragraphs: [],
            list: [
              "Une journée complète sur la levada du Caldeirão Verde — environ 7 heures, 280 € par voiture jusqu’à 4 personnes. Je vous prends à votre hôtel, nous réservons les billets du sentier à l’avance, et la veille je vérifie la météo et le statut officiel du sentier.",
              "Une promenade facile sur le PR9.1 — à combiner avec une journée dans l’est et le nord de l’île et les maisons de Santana. Une bonne option pour les familles avec enfants et ceux qui ne sont pas prêts pour une longue randonnée.",
              "Nous arrivons tôt, avant le gros des voitures. Le matin, la forêt est plus calme, et la brume entre les troncs est particulièrement belle.",
              "Je m’occupe de la conduite et du stationnement : vous n’avez pas à affronter vous-même la route de montagne.",
            ],
          },
          {
            heading: "Que prendre avec vous",
            paragraphs: [],
            list: [
              "Des chaussures qui accrochent bien — les pierres le long de la levada sont souvent mouillées",
              "Une veste de pluie et une couche chaude : à 900 mètres, il fait plus frais que sur la côte",
              "Une lampe de poche ou frontale pour les tunnels du PR9",
              "De l’eau et un en-cas",
            ],
          },
        ],
        cta: "Envie de parcourir la levada du Caldeirão Verde ou simplement de flâner dans la forêt de Queimadas ? Envoyez vos dates — Pavel choisira un jour selon la météo et réservera les billets du sentier.",
      },
    },
  },
  {
    slug: "miradouro-do-guindaste",
    updated: "2026-12-07",
    imageId: "guindaste",
    relatedTours: ["east-north", "sunrise", "whole-island", "cruise-one"],
    sources: [
      {
        label: "Visit Madeira — Miradouro do Guindaste",
        url: "https://visitmadeira.com/pt/onde-ir/madeira/costa-norte/santana/miradouro-do-guindaste/",
      },
      {
        label: "DNOTICIAS — Miradouro do Guindaste encerra dois meses (2026)",
        url: "https://www.dnoticias.pt/2026/1/19/478079-miradouro-do-guindaste-encerra-dois-meses/",
      },
      {
        label: "RTP Madeira — Miradouro do Guindaste encerrado a partir de 2 de fevereiro",
        url: "https://madeira.rtp.pt/sociedade/miradouro-do-guindaste-encerrado-a-partir-de-2-de-fevereiro-audio/",
      },
      {
        label: "Madeira Web — Guindaste Viewpoint",
        url: "https://www.madeira-web.com/en/places/santana/what-to-do/guindaste-viewpoint.html",
      },
    ],
    copy: {
      ru: {
        title:
          "Смотровая Гиндаште (Miradouro do Guindaste): стеклянные мостки над океаном на севере Мадейры",
        seoTitle: "Смотровая Гиндаште на Мадейре: стеклянные мостки, рассвет, как добраться",
        description:
          "Miradouro do Guindaste в Файяле — стеклянные мостки над Атлантикой, вид от Пенья-д’Агиа до мыса Сан-Лоуренсу и один из лучших рассветов острова. Чем она отличается от Кабу-Жирана и как я вожу туда гостей.",
        lead: "Если вам понравилась стеклянная площадка Кабу-Жиран, на северо-востоке острова есть её «младшая сестра» — смотровая Гиндаште в Файяле. Здесь стекло выходит прямо над океаном, а с площадки видно половину северного побережья. Рассказываю, что здесь смотреть, когда лучше приезжать и как я включаю это место в свои экскурсии.",
        sections: [
          {
            heading: "Где это",
            paragraphs: [
              "Смотровая стоит на склоне у устья реки Рибейра-ду-Файял, в приходе Файял муниципалитета Сантана, рядом с пляжем Файяла. Отсюда видно северное побережье от Файяла до мыса Сан-Лоуренсу, скалу Пенья-д’Агиа, а в ясный день — даже остров Порту-Санту. По-английски её часто называют Crane Viewpoint: guindaste по-португальски — «подъёмный кран».",
            ],
          },
          {
            heading: "Стеклянные мостки",
            paragraphs: [
              "Смотровую закрывали на реконструкцию в 2021 году, а в конце августа 2022-го открыли уже с двумя стеклянными мостками, которые выходят над океаном. Под ногами — прозрачный пол и прибой, который разбивается о камни внизу.",
            ],
          },
          {
            heading: "Чем отличается от Кабу-Жирана",
            paragraphs: [],
            list: [
              "Кабу-Жиран — на юге, между Фуншалом и Камара-ди-Лобуш. Там стеклянная платформа стоит над почти отвесным обрывом высотой около 580 метров: смотришь вниз на поля и океан с огромной высоты.",
              "Гиндаште — на севере. Мостки висят невысоко над водой, зато прямо над прибоем, а в обе стороны открывается длинная линия зелёного северного берега.",
              "На Кабу-Жиране обычно много туристических автобусов, на Гиндаште людей меньше — кроме рассвета.",
              "Оба места легко совместить в один день по острову, но удобнее — в разные: Кабу-Жиран с югом и западом, Гиндаште — с востоком, Сантаной и лесом Кеймадаш.",
            ],
          },
          {
            heading: "Рассвет над океаном",
            paragraphs: [
              "Гиндаште смотрит на восток, поэтому это одно из лучших мест острова для встречи рассвета: солнце встаёт прямо из Атлантики за мысом Сан-Лоуренсу. По словам мэра Сантаны, желающие приезжают уже с семи утра. Зимой солнце встаёт позже, поэтому приезжать можно и к восьми.",
            ],
          },
          {
            heading: "Важно знать перед поездкой",
            paragraphs: [
              "Весной 2026 года смотровую на два месяца закрывали на работы: строили бар и улучшали доступ для людей с ограниченной подвижностью. Сейчас площадка снова открыта и работает круглосуточно, парковка и туалет бесплатные — но к рассвету мест на парковке бывает мало. Старую площадку на краю обрыва рядом закрыли из соображений безопасности: не заходите за ограждения ради фото.",
            ],
          },
          {
            heading: "Как я вожу сюда гостей",
            paragraphs: [],
            list: [
              "Я живу в Машику, на востоке острова, — до Файяла недалеко, поэтому на рассвет могу привезти вас раньше большинства туристов.",
              "Гиндаште входит в мой день по востоку и северу: Пику-ду-Фашу над Машику, Порту-да-Круш, Гиндаште, треугольные домики Сантаны и лес Кеймадаш.",
              "Рассветный вариант: встречаем солнце над океаном и едем дальше по северному побережью.",
              "Цена — за машину, а не за человека: до 4 гостей, от 200 € за 5 часов. Забираю из отеля или с лайнера.",
            ],
          },
          {
            heading: "Что взять с собой",
            paragraphs: [],
            list: [
              "Ветровку: на северном мысе почти всегда дует",
              "Тёплую кофту, если едете на рассвет",
              "Обувь, в которой удобно на ступенях",
              "Заряженный телефон — фото на стекле над прибоем того стоят",
            ],
          },
        ],
        cta: "Хотите увидеть Гиндаште на рассвете или вместе с востоком острова? Напишите даты — Павел подберёт день по погоде и предложит маршрут.",
      },
      uk: {
        title:
          "Оглядовий майданчик Гіндаште (Miradouro do Guindaste): скляні містки над океаном на півночі Мадейри",
        seoTitle: "Оглядовий майданчик Гіндаште на Мадейрі: скляні містки, світанок, як дістатися",
        description:
          "Miradouro do Guindaste у Файялі — скляні містки над Атлантикою, вид від Пенья-д’Агіа до мису Сан-Лоуренсу й один із найкращих світанків острова. Чим він відрізняється від Кабу-Жирана і як я вожу туди гостей.",
        lead: "Якщо вам сподобався скляний майданчик Кабу-Жиран, на північному сході острова є його «молодша сестра» — оглядовий майданчик Гіндаште у Файялі. Тут скло виходить просто над океаном, а з майданчика видно половину північного узбережжя. Розповідаю, що тут дивитися, коли краще приїжджати і як я включаю це місце у свої екскурсії.",
        sections: [
          {
            heading: "Де це",
            paragraphs: [
              "Майданчик розташований на схилі біля гирла річки Рібейра-ду-Файял, у парафії Файял муніципалітету Сантана, поруч із пляжем Файяла. Звідси видно північне узбережжя від Файяла до мису Сан-Лоуренсу, скелю Пенья-д’Агіа, а в ясний день — навіть острів Порту-Санту. Англійською його часто називають Crane Viewpoint: guindaste португальською — «підйомний кран».",
            ],
          },
          {
            heading: "Скляні містки",
            paragraphs: [
              "Майданчик закривали на реконструкцію 2021 року, а наприкінці серпня 2022-го відкрили вже з двома скляними містками, що виходять над океаном. Під ногами — прозора підлога й прибій, що розбивається об каміння внизу.",
            ],
          },
          {
            heading: "Чим відрізняється від Кабу-Жирана",
            paragraphs: [],
            list: [
              "Кабу-Жиран — на півдні, між Фуншалом і Камара-ді-Лобуш. Там скляна платформа стоїть над майже прямовисним урвищем заввишки близько 580 метрів: дивишся вниз на поля й океан з величезної висоти.",
              "Гіндаште — на півночі. Містки висять невисоко над водою, зате просто над прибоєм, а в обидва боки відкривається довга лінія зеленого північного берега.",
              "На Кабу-Жирані зазвичай багато туристичних автобусів, на Гіндаште людей менше — крім світанку.",
              "Обидва місця легко поєднати в один день островом, але зручніше — в різні: Кабу-Жиран із півднем і заходом, Гіндаште — зі сходом, Сантаною й лісом Кеймадаш.",
            ],
          },
          {
            heading: "Світанок над океаном",
            paragraphs: [
              "Гіндаште дивиться на схід, тому це одне з найкращих місць острова, щоб зустріти світанок: сонце сходить просто з Атлантики за мисом Сан-Лоуренсу. За словами мера Сантани, охочі приїжджають уже з сьомої ранку. Узимку сонце сходить пізніше, тож приїжджати можна й на восьму.",
            ],
          },
          {
            heading: "Важливо знати перед поїздкою",
            paragraphs: [
              "Навесні 2026 року майданчик на два місяці закривали на роботи: будували бар і покращували доступ для людей з обмеженою мобільністю. Зараз він знову відкритий і працює цілодобово, паркування й туалет безкоштовні — але на світанок місць на паркуванні буває мало. Старий майданчик на краю урвища поруч закрили з міркувань безпеки: не заходьте за огорожі заради фото.",
            ],
          },
          {
            heading: "Як я вожу сюди гостей",
            paragraphs: [],
            list: [
              "Я живу в Машику, на сході острова, — до Файяла недалеко, тож на світанок можу привезти вас раніше за більшість туристів.",
              "Гіндаште входить у мій день сходом і північчю: Піку-ду-Фашу над Машику, Порту-да-Круш, Гіндаште, трикутні будиночки Сантани й ліс Кеймадаш.",
              "Світанковий варіант: зустрічаємо сонце над океаном і їдемо далі північним узбережжям.",
              "Ціна — за машину, а не за людину: до 4 гостей, від 200 € за 5 годин. Забираю з готелю або з лайнера.",
            ],
          },
          {
            heading: "Що взяти з собою",
            paragraphs: [],
            list: [
              "Вітровку: на північному мисі майже завжди дме",
              "Теплу кофту, якщо їдете на світанок",
              "Взуття, в якому зручно на сходах",
              "Заряджений телефон — фото на склі над прибоєм того варті",
            ],
          },
        ],
        cta: "Хочете побачити Гіндаште на світанку або разом зі сходом острова? Напишіть дати — Павло підбере день за погодою й запропонує маршрут.",
      },
      be: {
        title:
          "Аглядная пляцоўка Гіндаштэ (Miradouro do Guindaste): шкляныя масткі над акіянам на поўначы Мадэйры",
        seoTitle: "Аглядная Гіндаштэ на Мадэйры: шкляныя масткі, світанне, як дабрацца",
        description:
          "Miradouro do Guindaste у Фаяле — шкляныя масткі над Атлантыкай, від ад Пенья-д’Агія да мыса Сан-Лоўрэнсу і адно з лепшых світанняў выспы. Чым яна адрозніваецца ад Кабу-Жырана і як я вязу туды гасцей.",
        lead: "Калі вам спадабалася шкляная пляцоўка Кабу-Жыран, на паўночным усходзе выспы ёсць яе «малодшая сястра» — аглядная Гіндаштэ ў Фаяле. Тут шкло выходзіць проста над акіянам, а з пляцоўкі відаць палову паўночнага ўзбярэжжа. Расказваю, што тут глядзець, калі лепш прыязджаць і як я ўключаю гэтае месца ў свае экскурсіі.",
        sections: [
          {
            heading: "Дзе гэта",
            paragraphs: [
              "Аглядная стаіць на схіле каля вусця ракі Рыбейра-ду-Фаял, у парафіі Фаял муніцыпалітэта Сантана, побач з пляжам Фаяла. Адсюль відаць паўночнае ўзбярэжжа ад Фаяла да мыса Сан-Лоўрэнсу, скалу Пенья-д’Агія, а ў ясны дзень — нават востраў Порту-Санту. Па-англійску яе часта называюць Crane Viewpoint: guindaste па-партугальску — «пад’ёмны кран».",
            ],
          },
          {
            heading: "Шкляныя масткі",
            paragraphs: [
              "Аглядную закрывалі на рэканструкцыю ў 2021 годзе, а ў канцы жніўня 2022-га адкрылі ўжо з двума шклянымі масткамі, якія выходзяць над акіянам. Пад нагамі — празрыстая падлога і прыбой, які б’ецца аб камяні ўнізе.",
            ],
          },
          {
            heading: "Чым адрозніваецца ад Кабу-Жырана",
            paragraphs: [],
            list: [
              "Кабу-Жыран — на поўдні, паміж Фуншалам і Камара-дзі-Лобуш. Там шкляная платформа стаіць над амаль прамавіснай скалой вышынёй каля 580 метраў: глядзіш уніз на палі і акіян з велізарнай вышыні.",
              "Гіндаштэ — на поўначы. Масткі вісяць невысока над вадой, затое проста над прыбоем, а ў абодва бакі адкрываецца доўгая лінія зялёнага паўночнага берага.",
              "На Кабу-Жыране звычайна шмат турыстычных аўтобусаў, на Гіндаштэ людзей менш — акрамя світання.",
              "Абодва месцы лёгка аб’яднаць у адзін дзень па востраве, але зручней — у розныя: Кабу-Жыран з поўднем і захадам, Гіндаштэ — з усходам, Сантанай і лесам Кеймадаш.",
            ],
          },
          {
            heading: "Світанне над акіянам",
            paragraphs: [
              "Гіндаштэ глядзіць на ўсход, таму гэта адно з лепшых месцаў выспы, каб сустрэць світанне: сонца ўзыходзіць проста з Атлантыкі за мысам Сан-Лоўрэнсу. Па словах мэра Сантаны, ахвотныя прыязджаюць ужо з сямі раніцы. Зімой сонца ўзыходзіць пазней, таму прыязджаць можна і на восьмую.",
            ],
          },
          {
            heading: "Важна ведаць перад паездкай",
            paragraphs: [
              "Увесну 2026 года аглядную на два месяцы закрывалі на работы: будавалі бар і паляпшалі доступ для людзей з абмежаванай рухомасцю. Цяпер пляцоўка зноў адкрыта і працуе кругласутачна, паркоўка і туалет бясплатныя — але на світанне месцаў на паркоўцы бывае мала. Старую пляцоўку на краі абрыву побач закрылі з меркаванняў бяспекі: не заходзьце за агароджы дзеля фота.",
            ],
          },
          {
            heading: "Як я вязу сюды гасцей",
            paragraphs: [],
            list: [
              "Я жыву ў Машыку, на ўсходзе выспы, — да Фаяла недалёка, таму на світанне магу прывезці вас раней за большасць турыстаў.",
              "Гіндаштэ ўваходзіць у мой дзень па ўсходзе і поўначы: Піку-ду-Фашу над Машыку, Порту-да-Круш, Гіндаштэ, трохвугольныя домікі Сантаны і лес Кеймадаш.",
              "Світальны варыянт: сустракаем сонца над акіянам і едзем далей па паўночным узбярэжжы.",
              "Цана — за машыну, а не за чалавека: да 4 гасцей, ад 200 € за 5 гадзін. Забіраю з гатэля або з лайнера.",
            ],
          },
          {
            heading: "Што ўзяць з сабой",
            paragraphs: [],
            list: [
              "Ветроўку: на паўночным мысе амаль заўсёды дзьме",
              "Цёплую кофту, калі едзеце на світанне",
              "Абутак, у якім зручна на прыступках",
              "Зараджаны тэлефон — фота на шкле над прыбоем таго вартыя",
            ],
          },
        ],
        cta: "Хочаце ўбачыць Гіндаштэ на світанні або разам з усходам выспы? Напішыце даты — Павел падбярэ дзень па надвор’і і прапануе маршрут.",
      },
      en: {
        title: "Miradouro do Guindaste: glass walkways over the ocean on Madeira’s north coast",
        seoTitle: "Miradouro do Guindaste, Madeira: glass walkways, sunrise, how to get there",
        description:
          "Miradouro do Guindaste in Faial: glass walkways over the Atlantic, a view from Penha d’Águia to the São Lourenço peninsula and one of the island’s best sunrises. How it differs from Cabo Girão and how I bring guests here.",
        lead: "If you liked the Cabo Girão skywalk, the north-east of the island has its ‘little sister’: the Guindaste viewpoint in Faial. Here the glass reaches out right over the ocean, and the platform takes in half of the north coast. Here is what to see, when to come and how I include this spot in my tours.",
        sections: [
          {
            heading: "Where it is",
            paragraphs: [
              "The viewpoint sits on a slope at the mouth of the Ribeira do Faial, in the parish of Faial in the municipality of Santana, next to Faial beach. From here you see the north coast from Faial to the São Lourenço peninsula, the Penha d’Águia rock and, on a clear day, even the island of Porto Santo. In English it is often called Crane Viewpoint — guindaste is Portuguese for ‘crane’.",
            ],
          },
          {
            heading: "The glass walkways",
            paragraphs: [
              "The viewpoint closed for renovation in 2021 and reopened at the end of August 2022 with two glass walkways that reach out over the ocean. Under your feet: a clear floor and the surf breaking on the rocks below.",
            ],
          },
          {
            heading: "How it differs from Cabo Girão",
            paragraphs: [],
            list: [
              "Cabo Girão is in the south, between Funchal and Câmara de Lobos. Its glass platform stands above an almost sheer cliff of about 580 metres: you look down on fields and ocean from a great height.",
              "Guindaste is in the north. The walkways hang low above the water but right over the surf, with a long line of green northern coast opening up on both sides.",
              "Cabo Girão usually has plenty of tour coaches; Guindaste is quieter — except at sunrise.",
              "Both fit into one day around the island, but they work better on separate days: Cabo Girão with the south and west, Guindaste with the east, Santana and the Queimadas forest.",
            ],
          },
          {
            heading: "Sunrise over the ocean",
            paragraphs: [
              "Guindaste faces east, which makes it one of the best places on the island for sunrise: the sun comes up straight out of the Atlantic behind the São Lourenço peninsula. According to the mayor of Santana, people start arriving from 7 a.m. In winter the sun rises later, so you can come closer to 8.",
            ],
          },
          {
            heading: "Good to know before you go",
            paragraphs: [
              "In spring 2026 the viewpoint closed for two months of works — a support bar and better access for people with reduced mobility. It is open again now, 24 hours a day, with free parking and toilets — though at sunrise the car park can fill up. The old cliff-edge spot next to it has been closed for safety reasons: don’t climb past the fences for a photo.",
            ],
          },
          {
            heading: "How I bring guests here",
            paragraphs: [],
            list: [
              "I live in Machico, in the east of the island, not far from Faial — so for sunrise I can get you there before most visitors.",
              "Guindaste is part of my east-and-north day: Pico do Facho above Machico, Porto da Cruz, Guindaste, the triangular houses of Santana and the Queimadas forest.",
              "The sunrise option: we watch the sun come up over the ocean, then carry on along the north coast.",
              "The price is per car, not per person: up to 4 guests, from €200 for 5 hours. Pick-up from your hotel or cruise ship.",
            ],
          },
          {
            heading: "What to bring",
            paragraphs: [],
            list: [
              "A windbreaker: the northern headland is almost always windy",
              "A warm layer if you come for sunrise",
              "Shoes that are comfortable on steps",
              "A charged phone — photos on the glass above the surf are worth it",
            ],
          },
        ],
        cta: "Want to see Guindaste at sunrise or as part of a day in the east? Send your dates — Pavel will pick a day by the forecast and suggest a route.",
      },
      de: {
        title: "Miradouro do Guindaste: gläserne Stege über dem Ozean an Madeiras Nordküste",
        seoTitle: "Miradouro do Guindaste, Madeira: Glasstege, Sonnenaufgang, Anfahrt",
        description:
          "Der Miradouro do Guindaste in Faial: gläserne Stege über dem Atlantik, Blick von der Penha d’Águia bis zur Halbinsel São Lourenço und einer der schönsten Sonnenaufgänge der Insel. Der Unterschied zu Cabo Girão und wie ich Gäste hierher bringe.",
        lead: "Wenn Ihnen der Skywalk am Cabo Girão gefallen hat, gibt es im Nordosten der Insel seine „kleine Schwester“: den Aussichtspunkt Guindaste in Faial. Hier ragt das Glas direkt über den Ozean, und die Plattform überblickt die halbe Nordküste. Was Sie sehen, wann Sie kommen sollten und wie ich diesen Ort in meine Touren einbaue.",
        sections: [
          {
            heading: "Wo er liegt",
            paragraphs: [
              "Der Aussichtspunkt liegt an einem Hang an der Mündung der Ribeira do Faial, in der Gemeinde Faial im Kreis Santana, neben dem Strand von Faial. Von hier sehen Sie die Nordküste von Faial bis zur Halbinsel São Lourenço, den Felsen Penha d’Águia und an klaren Tagen sogar die Insel Porto Santo. Auf Englisch heißt er oft Crane Viewpoint — guindaste ist das portugiesische Wort für „Kran“.",
            ],
          },
          {
            heading: "Die gläsernen Stege",
            paragraphs: [
              "Der Aussichtspunkt wurde 2021 zur Renovierung geschlossen und Ende August 2022 mit zwei gläsernen Stegen wiedereröffnet, die über den Ozean hinausragen. Unter Ihren Füßen: ein durchsichtiger Boden und die Brandung, die unten an die Felsen schlägt.",
            ],
          },
          {
            heading: "Der Unterschied zu Cabo Girão",
            paragraphs: [],
            list: [
              "Cabo Girão liegt im Süden, zwischen Funchal und Câmara de Lobos. Seine Glasplattform steht über einer fast senkrechten Klippe von etwa 580 Metern: Sie blicken aus großer Höhe auf Felder und Ozean.",
              "Guindaste liegt im Norden. Die Stege hängen niedrig über dem Wasser, aber direkt über der Brandung, und zu beiden Seiten öffnet sich eine lange Linie grüner Nordküste.",
              "Am Cabo Girão halten meist viele Reisebusse; Guindaste ist ruhiger — außer bei Sonnenaufgang.",
              "Beide passen in einen Tag rund um die Insel, an getrennten Tagen funktionieren sie aber besser: Cabo Girão mit dem Süden und Westen, Guindaste mit dem Osten, Santana und dem Wald von Queimadas.",
            ],
          },
          {
            heading: "Sonnenaufgang über dem Ozean",
            paragraphs: [
              "Guindaste blickt nach Osten und ist damit einer der besten Orte der Insel für den Sonnenaufgang: Die Sonne steigt direkt aus dem Atlantik hinter der Halbinsel São Lourenço. Laut dem Bürgermeister von Santana kommen die ersten Besucher ab 7 Uhr. Im Winter geht die Sonne später auf, Sie können also eher gegen 8 Uhr kommen.",
            ],
          },
          {
            heading: "Gut zu wissen vor dem Besuch",
            paragraphs: [
              "Im Frühjahr 2026 war der Aussichtspunkt zwei Monate wegen Bauarbeiten geschlossen — für einen Haltebügel und einen besseren Zugang für Menschen mit eingeschränkter Mobilität. Jetzt ist er wieder geöffnet, rund um die Uhr, mit kostenlosem Parkplatz und Toiletten — bei Sonnenaufgang kann der Parkplatz allerdings voll sein. Die alte Stelle am Klippenrand daneben ist aus Sicherheitsgründen gesperrt: Klettern Sie für ein Foto nicht über die Absperrungen.",
            ],
          },
          {
            heading: "Wie ich Gäste hierher bringe",
            paragraphs: [],
            list: [
              "Ich wohne in Machico im Osten der Insel, nicht weit von Faial — zum Sonnenaufgang bin ich mit Ihnen also vor den meisten Besuchern dort.",
              "Guindaste gehört zu meinem Tag im Osten und Norden: Pico do Facho über Machico, Porto da Cruz, Guindaste, die dreieckigen Häuser von Santana und der Wald von Queimadas.",
              "Die Variante mit Sonnenaufgang: Wir sehen die Sonne über dem Ozean aufgehen und fahren dann die Nordküste entlang weiter.",
              "Der Preis gilt pro Auto, nicht pro Person: bis zu 4 Gäste, ab 200 € für 5 Stunden. Abholung am Hotel oder Kreuzfahrtschiff.",
            ],
          },
          {
            heading: "Was Sie mitnehmen sollten",
            paragraphs: [],
            list: [
              "Eine Windjacke: An der Nordspitze weht fast immer Wind",
              "Eine warme Schicht, wenn Sie zum Sonnenaufgang kommen",
              "Schuhe, in denen Sie bequem Treppen gehen",
              "Ein geladenes Handy — Fotos auf dem Glas über der Brandung lohnen sich",
            ],
          },
        ],
        cta: "Möchten Sie Guindaste bei Sonnenaufgang oder bei einem Tag im Osten sehen? Senden Sie Ihre Daten — Pavel wählt einen Tag nach der Vorhersage und schlägt eine Route vor.",
      },
      fr: {
        title:
          "Miradouro do Guindaste : passerelles vitrées au-dessus de l’océan sur la côte nord de Madère",
        seoTitle: "Miradouro do Guindaste, Madère : passerelles vitrées, lever du soleil, accès",
        description:
          "Le Miradouro do Guindaste à Faial : passerelles vitrées au-dessus de l’Atlantique, vue de la Penha d’Águia à la péninsule de São Lourenço et l’un des plus beaux levers de soleil de l’île. Ce qui le distingue de Cabo Girão et comment j’y emmène mes visiteurs.",
        lead: "Si vous avez aimé le skywalk de Cabo Girão, le nord-est de l’île a sa « petite sœur » : le belvédère de Guindaste à Faial. Ici, le verre s’avance au-dessus de l’océan, et la plateforme embrasse la moitié de la côte nord. Voici ce qu’il faut voir, quand venir et comment j’intègre ce lieu à mes sorties.",
        sections: [
          {
            heading: "Où il se trouve",
            paragraphs: [
              "Le belvédère est accroché à une pente à l’embouchure de la Ribeira do Faial, dans la paroisse de Faial sur la commune de Santana, à côté de la plage de Faial. On y voit la côte nord de Faial jusqu’à la péninsule de São Lourenço, le rocher de Penha d’Águia et, par temps clair, même l’île de Porto Santo. En anglais, on l’appelle souvent Crane Viewpoint — guindaste signifie « grue » en portugais.",
            ],
          },
          {
            heading: "Les passerelles vitrées",
            paragraphs: [
              "Le belvédère a fermé pour travaux en 2021 et a rouvert fin août 2022 avec deux passerelles vitrées qui s’avancent au-dessus de l’océan. Sous vos pieds : un sol transparent et les vagues qui se brisent sur les rochers en contrebas.",
            ],
          },
          {
            heading: "Ce qui le distingue de Cabo Girão",
            paragraphs: [],
            list: [
              "Cabo Girão est au sud, entre Funchal et Câmara de Lobos. Sa plateforme vitrée domine une falaise presque verticale d’environ 580 mètres : on regarde de très haut les champs et l’océan.",
              "Guindaste est au nord. Les passerelles sont basses au-dessus de l’eau, mais juste au-dessus du ressac, avec de chaque côté une longue ligne de côte nord verdoyante.",
              "Cabo Girão accueille généralement beaucoup d’autocars ; Guindaste est plus calme — sauf au lever du soleil.",
              "Les deux tiennent dans une journée autour de l’île, mais ils se marient mieux avec des journées différentes : Cabo Girão avec le sud et l’ouest, Guindaste avec l’est, Santana et la forêt de Queimadas.",
            ],
          },
          {
            heading: "Le lever du soleil sur l’océan",
            paragraphs: [
              "Guindaste est orienté à l’est, ce qui en fait l’un des meilleurs endroits de l’île pour le lever du soleil : l’astre surgit de l’Atlantique derrière la péninsule de São Lourenço. Selon le maire de Santana, les premiers visiteurs arrivent dès 7 h. En hiver, le soleil se lève plus tard, vous pouvez donc venir plutôt vers 8 h.",
            ],
          },
          {
            heading: "Bon à savoir avant d’y aller",
            paragraphs: [
              "Au printemps 2026, le belvédère a fermé deux mois pour travaux — une barre d’appui et un meilleur accès pour les personnes à mobilité réduite. Il est de nouveau ouvert, 24 h/24, avec parking gratuit et toilettes — mais au lever du soleil, le parking peut être complet. L’ancien point de vue au bord de la falaise, juste à côté, est fermé pour des raisons de sécurité : ne franchissez pas les barrières pour une photo.",
            ],
          },
          {
            heading: "Comment j’y emmène mes visiteurs",
            paragraphs: [],
            list: [
              "J’habite à Machico, à l’est de l’île, non loin de Faial — pour le lever du soleil, je peux donc vous y conduire avant la plupart des visiteurs.",
              "Guindaste fait partie de ma journée est et nord : le Pico do Facho au-dessus de Machico, Porto da Cruz, Guindaste, les maisons triangulaires de Santana et la forêt de Queimadas.",
              "L’option lever du soleil : nous regardons le soleil se lever sur l’océan, puis nous continuons le long de la côte nord.",
              "Le prix s’entend par voiture, et non par personne : jusqu’à 4 personnes, à partir de 200 € pour 5 heures. Prise en charge à votre hôtel ou à votre navire de croisière.",
            ],
          },
          {
            heading: "Que prendre avec vous",
            paragraphs: [],
            list: [
              "Un coupe-vent : sur le promontoire nord, il y a presque toujours du vent",
              "Une couche chaude si vous venez pour le lever du soleil",
              "Des chaussures confortables pour les marches",
              "Un téléphone chargé — les photos sur le verre au-dessus du ressac en valent la peine",
            ],
          },
        ],
        cta: "Envie de voir Guindaste au lever du soleil ou lors d’une journée dans l’est ? Envoyez vos dates — Pavel choisira un jour selon la météo et vous proposera un itinéraire.",
      },
    },
  },
  {
    slug: "santana-houses-theme-park",
    updated: "2026-12-07",
    imageId: "santana",
    relatedTours: ["east-north", "caldeirao-verde", "sunrise", "whole-island"],
    sources: [
      {
        label: "Visit Madeira — Casas de Santana",
        url: "https://visitmadeira.com/en/what-to-do/culture-passionates/heritage/monuments-and-architecture/casas-de-santana/",
      },
      {
        label: "Visit Madeira — Miradouro do Núcleo de Casas Típicas",
        url: "https://visitmadeira.com/pt/onde-ir/madeira/costa-norte/santana/miradouro-do-nucleo-de-casas-tipicas",
      },
      {
        label: "Parque Temático da Madeira — horários e visita",
        url: "https://www.parquetematicodamadeira.pt/en/visitar.php",
      },
      {
        label: "Petit Futé — Parque Temático da Madeira",
        url: "https://www.petitfute.co.uk/v39798-santana/c1173-visites-points-d-interet/c974-site-naturel/63752-parque-tematico-da-madeira.html",
      },
    ],
    copy: {
      ru: {
        title: "Сантана: треугольные домики с соломенной крышей и Тематический парк Мадейры",
        seoTitle: "Сантана на Мадейре: домики с соломенной крышей и Тематический парк",
        description:
          "Почему домики Сантаны треугольные, где посмотреть их бесплатно, что ждёт в Тематическом парке Мадейры, часы работы и как совместить Сантану с лесом Кеймадаш и смотровой Гиндаште.",
        lead: "Сантана — городок на северном побережье Мадейры, а весь его муниципалитет ЮНЕСКО объявило биосферным заповедником. Главный символ — треугольные домики с соломенной крышей, которые давно стали визитной карточкой всего острова. Рядом с городом есть Тематический парк Мадейры, куда удобно приехать с детьми. Рассказываю, что посмотреть и как я вожу сюда гостей.",
        sections: [
          {
            heading: "Почему домики треугольные",
            paragraphs: [
              "Такие дома строили со времён первых поселенцев. Каркас — из дерева: его здесь было много, и он хорошо держит тепло. Крышу крыли соломой от пшеницы и ржи, которые выращивали на соседних полях, а крутой скат быстро сбрасывал дождь. Внутри всё просто: внизу кухня и спальня, под крышей — чердак для урожая. Снаружи домики красили в яркие цвета — синий, красный и белый.",
              "Такая архитектура — отражение изоляции Сантаны: долгое время сюда было трудно добраться и по суше, и по морю, и строили из того, что было под рукой.",
            ],
          },
          {
            heading: "Где посмотреть домики",
            paragraphs: [
              "Самое удобное место — Núcleo de Casas Típicas в центре, рядом с мэрией. Здесь собрано несколько домиков, внутри продают местные продукты и сувениры, а со смотровой открывается вид на зелёные поля Сантаны. Вход свободный. Отдельные домики встречаются и в округе, а домик-приют с соломенной крышей стоит в лесном парке Кеймадаш.",
            ],
          },
          {
            heading: "Тематический парк Мадейры",
            paragraphs: [
              "Parque Temático da Madeira занимает около 7 гектаров на окраине Сантаны и рассказывает об истории и традициях острова. Здесь есть деревня из домиков Сантаны, мастерские вышивки, плетения, шерсти и льна, мини-ферма с животными, сады, копия старого поезда Монте, озеро с лодками, мультимедийные павильоны, лабиринт и детская площадка.",
              "Парк работает со вторника по воскресенье с 10:00 до 18:00, в понедельник закрыт. Парковка бесплатная. На визит обычно уходит 2–4 часа. Есть входной билет и полный билет с аттракционами; часть развлечений оплачивается отдельно — актуальные цены лучше смотреть на сайте парка перед поездкой. Больше всего парк понравится семьям с детьми, и это хороший вариант на случай дождя.",
            ],
          },
          {
            heading: "Что ещё рядом",
            paragraphs: [],
            list: [
              "Лесной парк Кеймадаш — реликтовый лавровый лес и начало левады Калдейран-Верде, в горах над Сантаной, недалеко от центра.",
              "Смотровая Гиндаште в Файяле — стеклянные мостки над океаном и один из лучших рассветов на острове.",
              "Пику-ду-Арейру — третья по высоте вершина Мадейры; дорога туда идёт через горы над Сантаной.",
            ],
          },
          {
            heading: "Как я вожу гостей в Сантану",
            paragraphs: [],
            list: [
              "Сантана входит в мой день по востоку и северу: Пику-ду-Фашу над Машику, Порту-да-Круш, Гиндаште, домики Сантаны и лес Кеймадаш.",
              "Если вы с детьми, вместо долгой прогулки по лесу можно провести пару часов в Тематическом парке — я подстрою маршрут.",
              "На домики обычно хватает 20–30 минут: фото, сувениры, вид на поля. Остальное время — на природу.",
              "Цена — за машину, а не за человека: до 4 гостей, от 200 € за 5 часов. Забираю из отеля или с лайнера.",
            ],
          },
          {
            heading: "Полезно знать",
            paragraphs: [],
            list: [
              "В понедельник Тематический парк закрыт — планируйте его на другой день",
              "На севере погода меняется быстро: возьмите дождевик и тёплую кофту",
              "К домикам в центре лучше приезжать утром, пока не подъехали туристические автобусы",
            ],
          },
        ],
        cta: "Хотите увидеть домики Сантаны, лес Кеймадаш или съездить в Тематический парк с детьми? Напишите даты — Павел составит маршрут под вашу компанию.",
      },
      uk: {
        title: "Сантана: трикутні будиночки з солом’яним дахом і Тематичний парк Мадейри",
        seoTitle: "Сантана на Мадейрі: будиночки з солом’яним дахом і Тематичний парк",
        description:
          "Чому будиночки Сантани трикутні, де подивитися їх безкоштовно, що чекає в Тематичному парку Мадейри, години роботи і як поєднати Сантану з лісом Кеймадаш і оглядовим майданчиком Гіндаште.",
        lead: "Сантана — містечко на північному узбережжі Мадейри, а весь його муніципалітет ЮНЕСКО оголосило біосферним заповідником. Головний символ — трикутні будиночки з солом’яним дахом, які давно стали візитівкою всього острова. Поруч із містом є Тематичний парк Мадейри, куди зручно приїхати з дітьми. Розповідаю, що подивитися і як я вожу сюди гостей.",
        sections: [
          {
            heading: "Чому будиночки трикутні",
            paragraphs: [
              "Такі будинки зводили ще з часів перших поселенців. Каркас — дерев’яний: дерева тут було багато, і воно добре тримає тепло. Дах крили соломою з пшениці й жита, які вирощували на сусідніх полях, а крутий схил швидко скидав дощ. Усередині все просто: внизу кухня й спальня, під дахом — горище для врожаю. Зовні будиночки фарбували в яскраві кольори — синій, червоний і білий.",
              "Така архітектура — відображення ізоляції Сантани: довгий час сюди було важко дістатися і суходолом, і морем, тож будували з того, що було під рукою.",
            ],
          },
          {
            heading: "Де подивитися будиночки",
            paragraphs: [
              "Найзручніше місце — Núcleo de Casas Típicas у центрі, поруч із мерією. Тут зібрано кілька будиночків, усередині продають місцеві продукти й сувеніри, а з оглядового майданчика відкривається вид на зелені поля Сантани. Вхід вільний. Окремі будиночки трапляються й в околицях, а будиночок-притулок із солом’яним дахом стоїть у лісовому парку Кеймадаш.",
            ],
          },
          {
            heading: "Тематичний парк Мадейри",
            paragraphs: [
              "Parque Temático da Madeira займає близько 7 гектарів на околиці Сантани й розповідає про історію та традиції острова. Тут є селище з будиночків Сантани, майстерні вишивки, плетіння, вовни й льону, міні-ферма з тваринами, сади, копія старого потяга Монте, озеро з човнами, мультимедійні павільйони, лабіринт і дитячий майданчик.",
              "Парк працює з вівторка по неділю з 10:00 до 18:00, у понеділок зачинений. Паркування безкоштовне. На відвідування зазвичай іде 2–4 години. Є вхідний квиток і повний квиток з атракціонами; частина розваг оплачується окремо — актуальні ціни краще дивитися на сайті парку перед поїздкою. Найбільше парк сподобається сім’ям із дітьми, і це добрий варіант на випадок дощу.",
            ],
          },
          {
            heading: "Що ще поруч",
            paragraphs: [],
            list: [
              "Лісовий парк Кеймадаш — реліктовий лавровий ліс і початок левади Калдейран-Верде, у горах над Сантаною, недалеко від центру.",
              "Оглядовий майданчик Гіндаште у Файялі — скляні містки над океаном і один із найкращих світанків на острові.",
              "Піку-ду-Арейру — третя за висотою вершина Мадейри; дорога туди йде через гори над Сантаною.",
            ],
          },
          {
            heading: "Як я вожу гостей до Сантани",
            paragraphs: [],
            list: [
              "Сантана входить у мій день сходом і північчю: Піку-ду-Фашу над Машику, Порту-да-Круш, Гіндаште, будиночки Сантани й ліс Кеймадаш.",
              "Якщо ви з дітьми, замість довгої прогулянки лісом можна провести кілька годин у Тематичному парку — я підлаштую маршрут.",
              "На будиночки зазвичай вистачає 20–30 хвилин: фото, сувеніри, вид на поля. Решта часу — на природу.",
              "Ціна — за машину, а не за людину: до 4 гостей, від 200 € за 5 годин. Забираю з готелю або з лайнера.",
            ],
          },
          {
            heading: "Корисно знати",
            paragraphs: [],
            list: [
              "У понеділок Тематичний парк зачинений — плануйте його на інший день",
              "На півночі погода змінюється швидко: візьміть дощовик і теплу кофту",
              "До будиночків у центрі краще приїжджати зранку, поки не під’їхали туристичні автобуси",
            ],
          },
        ],
        cta: "Хочете побачити будиночки Сантани, ліс Кеймадаш або з’їздити до Тематичного парку з дітьми? Напишіть дати — Павло складе маршрут під вашу компанію.",
      },
      be: {
        title: "Сантана: трохвугольныя домікі з саламяным дахам і Тэматычны парк Мадэйры",
        seoTitle: "Сантана на Мадэйры: домікі з саламяным дахам і Тэматычны парк",
        description:
          "Чаму домікі Сантаны трохвугольныя, дзе паглядзець іх бясплатна, што чакае ў Тэматычным парку Мадэйры, гадзіны працы і як аб’яднаць Сантану з лесам Кеймадаш і аглядной Гіндаштэ.",
        lead: "Сантана — гарадок на паўночным узбярэжжы Мадэйры, а ўвесь яго муніцыпалітэт ЮНЕСКА абвясціла біясферным запаведнікам. Галоўны сімвал — трохвугольныя домікі з саламяным дахам, якія даўно сталі візітнай карткай усёй выспы. Побач з горадам ёсць Тэматычны парк Мадэйры, куды зручна прыехаць з дзецьмі. Расказваю, што паглядзець і як я вязу сюды гасцей.",
        sections: [
          {
            heading: "Чаму домікі трохвугольныя",
            paragraphs: [
              "Такія дамы будавалі яшчэ з часоў першых пасяленцаў. Каркас — драўляны: дрэва тут было шмат, і яно добра трымае цяпло. Дах крылі саломай з пшаніцы і жыта, якія вырошчвалі на суседніх палях, а круты схіл хутка скідваў дождж. Унутры ўсё проста: унізе кухня і спальня, пад дахам — гарышча для ўраджаю. Звонку домікі фарбавалі ў яркія колеры — сіні, чырвоны і белы.",
              "Такая архітэктура — адлюстраванне ізаляцыі Сантаны: доўгі час сюды было цяжка дабрацца і па сушы, і па моры, таму будавалі з таго, што было пад рукой.",
            ],
          },
          {
            heading: "Дзе паглядзець домікі",
            paragraphs: [
              "Самае зручнае месца — Núcleo de Casas Típicas у цэнтры, побач з мэрыяй. Тут сабрана некалькі домікаў, унутры прадаюць мясцовыя прадукты і сувеніры, а з аглядной адкрываецца від на зялёныя палі Сантаны. Уваход вольны. Асобныя домікі трапляюцца і ў ваколіцах, а домік-прытулак з саламяным дахам стаіць у лясным парку Кеймадаш.",
            ],
          },
          {
            heading: "Тэматычны парк Мадэйры",
            paragraphs: [
              "Parque Temático da Madeira займае каля 7 гектараў на ўскраіне Сантаны і расказвае пра гісторыю і традыцыі выспы. Тут ёсць вёска з домікаў Сантаны, майстэрні вышыўкі, пляцення, воўны і лёну, міні-ферма з жывёламі, сады, копія старога цягніка Монтэ, возера з лодкамі, мультымедыйныя павільёны, лабірынт і дзіцячая пляцоўка.",
              "Парк працуе з аўторка па нядзелю з 10:00 да 18:00, у панядзелак зачынены. Паркоўка бясплатная. На візіт звычайна сыходзіць 2–4 гадзіны. Ёсць уваходны білет і поўны білет з атракцыёнамі; частка забаў аплачваецца асобна — актуальныя кошты лепш глядзець на сайце парку перад паездкай. Найбольш парк спадабаецца сем’ям з дзецьмі, і гэта добры варыянт на выпадак дажджу.",
            ],
          },
          {
            heading: "Што яшчэ побач",
            paragraphs: [],
            list: [
              "Лясны парк Кеймадаш — рэліктавы лаўровы лес і пачатак левады Калдэйран-Вердэ, у гарах над Сантанай, недалёка ад цэнтра.",
              "Аглядная Гіндаштэ ў Фаяле — шкляныя масткі над акіянам і адно з лепшых світанняў на востраве.",
              "Піку-ду-Арэйру — трэцяя па вышыні вяршыня Мадэйры; дарога туды ідзе праз горы над Сантанай.",
            ],
          },
          {
            heading: "Як я вязу гасцей у Сантану",
            paragraphs: [],
            list: [
              "Сантана ўваходзіць у мой дзень па ўсходзе і поўначы: Піку-ду-Фашу над Машыку, Порту-да-Круш, Гіндаштэ, домікі Сантаны і лес Кеймадаш.",
              "Калі вы з дзецьмі, замест доўгай прагулкі па лесе можна правесці пару гадзін у Тэматычным парку — я падладжу маршрут.",
              "На домікі звычайна хапае 20–30 хвілін: фота, сувеніры, від на палі. Астатні час — на прыроду.",
              "Цана — за машыну, а не за чалавека: да 4 гасцей, ад 200 € за 5 гадзін. Забіраю з гатэля або з лайнера.",
            ],
          },
          {
            heading: "Карысна ведаць",
            paragraphs: [],
            list: [
              "У панядзелак Тэматычны парк зачынены — плануйце яго на іншы дзень",
              "На поўначы надвор’е мяняецца хутка: вазьміце дажджавік і цёплую кофту",
              "Да домікаў у цэнтры лепш прыязджаць раніцай, пакуль не пад’ехалі турыстычныя аўтобусы",
            ],
          },
        ],
        cta: "Хочаце ўбачыць домікі Сантаны, лес Кеймадаш або з’ездзіць у Тэматычны парк з дзецьмі? Напішыце даты — Павел складзе маршрут пад вашу кампанію.",
      },
      en: {
        title: "Santana: triangular thatched houses and the Madeira Theme Park",
        seoTitle: "Santana, Madeira: thatched houses and the Madeira Theme Park",
        description:
          "Why Santana’s houses are triangular, where to see them for free, what to expect at the Madeira Theme Park, opening hours, and how to combine Santana with the Queimadas forest and the Guindaste viewpoint.",
        lead: "Santana is a small town on Madeira’s north coast, and its whole municipality is a UNESCO Biosphere Reserve. Its symbol is the triangular thatched house, long since a calling card for the entire island. Just outside town is the Madeira Theme Park, an easy outing with children. Here is what to see and how I bring guests here.",
        sections: [
          {
            heading: "Why the houses are triangular",
            paragraphs: [
              "Houses like these were built from the days of the first settlers. The frame is wooden — wood was plentiful here and keeps the warmth in. The roof was thatched with straw from the wheat and rye grown in nearby fields, and the steep pitch shed the rain quickly. Inside it was simple: a kitchen and bedroom downstairs, an attic under the roof for the harvest. Outside, the houses were painted in bright colours — blue, red and white.",
              "This architecture reflects Santana’s isolation: for a long time it was hard to reach by land or by sea, so people built with what they had at hand.",
            ],
          },
          {
            heading: "Where to see the houses",
            paragraphs: [
              "The easiest place is the Núcleo de Casas Típicas in the centre, next to the town hall. Several houses stand together here, local produce and souvenirs are sold inside, and the viewpoint looks out over Santana’s green fields. Entry is free. You will also spot single houses around the area, and a thatched shelter house stands in the Queimadas forest park.",
            ],
          },
          {
            heading: "The Madeira Theme Park",
            paragraphs: [
              "Parque Temático da Madeira covers about 7 hectares on the edge of Santana and tells the story of the island’s history and traditions. There is a village of Santana houses, embroidery, basketry, wool and linen workshops, a small farm with animals, gardens, a replica of the old Monte train, a lake with boats, multimedia pavilions, a maze and a playground.",
              "The park is open Tuesday to Sunday, 10:00–18:00, and closed on Mondays. Parking is free. A visit usually takes 2–4 hours. There is a basic entry ticket and a full ticket with attractions; some activities are paid separately, so check current prices on the park’s website before you go. It suits families with children best and makes a good rainy-day option.",
            ],
          },
          {
            heading: "What else is nearby",
            paragraphs: [],
            list: [
              "Queimadas Forest Park — ancient laurel forest and the start of the Caldeirão Verde levada, in the hills above Santana, a short drive from the centre.",
              "The Guindaste viewpoint in Faial — glass walkways over the ocean and one of the island’s best sunrises.",
              "Pico do Arieiro — Madeira’s third-highest peak; the road up runs through the mountains above Santana.",
            ],
          },
          {
            heading: "How I bring guests to Santana",
            paragraphs: [],
            list: [
              "Santana is part of my east-and-north day: Pico do Facho above Machico, Porto da Cruz, Guindaste, the Santana houses and the Queimadas forest.",
              "If you are travelling with children, we can swap the long forest walk for a couple of hours in the Theme Park — I’ll adjust the route.",
              "The houses usually take 20–30 minutes: photos, souvenirs, the view over the fields. The rest of the day goes to nature.",
              "The price is per car, not per person: up to 4 guests, from €200 for 5 hours. Pick-up from your hotel or cruise ship.",
            ],
          },
          {
            heading: "Good to know",
            paragraphs: [],
            list: [
              "The Theme Park is closed on Mondays — plan it for another day",
              "Weather in the north changes fast: bring a rain jacket and a warm layer",
              "Come to the houses in the centre in the morning, before the tour coaches arrive",
            ],
          },
        ],
        cta: "Want to see the Santana houses, the Queimadas forest or take the children to the Theme Park? Send your dates — Pavel will plan a route for your group.",
      },
      de: {
        title: "Santana: dreieckige Strohdachhäuser und der Madeira-Themenpark",
        seoTitle: "Santana, Madeira: Strohdachhäuser und der Madeira-Themenpark",
        description:
          "Warum die Häuser von Santana dreieckig sind, wo man sie kostenlos sieht, was einen im Madeira-Themenpark erwartet, Öffnungszeiten und wie man Santana mit dem Wald von Queimadas und dem Aussichtspunkt Guindaste verbindet.",
        lead: "Santana ist eine kleine Stadt an der Nordküste Madeiras, und der ganze Kreis ist ein UNESCO-Biosphärenreservat. Ihr Symbol ist das dreieckige Strohdachhaus, längst das Aushängeschild der ganzen Insel. Gleich außerhalb der Stadt liegt der Madeira-Themenpark, ein entspannter Ausflug mit Kindern. Was Sie sehen können und wie ich Gäste hierher bringe.",
        sections: [
          {
            heading: "Warum die Häuser dreieckig sind",
            paragraphs: [
              "Solche Häuser wurden seit der Zeit der ersten Siedler gebaut. Das Gerüst ist aus Holz — Holz gab es hier reichlich, und es hält die Wärme. Das Dach wurde mit Stroh vom Weizen und Roggen der nahen Felder gedeckt, und die steile Neigung ließ den Regen schnell ablaufen. Innen war es einfach: unten Küche und Schlafzimmer, unter dem Dach ein Speicher für die Ernte. Außen wurden die Häuser in kräftigen Farben gestrichen — blau, rot und weiß.",
              "Diese Bauweise spiegelt die Abgeschiedenheit Santanas wider: Lange war der Ort über Land und See schwer zu erreichen, also baute man mit dem, was zur Hand war.",
            ],
          },
          {
            heading: "Wo man die Häuser sieht",
            paragraphs: [
              "Am einfachsten im Núcleo de Casas Típicas im Zentrum, neben dem Rathaus. Hier stehen mehrere Häuser beieinander, drinnen werden regionale Produkte und Souvenirs verkauft, und der Aussichtspunkt blickt über die grünen Felder Santanas. Der Eintritt ist frei. Einzelne Häuser sehen Sie auch in der Umgebung, und ein Strohdach-Schutzhaus steht im Waldpark Queimadas.",
            ],
          },
          {
            heading: "Der Madeira-Themenpark",
            paragraphs: [
              "Der Parque Temático da Madeira umfasst rund 7 Hektar am Rand von Santana und erzählt von Geschichte und Traditionen der Insel. Es gibt ein Dorf aus Santana-Häusern, Werkstätten für Stickerei, Korbflechterei, Wolle und Leinen, einen kleinen Bauernhof mit Tieren, Gärten, einen Nachbau der alten Monte-Bahn, einen See mit Booten, Multimedia-Pavillons, ein Labyrinth und einen Spielplatz.",
              "Der Park ist dienstags bis sonntags von 10:00 bis 18:00 Uhr geöffnet, montags geschlossen. Parken ist kostenlos. Ein Besuch dauert meist 2–4 Stunden. Es gibt ein einfaches Eintrittsticket und ein Komplettticket mit Attraktionen; manche Aktivitäten kosten extra, prüfen Sie also vor dem Besuch die aktuellen Preise auf der Website des Parks. Am besten passt er zu Familien mit Kindern und ist eine gute Wahl für einen Regentag.",
            ],
          },
          {
            heading: "Was es in der Nähe noch gibt",
            paragraphs: [],
            list: [
              "Waldpark Queimadas — uralter Lorbeerwald und Start der Levada Caldeirão Verde, in den Hügeln oberhalb von Santana, eine kurze Fahrt vom Zentrum.",
              "Der Aussichtspunkt Guindaste in Faial — gläserne Stege über dem Ozean und einer der schönsten Sonnenaufgänge der Insel.",
              "Pico do Arieiro — der dritthöchste Gipfel Madeiras; die Straße hinauf führt durch die Berge oberhalb von Santana.",
            ],
          },
          {
            heading: "Wie ich Gäste nach Santana bringe",
            paragraphs: [],
            list: [
              "Santana gehört zu meinem Tag im Osten und Norden: Pico do Facho über Machico, Porto da Cruz, Guindaste, die Häuser von Santana und der Wald von Queimadas.",
              "Wenn Sie mit Kindern reisen, tauschen wir den langen Waldspaziergang gegen ein paar Stunden im Themenpark — ich passe die Route an.",
              "Für die Häuser braucht man meist 20–30 Minuten: Fotos, Souvenirs, der Blick über die Felder. Der Rest des Tages gehört der Natur.",
              "Der Preis gilt pro Auto, nicht pro Person: bis zu 4 Gäste, ab 200 € für 5 Stunden. Abholung am Hotel oder Kreuzfahrtschiff.",
            ],
          },
          {
            heading: "Gut zu wissen",
            paragraphs: [],
            list: [
              "Der Themenpark ist montags geschlossen — planen Sie ihn für einen anderen Tag",
              "Das Wetter im Norden wechselt schnell: Nehmen Sie Regenjacke und eine warme Schicht mit",
              "Kommen Sie morgens zu den Häusern im Zentrum, bevor die Reisebusse eintreffen",
            ],
          },
        ],
        cta: "Möchten Sie die Häuser von Santana, den Wald von Queimadas sehen oder mit den Kindern in den Themenpark? Senden Sie Ihre Daten — Pavel plant eine Route für Ihre Gruppe.",
      },
      fr: {
        title: "Santana : maisons triangulaires au toit de chaume et le Parc thématique de Madère",
        seoTitle: "Santana, Madère : maisons au toit de chaume et Parc thématique",
        description:
          "Pourquoi les maisons de Santana sont triangulaires, où les voir gratuitement, ce qui vous attend au Parc thématique de Madère, les horaires, et comment combiner Santana avec la forêt de Queimadas et le belvédère de Guindaste.",
        lead: "Santana est une petite ville de la côte nord de Madère, et toute sa commune est une réserve de biosphère de l’UNESCO. Son symbole est la maison triangulaire au toit de chaume, devenue depuis longtemps l’emblème de toute l’île. Juste à la sortie de la ville se trouve le Parc thématique de Madère, une sortie facile avec des enfants. Voici ce qu’il faut voir et comment j’y emmène mes visiteurs.",
        sections: [
          {
            heading: "Pourquoi les maisons sont triangulaires",
            paragraphs: [
              "Ces maisons ont été construites dès l’époque des premiers colons. La charpente est en bois — il y en avait en abondance et il garde la chaleur. Le toit était couvert de la paille du blé et du seigle cultivés dans les champs voisins, et sa forte pente évacuait vite la pluie. L’intérieur était simple : cuisine et chambre en bas, un grenier sous le toit pour la récolte. À l’extérieur, les maisons étaient peintes de couleurs vives — bleu, rouge et blanc.",
              "Cette architecture reflète l’isolement de Santana : longtemps difficile d’accès par la terre comme par la mer, on y construisait avec ce que l’on avait sous la main.",
            ],
          },
          {
            heading: "Où voir les maisons",
            paragraphs: [
              "Le plus simple est le Núcleo de Casas Típicas, au centre, à côté de la mairie. Plusieurs maisons y sont regroupées, on y vend des produits locaux et des souvenirs, et le belvédère donne sur les champs verdoyants de Santana. L’entrée est gratuite. Vous verrez aussi des maisons isolées dans les environs, et une maison-abri au toit de chaume se trouve dans le parc forestier de Queimadas.",
            ],
          },
          {
            heading: "Le Parc thématique de Madère",
            paragraphs: [
              "Le Parque Temático da Madeira s’étend sur environ 7 hectares en bordure de Santana et raconte l’histoire et les traditions de l’île. On y trouve un village de maisons de Santana, des ateliers de broderie, de vannerie, de laine et de lin, une petite ferme avec des animaux, des jardins, une réplique de l’ancien train de Monte, un lac avec des barques, des pavillons multimédias, un labyrinthe et une aire de jeux.",
              "Le parc est ouvert du mardi au dimanche, de 10 h à 18 h, et fermé le lundi. Le parking est gratuit. Une visite dure généralement 2 à 4 heures. Il existe un billet d’entrée simple et un billet complet avec attractions ; certaines activités sont payantes à part, vérifiez donc les prix en vigueur sur le site du parc avant d’y aller. Il convient surtout aux familles avec enfants et constitue une bonne option par temps de pluie.",
            ],
          },
          {
            heading: "À voir aussi à proximité",
            paragraphs: [],
            list: [
              "Parc forestier de Queimadas — forêt de lauriers ancestrale et départ de la levada du Caldeirão Verde, dans les hauteurs de Santana, à quelques minutes du centre en voiture.",
              "Le belvédère de Guindaste à Faial — passerelles vitrées au-dessus de l’océan et l’un des plus beaux levers de soleil de l’île.",
              "Pico do Arieiro — troisième plus haut sommet de Madère ; la route qui y monte traverse les montagnes au-dessus de Santana.",
            ],
          },
          {
            heading: "Comment j’emmène mes visiteurs à Santana",
            paragraphs: [],
            list: [
              "Santana fait partie de ma journée est et nord : le Pico do Facho au-dessus de Machico, Porto da Cruz, Guindaste, les maisons de Santana et la forêt de Queimadas.",
              "Si vous voyagez avec des enfants, nous pouvons remplacer la longue promenade en forêt par quelques heures au Parc thématique — j’adapte l’itinéraire.",
              "Les maisons prennent généralement 20 à 30 minutes : photos, souvenirs, vue sur les champs. Le reste de la journée est consacré à la nature.",
              "Le prix s’entend par voiture, et non par personne : jusqu’à 4 personnes, à partir de 200 € pour 5 heures. Prise en charge à votre hôtel ou à votre navire de croisière.",
            ],
          },
          {
            heading: "Bon à savoir",
            paragraphs: [],
            list: [
              "Le Parc thématique est fermé le lundi — prévoyez-le un autre jour",
              "Le temps change vite dans le nord : prenez une veste de pluie et une couche chaude",
              "Venez voir les maisons du centre le matin, avant l’arrivée des autocars",
            ],
          },
        ],
        cta: "Envie de voir les maisons de Santana, la forêt de Queimadas ou d’emmener les enfants au Parc thématique ? Envoyez vos dates — Pavel préparera un itinéraire pour votre groupe.",
      },
    },
  },
  {
    slug: "madeira-beaches-ocean-pools",
    updated: "2026-12-07",
    imageId: "porto-moniz",
    relatedTours: ["family-west", "east-north", "fanal", "whole-island"],
    infographic: {
      src: {
        en: "/assets/madeira-beaches-map-en.webp",
        de: "/assets/madeira-beaches-map-en.webp",
        fr: "/assets/madeira-beaches-map-en.webp",
        ru: "/assets/madeira-beaches-map-ru.webp",
        be: "/assets/madeira-beaches-map-ru.webp",
        uk: "/assets/madeira-beaches-map-ru.webp",
      },
      alt: {
        en: "Map of Madeira with 31 numbered beaches and ocean pools, coloured by type, with entry prices",
        de: "Karte von Madeira mit 31 nummerierten Stränden und Meeresschwimmbecken, farblich nach Typ markiert, mit Eintrittspreisen",
        fr: "Carte de Madère avec 31 plages et piscines naturelles numérotées, colorées selon leur type, avec les prix d’entrée",
        ru: "Карта Мадейры: 31 пляж и океанский бассейн, номера и цвета по типу, цены на вход",
        be: "Карта Мадэйры: 31 пляж і акіянскі басейн, нумары і колеры па тыпе, цэны на ўваход",
        uk: "Карта Мадейри: 31 пляж та океанський басейн, номери й кольори за типом, ціни на вхід",
      },
      width: 1980,
      height: 1972,
    },
    sources: [
      {
        label: "Frente MarFunchal — tariff 2026",
        url: "https://frentemarfunchal.pt/en/tariff/",
      },
      {
        label: "Visit Funchal — beaches and bathing complexes",
        url: "https://visit.funchal.pt/item/praia-formosa/?lang=en",
      },
      {
        label: "Visit Madeira — Porto Moniz natural pools",
        url: "https://visitmadeira.org/destinations/porto-moniz/",
      },
      {
        label: "Visit Madeira — Seixal natural pools / Poças das Lesmas",
        url: "https://visitmadeira.com/en/where-to-go/madeira/north-coast/porto-moniz/pocas-das-lesmas/",
      },
      {
        label: "Visit Madeira — bathing complexes",
        url: "https://visitmadeira.com/en/what-to-do/sea-lovers/bathing-complexes",
      },
      {
        label: "Visit Madeira — Praia de Areia da Calheta",
        url: "https://visitmadeira.com/pt/onde-ir/madeira/costa-oeste/calheta/praia-de-areia-da-calheta",
      },
    ],
    copy: {
      ru: {
        title: "Пляжи и океанские бассейны Мадейры: 31 место от Машику до Порту-Мониша",
        seoTitle: "Пляжи Мадейры и природные бассейны: где купаться, цены 2026",
        description:
          "Все пляжи и бассейны с океанской водой Мадейры по районам: песок, галька, лавовые бассейны Порту-Мониша и Сейшала, комплексы Фуншала, цены на вход в 2026 году и где купаться с детьми.",
        lead: "Мадейра — вулканический остров, и привычных длинных песчаных пляжей здесь почти нет. Зато есть чёрный природный песок, галька, лавовые бассейны и комплексы с океанской водой, где купаться спокойно даже при волне. Я живу в Машику и в каждом из этих мест купался сам — от востока до севера. Рассказываю, где что, сколько стоит вход и куда ехать с детьми.",
        sections: [
          {
            heading: "Что нужно знать о пляжах Мадейры",
            paragraphs: [
              "Большинство пляжей острова — галечные, из гладких тёмных камней. Природный песок здесь чёрный, вулканический: его можно найти в Сейшале, Прайне у Канисала и частично на Прая-Формоза. Золотой песок есть только на двух рукотворных пляжах — в Калете и Машику, его привезли из Марокко.",
              "Вторая особенность — комплексы с бассейнами (complexos balneares). Это купальни прямо на берегу: бассейны с морской водой, лежаки, душевые и спуск в океан по лестнице. В шторм океан закрывают, а в бассейнах можно плавать. Спасатели на пляжах и в комплексах работают в купальный сезон, обычно с июня по сентябрь.",
            ],
          },
          {
            heading: "Восток: Машику, Канисал и Сан-Лоуренсу",
            paragraphs: [],
            list: [
              "Prainha do Caniçal — маленькая бухта с природным чёрным песком у полуострова Сан-Лоуренсу. Спуск от парковки на обрыве, внизу кафе. В прилив песка почти не остаётся, поэтому лучше приезжать утром.",
              "Praia da Ribeira de Natal — тихий пляж в Канисале в конце набережной от Музея китов. Очень прозрачная вода, есть лежаки, зонтики, бар и парковка.",
              "Complexo Balnear do Caniçal — комплекс 2003 года: два бассейна с морской водой (взрослый и детский) и два спуска в океан. Вход платный.",
              "Praia de Machico (Banda d’Além) — пляж с золотым песком из Марокко в бухте Машику. Волнорезы держат море спокойным, поэтому сюда едут семьи с детьми.",
              "Praia de São Roque — галечный пляж в той же бухте, между устьем реки и часовней Сан-Роке 1489 года. Вход свободный, есть инфраструктура.",
              "Praia de São Lourenço — дикий галечный пляж на северной стороне полуострова Сан-Лоуренсу, под тропой PR8. Спускаться пешком, удобств нет — воду и еду берите с собой. Отличное место искупаться после похода.",
            ],
          },
          {
            heading: "Санта-Круш и Канису",
            paragraphs: [],
            list: [
              "Praia das Palmeiras в Санта-Круше — две зоны: бассейн и галечный пляж. С берега видно, как садятся самолёты в аэропорт.",
              "Complexo Balnear da Ribeira da Boaventura — два бассейна, небольшая защищённая бухта с выходом в море, лежаки, раздевалки и терраса. Хороший вариант для семей.",
              "Aquaparque Madeira — единственный аквапарк архипелага, рядом с тем же комплексом: горки, «чёрная дыра», ленивая река и детская зона. Работает только летом, цены лучше уточнить на сайте парка.",
              "Praia dos Reis Magos в Канису — галечный пляж с прозрачной водой, спасателями, баром и прокатом лежаков. Рядом дайвинг-центр.",
              "Lido Galomar — комплекс на вулканических скалах Канису-де-Байшу: бассейн с морской водой, детский бассейн, дайвинг-центр и панорамный лифт со скалы.",
              "Пляж Гаражау — галечный пляж под статуей Христа в морском заповеднике Гаражау. Дорога вниз закрыта для туристов, спускаются на канатной дороге. Здесь отличный снорклинг.",
            ],
          },
          {
            heading: "Фуншал",
            paragraphs: [
              "Комплексами Фуншала управляет муниципальная компания Frente MarFunchal. В 2026 году вход в Лидо, Понта-Горду, Баррейринью и Дока-ду-Кавакаш стоит 6 € для взрослых, 2 € для детей 7–17 лет, до 6 лет — бесплатно. Лежак или зонтик — по 2,50 €. Пляжи Формоза, Горгулью и Алмиранте-Рейш — бесплатные.",
            ],
            list: [
              "Complexo Balnear da Barreirinha — в Старом городе, с видом на порт. Солярии, удобный спуск в море, спасатели, Голубой флаг. Сезон — с июня по сентябрь.",
              "Praia do Almirante Reis — галечный пляж в самом центре, между площадью Автономии и крепостью. Дно быстро уходит вниз.",
              "Complexo Balnear do Lido — самый известный комплекс города: два бассейна с морской водой (для взрослых и детский с горками) и выход в океан. Плавать здесь можно круглый год.",
              "Praia do Gorgulho — маленький бесплатный галечный пляж на променаде Лидо. Есть душ и туалет, спасателей нет.",
              "Complexo Balnear da Ponta Gorda (Poças do Governador) — бассейны с морской водой для взрослых и детей, спуск в море, детская площадка. Для людей с ограниченной подвижностью есть подъёмник в бассейн.",
              "Doca do Cavacas (Poças do Gomes) — лавовые бассейны и небольшой солярий с видом на мыс Кабу-Жиран. Через тоннель можно пройти на Прая-Формоза.",
              "Praia Formosa — самый большой бесплатный пляж острова: около 2 км, четыре участка гальки и тёмного песка. Набережная ведёт отсюда до Камара-де-Лобуша.",
            ],
          },
          {
            heading: "Юго-запад: от Камара-де-Лобуша до Калеты",
            paragraphs: [],
            list: [
              "Praia do Vigário — главный пляж Камара-де-Лобуша, бесплатный, к югу от центральной площади. Рядом кафе и рыбацкая гавань.",
              "Fajã dos Padres — галечный пляж у подножия скалы, добраться можно только на канатной дороге или на лодке. Внизу ресторан, виноградники и органическая ферма. Канатная дорога платная.",
              "Praia da Ribeira Brava — галька с чёрным песком на набережной. Рядом комплекс с бассейнами, детским бассейном, баром и выходом в море.",
              "Praia da Ponta do Sol — галечный пляж в защищённой бухте самого солнечного городка острова. В воду ведёт лестница.",
              "Praia da Madalena do Mar — галька и чёрный песок в тихой деревне среди банановых плантаций.",
              "Praia da Calheta — первый рукотворный пляж Мадейры (2004 год), 100 метров песка из Марокко между двумя волнорезами. Вода спокойная и мелкая, хорошо для детей. Рядом галечный Praia do Calhau.",
            ],
          },
          {
            heading: "Север: Порту-Мониш, Сейшал, Сан-Висенте, Сантана",
            paragraphs: [],
            list: [
              "Природные бассейны Порту-Мониша — главные лавовые бассейны острова, около 3800 м². В 2026 году вход 3 € для взрослых, есть спасатели, раздевалки и бар. Рядом бесплатные бассейны Cachalote, но без спасателей.",
              "Природные бассейны Сейшала (Poças das Lesmas) — лавовые бассейны с каменной аркой. С 2024 года здесь работает спасатель, вход 2,50 €. Есть туалеты, душ и бар.",
              "Praia do Porto do Seixal — пляж с природным чёрным песком у гавани Сейшала на фоне зелёных гор. Рядом небольшой водопад.",
              "Piscinas Calamar в Сан-Висенте — природный бассейн среди скал у отеля Calamar. Купаться безопаснее в отлив: в прилив волны заходят в бассейн.",
              "Complexo Balnear do Calhau de São Jorge — три бассейна и пресноводная лагуна глубиной до 5 метров в устье реки. Море здесь неспокойное, его любят сёрферы.",
              "Praia do Faial — галечный пляж в устье реки Файял: детский бассейн с морской водой, площадка, медпункт. Над ним смотровая Гиндаште.",
            ],
          },
          {
            heading: "Как выбрать место",
            paragraphs: [],
            list: [
              "С маленькими детьми — песок в Калете и Машику или детские бассейны в Лидо, Понта-Горде, Канисале и Ribeira da Boaventura.",
              "Для снорклинга — заповедник Гаражау, Reis Magos и Ribeira de Natal: здесь самая прозрачная вода.",
              "За красивыми видами — Сейшал, Прайня у Канисала и Fajã dos Padres.",
              "Если на море волна — выбирайте бассейны. Северное побережье штормит чаще южного, и при большой волне бассейны Порту-Мониша и Сейшала могут закрыть.",
            ],
          },
          {
            heading: "Как я вожу гостей купаться",
            paragraphs: [],
            list: [
              "Купание легко добавить в любой маршрут. На востоке — остановка в Прайне или в Машику, на северо-западе — лавовые бассейны Порту-Мониша и Сейшала.",
              "С детьми выбираю места со спасателями и детскими бассейнами и подстраиваю время под прилив и погоду.",
              "Цена за машину, а не за человека: до 4 гостей, от 200 € за 5 часов. Забираю из отеля или с круизного лайнера. Возьмите купальник и полотенце.",
            ],
          },
          {
            heading: "Полезно знать",
            paragraphs: [],
            list: [
              "На галечные пляжи берите аквашузы — камни скользкие и неудобные",
              "Спасатели работают в купальный сезон, обычно с июня по сентябрь; зимой многие комплексы закрыты или работают сокращённо",
              "Следите за флагами и закрытием доступа к морю: при волне в океан не заходите",
              "Цены на вход меняются каждый год — перед поездкой проверьте сайт комплекса",
            ],
          },
        ],
        cta: "Хотите искупаться в лавовых бассейнах Порту-Мониша или найти спокойный пляж для детей? Напишите даты — Павел составит маршрут под вашу компанию.",
      },
      en: {
        title: "Madeira beaches and ocean pools: 31 spots from Machico to Porto Moniz",
        seoTitle: "Madeira beaches and natural pools: where to swim, 2026 prices",
        description:
          "Every Madeira beach and seawater pool by area: sand, pebbles, the lava pools of Porto Moniz and Seixal, Funchal’s bathing complexes, 2026 entry prices and where to swim with children.",
        lead: "Madeira is a volcanic island, so long sandy beaches are rare. Instead you get natural black sand, pebble beaches, lava pools and bathing complexes with ocean water where you can swim calmly even when the sea is rough. I live in Machico and I’ve swum at every one of these places myself, from the east to the north. Here’s what each one is like, what entry costs and where to go with children.",
        sections: [
          {
            heading: "What to know about Madeira’s beaches",
            paragraphs: [
              "Most of the island’s beaches are pebble beaches of smooth dark stones. Natural sand here is black and volcanic: you’ll find it in Seixal, at Prainha near Caniçal and in parts of Praia Formosa. Golden sand exists only on two man-made beaches, in Calheta and Machico — it was shipped in from Morocco.",
              "The other feature is the bathing complexes (complexos balneares). These are swimming areas right on the shore: seawater pools, sunbeds, showers and steps into the ocean. When the sea is rough, ocean access closes but you can still swim in the pools. Lifeguards work on beaches and in complexes during the bathing season, usually June to September.",
            ],
          },
          {
            heading: "The east: Machico, Caniçal and São Lourenço",
            paragraphs: [],
            list: [
              "Prainha do Caniçal — a small cove of natural black sand by the São Lourenço peninsula. You walk down from the clifftop car park; there’s a café at the bottom. At high tide there’s almost no sand left, so come in the morning.",
              "Praia da Ribeira de Natal — a quiet beach in Caniçal at the end of the promenade from the Whale Museum. Very clear water, sunbeds, umbrellas, a bar and parking.",
              "Complexo Balnear do Caniçal — a complex opened in 2003: two seawater pools (adults and children) and two sets of steps into the ocean. Entry is paid.",
              "Praia de Machico (Banda d’Além) — a beach of golden Moroccan sand in Machico bay. Breakwaters keep the sea calm, which is why families with children come here.",
              "Praia de São Roque — a pebble beach in the same bay, between the river mouth and the São Roque chapel of 1489. Free entry, with facilities.",
              "Praia de São Lourenço — a wild pebble beach on the north side of the São Lourenço peninsula, below the PR8 trail. You walk down on foot and there are no facilities, so bring water and food. A great place for a swim after the hike.",
            ],
          },
          {
            heading: "Santa Cruz and Caniço",
            paragraphs: [],
            list: [
              "Praia das Palmeiras in Santa Cruz — two areas: a pool and a pebble beach. From the shore you can watch planes landing at the airport.",
              "Complexo Balnear da Ribeira da Boaventura — two pools, a small sheltered bay with sea access, sunbeds, changing rooms and a terrace. A good choice for families.",
              "Aquaparque Madeira — the archipelago’s only water park, next to the same complex: slides, a black hole, a lazy river and a kids’ area. Open in summer only; check prices on the park’s website.",
              "Praia dos Reis Magos in Caniço — a pebble beach with clear water, lifeguards, a bar and sunbed hire. There’s a diving centre nearby.",
              "Lido Galomar — a complex on the volcanic rocks of Caniço de Baixo: a seawater pool, a children’s pool, a diving centre and a panoramic lift down the cliff.",
              "Garajau beach — a pebble beach below the Christ statue in the Garajau marine reserve. The road down is closed to visitors, so you take the cable car. Excellent snorkelling.",
            ],
          },
          {
            heading: "Funchal",
            paragraphs: [
              "Funchal’s complexes are run by the municipal company Frente MarFunchal. In 2026, entry to Lido, Ponta Gorda, Barreirinha and Doca do Cavacas costs €6 for adults, €2 for ages 7–17, and is free up to age 6. A sunbed or umbrella is €2.50 each. Praia Formosa, Gorgulho and Almirante Reis are free.",
            ],
            list: [
              "Complexo Balnear da Barreirinha — in the Old Town, overlooking the port. Sun terraces, easy sea access, lifeguards and a Blue Flag. Season: June to September.",
              "Praia do Almirante Reis — a pebble beach right in the centre, between Praça da Autonomia and the fort. The seabed drops quickly.",
              "Complexo Balnear do Lido — the city’s best-known complex: two seawater pools (one for adults, one for children with slides) and ocean access. You can swim here all year round.",
              "Praia do Gorgulho — a small free pebble beach on the Lido promenade. Showers and toilets, no lifeguard.",
              "Complexo Balnear da Ponta Gorda (Poças do Governador) — seawater pools for adults and children, sea access and a playground. A pool hoist helps guests with reduced mobility.",
              "Doca do Cavacas (Poças do Gomes) — lava pools and a small sun terrace looking out to Cabo Girão. A tunnel leads through to Praia Formosa.",
              "Praia Formosa — the island’s largest free beach: about 2 km of four pebble-and-dark-sand sections. The promenade runs from here to Câmara de Lobos.",
            ],
          },
          {
            heading: "The south-west: from Câmara de Lobos to Calheta",
            paragraphs: [],
            list: [
              "Praia do Vigário — Câmara de Lobos’ main beach, free, just south of the central square. Cafés and the fishing harbour are next to it.",
              "Fajã dos Padres — a pebble beach at the foot of a cliff, reachable only by cable car or by boat. Below are a restaurant, vineyards and an organic farm. The cable car is paid.",
              "Praia da Ribeira Brava — pebbles and black sand on the seafront. Next to it is a complex with pools, a children’s pool, a bar and sea access.",
              "Praia da Ponta do Sol — a pebble beach in the sheltered bay of the island’s sunniest town. Steps lead into the water.",
              "Praia da Madalena do Mar — pebbles and black sand in a quiet village among banana plantations.",
              "Praia da Calheta — Madeira’s first man-made beach (2004): 100 metres of Moroccan sand between two breakwaters. Calm, shallow water, good for children. The pebbly Praia do Calhau is next door.",
            ],
          },
          {
            heading: "The north: Porto Moniz, Seixal, São Vicente, Santana",
            paragraphs: [],
            list: [
              "Porto Moniz natural pools — the island’s main lava pools, about 3,800 m². In 2026 entry is €3 for adults, with lifeguards, changing rooms and a bar. The Cachalote pools nearby are free but have no lifeguard.",
              "Seixal natural pools (Poças das Lesmas) — lava pools with a stone arch. A lifeguard has been on duty since 2024 and entry is €2.50. Toilets, showers and a bar.",
              "Praia do Porto do Seixal — a natural black sand beach by Seixal harbour against green mountains, with a small waterfall nearby.",
              "Piscinas Calamar in São Vicente — a natural pool among the rocks by the Calamar hotel. It’s safest at low tide; at high tide waves wash into the pool.",
              "Complexo Balnear do Calhau de São Jorge — three pools and a freshwater lagoon up to 5 metres deep at the river mouth. The sea here is rough and popular with surfers.",
              "Praia do Faial — a pebble beach at the mouth of the Faial river: a seawater children’s pool, a playground and a first-aid post. The Guindaste viewpoint is above it.",
            ],
          },
          {
            heading: "How to choose",
            paragraphs: [],
            list: [
              "With small children — the sand at Calheta and Machico, or the children’s pools at Lido, Ponta Gorda, Caniçal and Ribeira da Boaventura.",
              "For snorkelling — the Garajau reserve, Reis Magos and Ribeira de Natal, where the water is clearest.",
              "For the views — Seixal, Prainha near Caniçal and Fajã dos Padres.",
              "If the sea is rough, pick the pools. The north coast gets rough more often than the south, and in big waves the Porto Moniz and Seixal pools may close.",
            ],
          },
          {
            heading: "How I take guests swimming",
            paragraphs: [],
            list: [
              "A swim fits into any route. In the east we stop at Prainha or in Machico; in the north-west, at the Porto Moniz and Seixal lava pools.",
              "With children I pick places with lifeguards and children’s pools, and time the stop around the tide and the weather.",
              "The price is per car, not per person: up to 4 guests, from €200 for 5 hours. Pick-up from your hotel or cruise ship. Bring a swimsuit and a towel.",
            ],
          },
          {
            heading: "Good to know",
            paragraphs: [],
            list: [
              "Bring water shoes for pebble beaches — the stones are slippery and uncomfortable",
              "Lifeguards work in the bathing season, usually June to September; in winter many complexes close or keep shorter hours",
              "Watch the flags and closed sea access: don’t go into the ocean when the waves are up",
              "Entry prices change every year — check the complex’s website before you go",
            ],
          },
        ],
        cta: "Want to swim in the Porto Moniz lava pools or find a calm beach for the children? Send your dates — Pavel will plan a route for your group.",
      },
      de: {
        title: "Strände und Meeresschwimmbecken auf Madeira: 31 Orte von Machico bis Porto Moniz",
        seoTitle: "Strände und Naturpools auf Madeira: wo man baden kann, Preise 2026",
        description:
          "Alle Strände und Meerwasserbecken Madeiras nach Region: Sand, Kiesel, die Lavapools von Porto Moniz und Seixal, die Badeanlagen von Funchal, Eintrittspreise 2026 und wo man mit Kindern baden kann.",
        lead: "Madeira ist eine Vulkaninsel, lange Sandstrände sind hier selten. Dafür gibt es natürlichen schwarzen Sand, Kieselstrände, Lavapools und Badeanlagen mit Meerwasser, in denen man auch bei rauer See ruhig schwimmen kann. Ich wohne in Machico und habe selbst an jedem dieser Orte gebadet, vom Osten bis in den Norden. Wie jeder Ort ist, was der Eintritt kostet und wohin man mit Kindern geht.",
        sections: [
          {
            heading: "Was man über Madeiras Strände wissen sollte",
            paragraphs: [
              "Die meisten Strände der Insel sind Kieselstrände aus glatten, dunklen Steinen. Natürlicher Sand ist hier schwarz und vulkanisch: Sie finden ihn in Seixal, an der Prainha bei Caniçal und in Teilen der Praia Formosa. Goldenen Sand gibt es nur an zwei künstlichen Stränden, in Calheta und Machico — er wurde aus Marokko herangeschafft.",
              "Die zweite Besonderheit sind die Badeanlagen (complexos balneares). Das sind Badebereiche direkt am Ufer: Meerwasserbecken, Liegen, Duschen und Treppen ins Meer. Bei rauer See wird der Zugang zum Meer geschlossen, in den Becken kann man aber weiter schwimmen. Rettungsschwimmer sind während der Badesaison, meist von Juni bis September, an Stränden und in den Anlagen im Einsatz.",
            ],
          },
          {
            heading: "Der Osten: Machico, Caniçal und São Lourenço",
            paragraphs: [],
            list: [
              "Prainha do Caniçal — eine kleine Bucht mit natürlichem schwarzem Sand an der Halbinsel São Lourenço. Vom Parkplatz auf der Klippe geht man zu Fuß hinunter; unten gibt es ein Café. Bei Flut bleibt fast kein Sand, kommen Sie also morgens.",
              "Praia da Ribeira de Natal — ein ruhiger Strand in Caniçal am Ende der Promenade vom Walmuseum. Sehr klares Wasser, Liegen, Sonnenschirme, eine Bar und Parkplätze.",
              "Complexo Balnear do Caniçal — eine 2003 eröffnete Anlage: zwei Meerwasserbecken (für Erwachsene und Kinder) und zwei Treppen ins Meer. Der Eintritt kostet.",
              "Praia de Machico (Banda d’Além) — ein Strand mit goldenem marokkanischem Sand in der Bucht von Machico. Wellenbrecher halten das Meer ruhig, deshalb kommen Familien mit Kindern hierher.",
              "Praia de São Roque — ein Kieselstrand in derselben Bucht, zwischen Flussmündung und der Kapelle São Roque von 1489. Eintritt frei, mit Einrichtungen.",
              "Praia de São Lourenço — ein wilder Kieselstrand an der Nordseite der Halbinsel São Lourenço, unterhalb des Wegs PR8. Man steigt zu Fuß hinab, es gibt keine Einrichtungen, nehmen Sie also Wasser und Proviant mit. Ein schöner Ort für ein Bad nach der Wanderung.",
            ],
          },
          {
            heading: "Santa Cruz und Caniço",
            paragraphs: [],
            list: [
              "Praia das Palmeiras in Santa Cruz — zwei Bereiche: ein Becken und ein Kieselstrand. Vom Ufer aus sieht man Flugzeuge am Flughafen landen.",
              "Complexo Balnear da Ribeira da Boaventura — zwei Becken, eine kleine geschützte Bucht mit Meerzugang, Liegen, Umkleiden und eine Terrasse. Eine gute Wahl für Familien.",
              "Aquaparque Madeira — der einzige Wasserpark des Archipels, gleich neben dieser Anlage: Rutschen, ein Black Hole, ein Strömungskanal und ein Kinderbereich. Nur im Sommer geöffnet; Preise auf der Website des Parks prüfen.",
              "Praia dos Reis Magos in Caniço — ein Kieselstrand mit klarem Wasser, Rettungsschwimmern, einer Bar und Liegenverleih. In der Nähe gibt es ein Tauchzentrum.",
              "Lido Galomar — eine Anlage auf den Vulkanfelsen von Caniço de Baixo: Meerwasserbecken, Kinderbecken, Tauchzentrum und ein Panoramaaufzug die Klippe hinunter.",
              "Strand von Garajau — ein Kieselstrand unterhalb der Christusstatue im Meeresschutzgebiet Garajau. Die Straße hinunter ist für Besucher gesperrt, also nimmt man die Seilbahn. Hervorragend zum Schnorcheln.",
            ],
          },
          {
            heading: "Funchal",
            paragraphs: [
              "Die Badeanlagen von Funchal betreibt die städtische Gesellschaft Frente MarFunchal. 2026 kostet der Eintritt zu Lido, Ponta Gorda, Barreirinha und Doca do Cavacas 6 € für Erwachsene, 2 € für 7- bis 17-Jährige und ist bis 6 Jahre frei. Liege oder Sonnenschirm kosten je 2,50 €. Praia Formosa, Gorgulho und Almirante Reis sind kostenlos.",
            ],
            list: [
              "Complexo Balnear da Barreirinha — in der Altstadt, mit Blick auf den Hafen. Sonnenterrassen, bequemer Meerzugang, Rettungsschwimmer und Blaue Flagge. Saison: Juni bis September.",
              "Praia do Almirante Reis — ein Kieselstrand mitten im Zentrum, zwischen Praça da Autonomia und dem Fort. Der Meeresboden fällt schnell ab.",
              "Complexo Balnear do Lido — die bekannteste Anlage der Stadt: zwei Meerwasserbecken (eines für Erwachsene, eines für Kinder mit Rutschen) und Meerzugang. Hier kann man das ganze Jahr schwimmen.",
              "Praia do Gorgulho — ein kleiner kostenloser Kieselstrand an der Lido-Promenade. Duschen und Toiletten, kein Rettungsschwimmer.",
              "Complexo Balnear da Ponta Gorda (Poças do Governador) — Meerwasserbecken für Erwachsene und Kinder, Meerzugang und ein Spielplatz. Ein Beckenlifter hilft Gästen mit eingeschränkter Mobilität.",
              "Doca do Cavacas (Poças do Gomes) — Lavapools und eine kleine Sonnenterrasse mit Blick auf Cabo Girão. Ein Tunnel führt zur Praia Formosa.",
              "Praia Formosa — der größte kostenlose Strand der Insel: etwa 2 km aus vier Abschnitten mit Kieseln und dunklem Sand. Von hier führt die Promenade bis Câmara de Lobos.",
            ],
          },
          {
            heading: "Der Südwesten: von Câmara de Lobos bis Calheta",
            paragraphs: [],
            list: [
              "Praia do Vigário — der Hauptstrand von Câmara de Lobos, kostenlos, gleich südlich des zentralen Platzes. Cafés und der Fischerhafen liegen daneben.",
              "Fajã dos Padres — ein Kieselstrand am Fuß einer Klippe, nur mit der Seilbahn oder dem Boot erreichbar. Unten gibt es ein Restaurant, Weinberge und einen Biohof. Die Seilbahn kostet.",
              "Praia da Ribeira Brava — Kiesel und schwarzer Sand an der Uferpromenade. Daneben eine Anlage mit Becken, Kinderbecken, Bar und Meerzugang.",
              "Praia da Ponta do Sol — ein Kieselstrand in der geschützten Bucht der sonnigsten Stadt der Insel. Treppen führen ins Wasser.",
              "Praia da Madalena do Mar — Kiesel und schwarzer Sand in einem ruhigen Dorf zwischen Bananenplantagen.",
              "Praia da Calheta — Madeiras erster künstlicher Strand (2004): 100 Meter marokkanischer Sand zwischen zwei Wellenbrechern. Ruhiges, flaches Wasser, gut für Kinder. Gleich daneben liegt die kieselige Praia do Calhau.",
            ],
          },
          {
            heading: "Der Norden: Porto Moniz, Seixal, São Vicente, Santana",
            paragraphs: [],
            list: [
              "Naturpools von Porto Moniz — die wichtigsten Lavapools der Insel, etwa 3.800 m². 2026 kostet der Eintritt 3 € für Erwachsene, mit Rettungsschwimmern, Umkleiden und Bar. Die Becken von Cachalote nebenan sind kostenlos, aber ohne Rettungsschwimmer.",
              "Naturpools von Seixal (Poças das Lesmas) — Lavapools mit einem Steinbogen. Seit 2024 gibt es einen Rettungsschwimmer, der Eintritt kostet 2,50 €. Toiletten, Duschen und eine Bar.",
              "Praia do Porto do Seixal — ein natürlicher schwarzer Sandstrand am Hafen von Seixal vor grünen Bergen, mit einem kleinen Wasserfall in der Nähe.",
              "Piscinas Calamar in São Vicente — ein Naturbecken zwischen den Felsen am Hotel Calamar. Bei Ebbe ist es am sichersten; bei Flut schlagen Wellen ins Becken.",
              "Complexo Balnear do Calhau de São Jorge — drei Becken und eine Süßwasserlagune bis 5 Meter Tiefe an der Flussmündung. Das Meer ist hier rau und bei Surfern beliebt.",
              "Praia do Faial — ein Kieselstrand an der Mündung des Faial-Flusses: Meerwasser-Kinderbecken, Spielplatz und Erste-Hilfe-Station. Darüber liegt der Aussichtspunkt Guindaste.",
            ],
          },
          {
            heading: "Wie man wählt",
            paragraphs: [],
            list: [
              "Mit kleinen Kindern — der Sand in Calheta und Machico oder die Kinderbecken von Lido, Ponta Gorda, Caniçal und Ribeira da Boaventura.",
              "Zum Schnorcheln — das Schutzgebiet Garajau, Reis Magos und Ribeira de Natal, wo das Wasser am klarsten ist.",
              "Für die Aussicht — Seixal, die Prainha bei Caniçal und Fajã dos Padres.",
              "Bei rauer See wählen Sie die Becken. Die Nordküste ist öfter rau als der Süden, und bei hohen Wellen können die Pools von Porto Moniz und Seixal schließen.",
            ],
          },
          {
            heading: "Wie ich mit Gästen baden gehe",
            paragraphs: [],
            list: [
              "Ein Bad passt in jede Route. Im Osten halten wir an der Prainha oder in Machico, im Nordwesten an den Lavapools von Porto Moniz und Seixal.",
              "Mit Kindern wähle ich Orte mit Rettungsschwimmern und Kinderbecken und lege den Halt passend zu Gezeiten und Wetter.",
              "Der Preis gilt pro Auto, nicht pro Person: bis zu 4 Gäste, ab 200 € für 5 Stunden. Abholung am Hotel oder Kreuzfahrtschiff. Nehmen Sie Badesachen und ein Handtuch mit.",
            ],
          },
          {
            heading: "Gut zu wissen",
            paragraphs: [],
            list: [
              "Nehmen Sie Badeschuhe für Kieselstrände mit — die Steine sind rutschig und unbequem",
              "Rettungsschwimmer sind in der Badesaison im Einsatz, meist Juni bis September; im Winter schließen viele Anlagen oder haben kürzere Öffnungszeiten",
              "Achten Sie auf die Flaggen und gesperrte Meerzugänge: Gehen Sie bei Wellengang nicht ins Meer",
              "Die Eintrittspreise ändern sich jedes Jahr — prüfen Sie vor dem Besuch die Website der Anlage",
            ],
          },
        ],
        cta: "Möchten Sie in den Lavapools von Porto Moniz schwimmen oder einen ruhigen Strand für die Kinder finden? Senden Sie Ihre Daten — Pavel plant eine Route für Ihre Gruppe.",
      },
      fr: {
        title: "Plages et piscines naturelles de Madère : 31 lieux de Machico à Porto Moniz",
        seoTitle: "Plages et piscines naturelles de Madère : où se baigner, prix 2026",
        description:
          "Toutes les plages et piscines d’eau de mer de Madère par zone : sable, galets, piscines de lave de Porto Moniz et Seixal, complexes balnéaires de Funchal, prix d’entrée 2026 et où se baigner avec des enfants.",
        lead: "Madère est une île volcanique : les longues plages de sable y sont rares. En revanche, on y trouve du sable noir naturel, des plages de galets, des piscines de lave et des complexes balnéaires d’eau de mer où l’on nage tranquillement même par mer agitée. J’habite à Machico et je me suis baigné moi-même dans chacun de ces lieux, de l’est au nord. Voici comment est chacun d’eux, ce que coûte l’entrée et où aller avec des enfants.",
        sections: [
          {
            heading: "Ce qu’il faut savoir sur les plages de Madère",
            paragraphs: [
              "La plupart des plages de l’île sont des plages de galets sombres et lisses. Le sable naturel y est noir et volcanique : on le trouve à Seixal, à la Prainha près de Caniçal et sur une partie de la Praia Formosa. Le sable doré n’existe que sur deux plages artificielles, à Calheta et à Machico — il a été importé du Maroc.",
              "L’autre particularité, ce sont les complexes balnéaires (complexos balneares) : des espaces de baignade au bord de l’eau, avec piscines d’eau de mer, transats, douches et échelles vers l’océan. Quand la mer est agitée, l’accès à l’océan ferme, mais on peut toujours nager dans les piscines. Des maîtres-nageurs surveillent plages et complexes pendant la saison balnéaire, généralement de juin à septembre.",
            ],
          },
          {
            heading: "L’est : Machico, Caniçal et São Lourenço",
            paragraphs: [],
            list: [
              "Prainha do Caniçal — une petite crique de sable noir naturel près de la péninsule de São Lourenço. On descend à pied depuis le parking au sommet de la falaise ; il y a un café en bas. À marée haute, il ne reste presque plus de sable : venez le matin.",
              "Praia da Ribeira de Natal — une plage tranquille à Caniçal, au bout de la promenade qui part du Musée de la baleine. Eau très claire, transats, parasols, bar et parking.",
              "Complexo Balnear do Caniçal — un complexe ouvert en 2003 : deux piscines d’eau de mer (adultes et enfants) et deux échelles vers l’océan. Entrée payante.",
              "Praia de Machico (Banda d’Além) — une plage de sable doré marocain dans la baie de Machico. Les digues gardent la mer calme, c’est pourquoi les familles avec enfants y viennent.",
              "Praia de São Roque — une plage de galets dans la même baie, entre l’embouchure de la rivière et la chapelle São Roque de 1489. Entrée gratuite, avec équipements.",
              "Praia de São Lourenço — une plage de galets sauvage sur le versant nord de la péninsule de São Lourenço, en contrebas du sentier PR8. On y descend à pied et il n’y a aucun équipement : prenez de l’eau et de quoi manger. Idéale pour une baignade après la randonnée.",
            ],
          },
          {
            heading: "Santa Cruz et Caniço",
            paragraphs: [],
            list: [
              "Praia das Palmeiras à Santa Cruz — deux espaces : une piscine et une plage de galets. Depuis le rivage, on voit les avions atterrir à l’aéroport.",
              "Complexo Balnear da Ribeira da Boaventura — deux piscines, une petite baie abritée avec accès à la mer, transats, vestiaires et terrasse. Un bon choix pour les familles.",
              "Aquaparque Madeira — le seul parc aquatique de l’archipel, à côté du même complexe : toboggans, trou noir, rivière lente et espace enfants. Ouvert l’été uniquement ; vérifiez les prix sur le site du parc.",
              "Praia dos Reis Magos à Caniço — une plage de galets à l’eau claire, avec maîtres-nageurs, bar et location de transats. Un centre de plongée se trouve à proximité.",
              "Lido Galomar — un complexe sur les rochers volcaniques de Caniço de Baixo : piscine d’eau de mer, bassin pour enfants, centre de plongée et ascenseur panoramique le long de la falaise.",
              "Plage de Garajau — une plage de galets sous la statue du Christ, dans la réserve marine de Garajau. La route qui y descend est fermée aux visiteurs : on prend le téléphérique. Excellent spot de snorkeling.",
            ],
          },
          {
            heading: "Funchal",
            paragraphs: [
              "Les complexes de Funchal sont gérés par la société municipale Frente MarFunchal. En 2026, l’entrée au Lido, à Ponta Gorda, Barreirinha et Doca do Cavacas coûte 6 € pour les adultes, 2 € pour les 7–17 ans, et elle est gratuite jusqu’à 6 ans. Transat ou parasol : 2,50 € chacun. La Praia Formosa, Gorgulho et Almirante Reis sont gratuites.",
            ],
            list: [
              "Complexo Balnear da Barreirinha — dans la vieille ville, face au port. Solariums, accès facile à la mer, maîtres-nageurs et Pavillon bleu. Saison : de juin à septembre.",
              "Praia do Almirante Reis — une plage de galets en plein centre, entre la Praça da Autonomia et le fort. Le fond descend rapidement.",
              "Complexo Balnear do Lido — le complexe le plus connu de la ville : deux piscines d’eau de mer (une pour adultes, une pour enfants avec toboggans) et accès à l’océan. On peut s’y baigner toute l’année.",
              "Praia do Gorgulho — une petite plage de galets gratuite sur la promenade du Lido. Douches et toilettes, pas de maître-nageur.",
              "Complexo Balnear da Ponta Gorda (Poças do Governador) — piscines d’eau de mer pour adultes et enfants, accès à la mer et aire de jeux. Un élévateur aide les personnes à mobilité réduite à entrer dans l’eau.",
              "Doca do Cavacas (Poças do Gomes) — piscines de lave et petit solarium face à Cabo Girão. Un tunnel mène à la Praia Formosa.",
              "Praia Formosa — la plus grande plage gratuite de l’île : environ 2 km répartis en quatre sections de galets et de sable sombre. La promenade va d’ici jusqu’à Câmara de Lobos.",
            ],
          },
          {
            heading: "Le sud-ouest : de Câmara de Lobos à Calheta",
            paragraphs: [],
            list: [
              "Praia do Vigário — la plage principale de Câmara de Lobos, gratuite, juste au sud de la place centrale. Cafés et port de pêche à côté.",
              "Fajã dos Padres — une plage de galets au pied d’une falaise, accessible uniquement par téléphérique ou en bateau. En bas : un restaurant, des vignes et une ferme bio. Le téléphérique est payant.",
              "Praia da Ribeira Brava — galets et sable noir sur le front de mer. À côté, un complexe avec piscines, bassin pour enfants, bar et accès à la mer.",
              "Praia da Ponta do Sol — une plage de galets dans la baie abritée de la ville la plus ensoleillée de l’île. Des marches mènent à l’eau.",
              "Praia da Madalena do Mar — galets et sable noir dans un village tranquille au milieu des bananeraies.",
              "Praia da Calheta — la première plage artificielle de Madère (2004) : 100 mètres de sable marocain entre deux digues. Eau calme et peu profonde, idéale pour les enfants. La Praia do Calhau, de galets, est juste à côté.",
            ],
          },
          {
            heading: "Le nord : Porto Moniz, Seixal, São Vicente, Santana",
            paragraphs: [],
            list: [
              "Piscines naturelles de Porto Moniz — les principales piscines de lave de l’île, environ 3 800 m². En 2026, l’entrée coûte 3 € pour les adultes, avec maîtres-nageurs, vestiaires et bar. Les bassins de Cachalote, juste à côté, sont gratuits mais sans surveillance.",
              "Piscines naturelles de Seixal (Poças das Lesmas) — des piscines de lave avec une arche de pierre. Un maître-nageur est présent depuis 2024 et l’entrée coûte 2,50 €. Toilettes, douches et bar.",
              "Praia do Porto do Seixal — une plage de sable noir naturel près du port de Seixal, face aux montagnes vertes, avec une petite cascade à proximité.",
              "Piscinas Calamar à São Vicente — une piscine naturelle entre les rochers près de l’hôtel Calamar. Plus sûre à marée basse ; à marée haute, les vagues entrent dans le bassin.",
              "Complexo Balnear do Calhau de São Jorge — trois piscines et un lagon d’eau douce jusqu’à 5 mètres de profondeur à l’embouchure de la rivière. La mer y est agitée et prisée des surfeurs.",
              "Praia do Faial — une plage de galets à l’embouchure de la rivière de Faial : bassin d’eau de mer pour enfants, aire de jeux et poste de secours. Le belvédère de Guindaste la surplombe.",
            ],
          },
          {
            heading: "Comment choisir",
            paragraphs: [],
            list: [
              "Avec de jeunes enfants — le sable de Calheta et de Machico, ou les bassins pour enfants du Lido, de Ponta Gorda, de Caniçal et de Ribeira da Boaventura.",
              "Pour le snorkeling — la réserve de Garajau, Reis Magos et Ribeira de Natal, où l’eau est la plus claire.",
              "Pour la vue — Seixal, la Prainha près de Caniçal et Fajã dos Padres.",
              "Si la mer est agitée, choisissez les piscines. La côte nord est plus souvent agitée que le sud, et par grosses vagues les piscines de Porto Moniz et de Seixal peuvent fermer.",
            ],
          },
          {
            heading: "Comment j’emmène mes visiteurs se baigner",
            paragraphs: [],
            list: [
              "Une baignade s’intègre à n’importe quel itinéraire. À l’est, nous nous arrêtons à la Prainha ou à Machico ; au nord-ouest, aux piscines de lave de Porto Moniz et de Seixal.",
              "Avec des enfants, je choisis des lieux surveillés avec bassins pour enfants, et je cale l’arrêt selon la marée et la météo.",
              "Le prix s’entend par voiture, et non par personne : jusqu’à 4 personnes, à partir de 200 € pour 5 heures. Prise en charge à votre hôtel ou à votre navire. Prenez un maillot et une serviette.",
            ],
          },
          {
            heading: "Bon à savoir",
            paragraphs: [],
            list: [
              "Prenez des chaussures d’eau pour les plages de galets — les pierres sont glissantes et inconfortables",
              "Les maîtres-nageurs sont présents en saison balnéaire, généralement de juin à septembre ; en hiver, beaucoup de complexes ferment ou réduisent leurs horaires",
              "Respectez les drapeaux et les accès à la mer fermés : n’entrez pas dans l’océan quand les vagues sont fortes",
              "Les prix d’entrée changent chaque année — vérifiez sur le site du complexe avant d’y aller",
            ],
          },
        ],
        cta: "Envie de nager dans les piscines de lave de Porto Moniz ou de trouver une plage calme pour les enfants ? Envoyez vos dates — Pavel préparera un itinéraire pour votre groupe.",
      },
      be: {
        title: "Пляжы і акіянскія басейны Мадэйры: 31 месца ад Машыку да Порту-Моніша",
        seoTitle: "Пляжы Мадэйры і прыродныя басейны: дзе купацца, цэны 2026",
        description:
          "Усе пляжы і басейны з акіянскай вадой Мадэйры па раёнах: пясок, галька, лававыя басейны Порту-Моніша і Сейшала, комплексы Фуншала, цэны на ўваход у 2026 годзе і дзе купацца з дзецьмі.",
        lead: "Мадэйра — вулканічны востраў, і звыклых доўгіх пясчаных пляжаў тут амаль няма. Затое ёсць чорны прыродны пясок, галька, лававыя басейны і комплексы з акіянскай вадой, дзе купацца спакойна нават пры хвалі. Я жыву ў Машыку і ў кожным з гэтых месцаў купаўся сам — ад усходу да поўначы. Распавядаю, дзе што, колькі каштуе ўваход і куды ехаць з дзецьмі.",
        sections: [
          {
            heading: "Што трэба ведаць пра пляжы Мадэйры",
            paragraphs: [
              "Большасць пляжаў выспы — галечныя, з гладкіх цёмных камянёў. Прыродны пясок тут чорны, вулканічны: яго можна знайсці ў Сейшале, Прайне каля Канісала і часткова на Прая-Фармоза. Залаты пясок ёсць толькі на двух штучных пляжах — у Калеце і Машыку, яго прывезлі з Марока.",
              "Другая асаблівасць — комплексы з басейнамі (complexos balneares). Гэта купальні проста на беразе: басейны з марской вадой, ляжакі, душы і спуск у акіян па лесвіцы. У шторм акіян зачыняюць, а ў басейнах можна плаваць. Ратавальнікі на пляжах і ў комплексах працуюць у купальны сезон, звычайна з чэрвеня па верасень.",
            ],
          },
          {
            heading: "Усход: Машыку, Канісал і Сан-Лоурэнсу",
            paragraphs: [],
            list: [
              "Prainha do Caniçal — маленькая бухта з прыродным чорным пяском каля паўвострава Сан-Лоурэнсу. Спуск ад паркоўкі на абрыве, унізе кавярня. У прыліў пяску амаль не застаецца, таму лепш прыязджаць раніцай.",
              "Praia da Ribeira de Natal — ціхі пляж у Канісале ў канцы набярэжнай ад Музея кітоў. Вельмі празрыстая вада, ёсць ляжакі, парасоны, бар і паркоўка.",
              "Complexo Balnear do Caniçal — комплекс 2003 года: два басейны з марской вадой (дарослы і дзіцячы) і два спускі ў акіян. Уваход платны.",
              "Praia de Machico (Banda d’Além) — пляж з залатым пяском з Марока ў бухце Машыку. Хвалярэзы трымаюць мора спакойным, таму сюды едуць сем’і з дзецьмі.",
              "Praia de São Roque — галечны пляж у той жа бухце, паміж вусцем ракі і капліцай Сан-Рокі 1489 года. Уваход вольны, ёсць інфраструктура.",
              "Praia de São Lourenço — дзікі галечны пляж на паўночным баку паўвострава Сан-Лоурэнсу, пад сцежкай PR8. Спускацца пешшу, выгод няма — ваду і ежу бярыце з сабой. Выдатнае месца пакупацца пасля паходу.",
            ],
          },
          {
            heading: "Санта-Круш і Канісу",
            paragraphs: [],
            list: [
              "Praia das Palmeiras у Санта-Крушы — дзве зоны: басейн і галечны пляж. З берага відаць, як садзяцца самалёты ў аэрапорт.",
              "Complexo Balnear da Ribeira da Boaventura — два басейны, невялікая абароненая бухта з выхадам у мора, ляжакі, распранальні і тэраса. Добры варыянт для сем’яў.",
              "Aquaparque Madeira — адзіны аквапарк архіпелага, побач з тым жа комплексам: горкі, «чорная дзірка», лянівая рака і дзіцячая зона. Працуе толькі летам, цэны лепш удакладніць на сайце парка.",
              "Praia dos Reis Magos у Канісу — галечны пляж з празрыстай вадой, ратавальнікамі, барам і пракатам ляжакоў. Побач дайвінг-цэнтр.",
              "Lido Galomar — комплекс на вулканічных скалах Канісу-дэ-Байшу: басейн з марской вадой, дзіцячы басейн, дайвінг-цэнтр і панарамны ліфт са скалы.",
              "Пляж Гаражау — галечны пляж пад статуяй Хрыста ў марскім запаведніку Гаражау. Дарога ўніз зачынена для турыстаў, спускаюцца на канатнай дарозе. Тут выдатны снорклінг.",
            ],
          },
          {
            heading: "Фуншал",
            paragraphs: [
              "Комплексамі Фуншала кіруе муніцыпальная кампанія Frente MarFunchal. У 2026 годзе ўваход у Лідо, Понта-Горду, Барэйрынью і Дока-ду-Кавакаш каштуе 6 € для дарослых, 2 € для дзяцей 7–17 гадоў, да 6 гадоў — бясплатна. Ляжак або парасон — па 2,50 €. Пляжы Фармоза, Горгулью і Алміранці-Рэйш — бясплатныя.",
            ],
            list: [
              "Complexo Balnear da Barreirinha — у Старым горадзе, з выглядам на порт. Салярыі, зручны спуск у мора, ратавальнікі, Блакітны сцяг. Сезон — з чэрвеня па верасень.",
              "Praia do Almirante Reis — галечны пляж у самым цэнтры, паміж плошчай Аўтаноміі і крэпасцю. Дно хутка сыходзіць уніз.",
              "Complexo Balnear do Lido — самы вядомы комплекс горада: два басейны з марской вадой (для дарослых і дзіцячы з горкамі) і выхад у акіян. Плаваць тут можна круглы год.",
              "Praia do Gorgulho — маленькі бясплатны галечны пляж на прамэнадзе Лідо. Ёсць душ і туалет, ратавальнікаў няма.",
              "Complexo Balnear da Ponta Gorda (Poças do Governador) — басейны з марской вадой для дарослых і дзяцей, спуск у мора, дзіцячая пляцоўка. Для людзей з абмежаванай рухомасцю ёсць пад’ёмнік у басейн.",
              "Doca do Cavacas (Poças do Gomes) — лававыя басейны і невялікі салярый з выглядам на мыс Кабу-Жыран. Праз тунэль можна прайсці на Прая-Фармоза.",
              "Praia Formosa — самы вялікі бясплатны пляж выспы: каля 2 км, чатыры ўчасткі галькі і цёмнага пяску. Набярэжная вядзе адсюль да Камара-дэ-Лобуша.",
            ],
          },
          {
            heading: "Паўднёвы захад: ад Камара-дэ-Лобуша да Калеты",
            paragraphs: [],
            list: [
              "Praia do Vigário — галоўны пляж Камара-дэ-Лобуша, бясплатны, на поўдзень ад цэнтральнай плошчы. Побач кавярні і рыбацкая гавань.",
              "Fajã dos Padres — галечны пляж ля падножжа скалы, дабрацца можна толькі на канатнай дарозе або на лодцы. Унізе рэстаран, вінаграднікі і арганічная ферма. Канатная дарога платная.",
              "Praia da Ribeira Brava — галька з чорным пяском на набярэжнай. Побач комплекс з басейнамі, дзіцячым басейнам, барам і выхадам у мора.",
              "Praia da Ponta do Sol — галечны пляж у абароненай бухце самага сонечнага гарадка выспы. У ваду вядзе лесвіца.",
              "Praia da Madalena do Mar — галька і чорны пясок у ціхай вёсцы сярод бананавых плантацый.",
              "Praia da Calheta — першы штучны пляж Мадэйры (2004 год), 100 метраў пяску з Марока паміж двума хвалярэзамі. Вада спакойная і мелкая, добра для дзяцей. Побач галечны Praia do Calhau.",
            ],
          },
          {
            heading: "Поўнач: Порту-Моніш, Сейшал, Сан-Вісэнтэ, Сантана",
            paragraphs: [],
            list: [
              "Прыродныя басейны Порту-Моніша — галоўныя лававыя басейны выспы, каля 3800 м². У 2026 годзе ўваход 3 € для дарослых, ёсць ратавальнікі, распранальні і бар. Побач бясплатныя басейны Cachalote, але без ратавальнікаў.",
              "Прыродныя басейны Сейшала (Poças das Lesmas) — лававыя басейны з каменнай аркай. З 2024 года тут працуе ратавальнік, уваход 2,50 €. Ёсць туалеты, душ і бар.",
              "Praia do Porto do Seixal — пляж з прыродным чорным пяском каля гавані Сейшала на фоне зялёных гор. Побач невялікі вадаспад.",
              "Piscinas Calamar у Сан-Вісэнтэ — прыродны басейн сярод скал каля гатэля Calamar. Купацца бяспечней у адліў: у прыліў хвалі заходзяць у басейн.",
              "Complexo Balnear do Calhau de São Jorge — тры басейны і прэснаводная лагуна глыбінёй да 5 метраў у вусці ракі. Мора тут неспакойнае, яго любяць сёрферы.",
              "Praia do Faial — галечны пляж у вусці ракі Файял: дзіцячы басейн з марской вадой, пляцоўка, медпункт. Над ім аглядная Гіндаштэ.",
            ],
          },
          {
            heading: "Як выбраць месца",
            paragraphs: [],
            list: [
              "З маленькімі дзецьмі — пясок у Калеце і Машыку або дзіцячыя басейны ў Лідо, Понта-Гордзе, Канісале і Ribeira da Boaventura.",
              "Для снорклінгу — запаведнік Гаражау, Reis Magos і Ribeira de Natal: тут самая празрыстая вада.",
              "Дзеля прыгожых выглядаў — Сейшал, Прайня каля Канісала і Fajã dos Padres.",
              "Калі на моры хваля — выбірайце басейны. Паўночнае ўзбярэжжа штарміць часцей за паўднёвае, і пры вялікай хвалі басейны Порту-Моніша і Сейшала могуць зачыніць.",
            ],
          },
          {
            heading: "Як я вязу гасцей купацца",
            paragraphs: [],
            list: [
              "Купанне лёгка дадаць у любы маршрут. На ўсходзе — прыпынак у Прайне або ў Машыку, на паўночным захадзе — лававыя басейны Порту-Моніша і Сейшала.",
              "З дзецьмі выбіраю месцы з ратавальнікамі і дзіцячымі басейнамі і падладжваю час пад прыліў і надвор’е.",
              "Цана за машыну, а не за чалавека: да 4 гасцей, ад 200 € за 5 гадзін. Забіраю з гатэля або з круізнага лайнера. Вазьміце купальнік і ручнік.",
            ],
          },
          {
            heading: "Карысна ведаць",
            paragraphs: [],
            list: [
              "На галечныя пляжы бярыце аквашузы — камяні слізкія і нязручныя",
              "Ратавальнікі працуюць у купальны сезон, звычайна з чэрвеня па верасень; узімку многія комплексы зачыненыя або працуюць скарочана",
              "Сачыце за сцягамі і закрыццём доступу да мора: пры хвалі ў акіян не заходзьце",
              "Цэны на ўваход мяняюцца кожны год — перад паездкай праверце сайт комплексу",
            ],
          },
        ],
        cta: "Хочаце пакупацца ў лававых басейнах Порту-Моніша або знайсці спакойны пляж для дзяцей? Напішыце даты — Павел складзе маршрут пад вашу кампанію.",
      },
      uk: {
        title: "Пляжі та океанські басейни Мадейри: 31 місце від Машику до Порту-Моніша",
        seoTitle: "Пляжі Мадейри та природні басейни: де купатися, ціни 2026",
        description:
          "Усі пляжі та басейни з океанською водою Мадейри за районами: пісок, галька, лавові басейни Порту-Моніша й Сейшала, комплекси Фуншала, ціни на вхід у 2026 році та де купатися з дітьми.",
        lead: "Мадейра — вулканічний острів, і звичних довгих піщаних пляжів тут майже немає. Натомість є чорний природний пісок, галька, лавові басейни й комплекси з океанською водою, де купатися спокійно навіть за хвилі. Я живу в Машику і в кожному з цих місць купався сам — від сходу до півночі. Розповідаю, де що, скільки коштує вхід і куди їхати з дітьми.",
        sections: [
          {
            heading: "Що треба знати про пляжі Мадейри",
            paragraphs: [
              "Більшість пляжів острова — галькові, з гладкого темного каміння. Природний пісок тут чорний, вулканічний: його можна знайти в Сейшалі, Прайні біля Канісала та частково на Прая-Формоза. Золотий пісок є лише на двох штучних пляжах — у Калеті та Машику, його привезли з Марокко.",
              "Друга особливість — комплекси з басейнами (complexos balneares). Це купальні просто на березі: басейни з морською водою, лежаки, душі та спуск в океан драбиною. У шторм океан закривають, а в басейнах можна плавати. Рятувальники на пляжах і в комплексах працюють у купальний сезон, зазвичай з червня по вересень.",
            ],
          },
          {
            heading: "Схід: Машику, Канісал і Сан-Лоуренсу",
            paragraphs: [],
            list: [
              "Prainha do Caniçal — маленька бухта з природним чорним піском біля півострова Сан-Лоуренсу. Спуск від паркування на урвищі, внизу кафе. У приплив піску майже не лишається, тож краще приїжджати вранці.",
              "Praia da Ribeira de Natal — тихий пляж у Канісалі в кінці набережної від Музею китів. Дуже прозора вода, є лежаки, парасолі, бар і паркування.",
              "Complexo Balnear do Caniçal — комплекс 2003 року: два басейни з морською водою (дорослий і дитячий) і два спуски в океан. Вхід платний.",
              "Praia de Machico (Banda d’Além) — пляж із золотим піском з Марокко в бухті Машику. Хвилерізи тримають море спокійним, тому сюди їдуть родини з дітьми.",
              "Praia de São Roque — гальковий пляж у тій самій бухті, між гирлом річки та каплицею Сан-Роке 1489 року. Вхід вільний, є інфраструктура.",
              "Praia de São Lourenço — дикий гальковий пляж на північному боці півострова Сан-Лоуренсу, під стежкою PR8. Спускатися пішки, зручностей немає — воду та їжу беріть із собою. Чудове місце скупатися після походу.",
            ],
          },
          {
            heading: "Санта-Круш і Канісу",
            paragraphs: [],
            list: [
              "Praia das Palmeiras у Санта-Круші — дві зони: басейн і гальковий пляж. З берега видно, як сідають літаки в аеропорт.",
              "Complexo Balnear da Ribeira da Boaventura — два басейни, невелика захищена бухта з виходом у море, лежаки, роздягальні й тераса. Гарний варіант для родин.",
              "Aquaparque Madeira — єдиний аквапарк архіпелагу, поруч із тим самим комплексом: гірки, «чорна діра», лінива річка й дитяча зона. Працює лише влітку, ціни краще уточнити на сайті парку.",
              "Praia dos Reis Magos у Канісу — гальковий пляж із прозорою водою, рятувальниками, баром і прокатом лежаків. Поруч дайвінг-центр.",
              "Lido Galomar — комплекс на вулканічних скелях Канісу-де-Байшу: басейн із морською водою, дитячий басейн, дайвінг-центр і панорамний ліфт зі скелі.",
              "Пляж Гаражау — гальковий пляж під статуєю Христа в морському заповіднику Гаражау. Дорога вниз закрита для туристів, спускаються канатною дорогою. Тут чудовий снорклінг.",
            ],
          },
          {
            heading: "Фуншал",
            paragraphs: [
              "Комплексами Фуншала керує муніципальна компанія Frente MarFunchal. У 2026 році вхід до Лідо, Понта-Горди, Баррейріньї та Дока-ду-Кавакаш коштує 6 € для дорослих, 2 € для дітей 7–17 років, до 6 років — безкоштовно. Лежак або парасоля — по 2,50 €. Пляжі Формоза, Горгулью й Алміранте-Рейш — безкоштовні.",
            ],
            list: [
              "Complexo Balnear da Barreirinha — у Старому місті, з видом на порт. Солярії, зручний спуск у море, рятувальники, Блакитний прапор. Сезон — з червня по вересень.",
              "Praia do Almirante Reis — гальковий пляж у самому центрі, між площею Автономії та фортецею. Дно швидко йде вниз.",
              "Complexo Balnear do Lido — найвідоміший комплекс міста: два басейни з морською водою (для дорослих і дитячий з гірками) та вихід в океан. Плавати тут можна цілий рік.",
              "Praia do Gorgulho — маленький безкоштовний гальковий пляж на променаді Лідо. Є душ і туалет, рятувальників немає.",
              "Complexo Balnear da Ponta Gorda (Poças do Governador) — басейни з морською водою для дорослих і дітей, спуск у море, дитячий майданчик. Для людей з обмеженою рухливістю є підйомник у басейн.",
              "Doca do Cavacas (Poças do Gomes) — лавові басейни й невеликий солярій з видом на мис Кабу-Жиран. Тунелем можна пройти на Прая-Формоза.",
              "Praia Formosa — найбільший безкоштовний пляж острова: близько 2 км, чотири ділянки гальки й темного піску. Набережна веде звідси до Камара-де-Лобуша.",
            ],
          },
          {
            heading: "Південний захід: від Камара-де-Лобуша до Калети",
            paragraphs: [],
            list: [
              "Praia do Vigário — головний пляж Камара-де-Лобуша, безкоштовний, на південь від центральної площі. Поруч кафе та рибальська гавань.",
              "Fajã dos Padres — гальковий пляж біля підніжжя скелі, дістатися можна лише канатною дорогою або човном. Внизу ресторан, виноградники та органічна ферма. Канатна дорога платна.",
              "Praia da Ribeira Brava — галька з чорним піском на набережній. Поруч комплекс із басейнами, дитячим басейном, баром і виходом у море.",
              "Praia da Ponta do Sol — гальковий пляж у захищеній бухті найсонячнішого містечка острова. У воду веде драбина.",
              "Praia da Madalena do Mar — галька й чорний пісок у тихому селі серед бананових плантацій.",
              "Praia da Calheta — перший штучний пляж Мадейри (2004 рік), 100 метрів піску з Марокко між двома хвилерізами. Вода спокійна й мілка, добре для дітей. Поруч гальковий Praia do Calhau.",
            ],
          },
          {
            heading: "Північ: Порту-Моніш, Сейшал, Сан-Вісенте, Сантана",
            paragraphs: [],
            list: [
              "Природні басейни Порту-Моніша — головні лавові басейни острова, близько 3800 м². У 2026 році вхід 3 € для дорослих, є рятувальники, роздягальні й бар. Поруч безкоштовні басейни Cachalote, але без рятувальників.",
              "Природні басейни Сейшала (Poças das Lesmas) — лавові басейни з кам’яною аркою. З 2024 року тут працює рятувальник, вхід 2,50 €. Є туалети, душ і бар.",
              "Praia do Porto do Seixal — пляж із природним чорним піском біля гавані Сейшала на тлі зелених гір. Поруч невеликий водоспад.",
              "Piscinas Calamar у Сан-Вісенте — природний басейн серед скель біля готелю Calamar. Купатися безпечніше у відплив: у приплив хвилі заходять у басейн.",
              "Complexo Balnear do Calhau de São Jorge — три басейни й прісноводна лагуна завглибшки до 5 метрів у гирлі річки. Море тут неспокійне, його люблять серфери.",
              "Praia do Faial — гальковий пляж у гирлі річки Фаял: дитячий басейн із морською водою, майданчик, медпункт. Над ним оглядовий майданчик Гіндаште.",
            ],
          },
          {
            heading: "Як обрати місце",
            paragraphs: [],
            list: [
              "З маленькими дітьми — пісок у Калеті та Машику або дитячі басейни в Лідо, Понта-Горді, Канісалі та Ribeira da Boaventura.",
              "Для снорклінгу — заповідник Гаражау, Reis Magos і Ribeira de Natal: тут найпрозоріша вода.",
              "Заради гарних краєвидів — Сейшал, Прайня біля Канісала та Fajã dos Padres.",
              "Якщо на морі хвиля — обирайте басейни. Північне узбережжя штормить частіше за південне, і за великої хвилі басейни Порту-Моніша й Сейшала можуть закрити.",
            ],
          },
          {
            heading: "Як я вожу гостей купатися",
            paragraphs: [],
            list: [
              "Купання легко додати до будь-якого маршруту. На сході — зупинка в Прайні або в Машику, на північному заході — лавові басейни Порту-Моніша й Сейшала.",
              "З дітьми обираю місця з рятувальниками та дитячими басейнами й підлаштовую час під приплив і погоду.",
              "Ціна за машину, а не за людину: до 4 гостей, від 200 € за 5 годин. Забираю з готелю або з круїзного лайнера. Візьміть купальник і рушник.",
            ],
          },
          {
            heading: "Корисно знати",
            paragraphs: [],
            list: [
              "На галькові пляжі беріть аквашузи — каміння слизьке й незручне",
              "Рятувальники працюють у купальний сезон, зазвичай з червня по вересень; узимку багато комплексів зачинені або працюють скорочено",
              "Стежте за прапорами й закриттям доступу до моря: за хвилі в океан не заходьте",
              "Ціни на вхід змінюються щороку — перед поїздкою перевірте сайт комплексу",
            ],
          },
        ],
        cta: "Хочете скупатися в лавових басейнах Порту-Моніша або знайти спокійний пляж для дітей? Напишіть дати — Павло складе маршрут під вашу компанію.",
      },
    },
  },
  {
    slug: "pr1-pico-do-areeiro-pico-ruivo",
    updated: "2026-12-10",
    imageId: "pico-arieiro",
    relatedTours: ["pico-ruivo", "sunrise"],
    sources: [
      {
        label: "IFCN — Recommended walking trails, fees and booking",
        url: "https://ifcn.madeira.gov.pt/en/atividades-de-natureza/percursos-pedestres-recomendados.html",
      },
      {
        label: "Visit Madeira — Everything you need to know about hiking in Madeira in 2026",
        url: "https://visitmadeira.com/en/blog/visit-madeira/everything-you-need-to-know-about-hiking-in-madeira-in-2026/",
      },
      {
        label: "SÁBADO / Lusa — PR1 reopens without restrictions on 26 June 2026",
        url: "https://www.sabado.pt/portugal/amp/trilho-entre-pico-do-areeiro-e-pico-ruivo-na-madeira-reabre-sem-restricoes-em-26-de-junho",
      },
      {
        label: "Beyond Madeira — trail status",
        url: "https://www.beyondmadeira.com/hiking-trails-status",
      },
    ],
    copy: {
      en: {
        title: "PR1 Pico do Areeiro to Pico Ruivo: tickets, booking and how to do the hike",
        seoTitle: "PR1 Pico do Areeiro – Pico Ruivo: Tickets, Booking, One-Way Rule",
        description:
          "Is PR1 open, how much the ticket costs, how to book a time slot on SIMplifica, how long the hike takes and how to get back from Achada do Teixeira.",
        lead: "PR1 Vereda do Areeiro is open again, but it now works differently: a paid ticket with a 30-minute entry slot, and one way only, from Pico do Areeiro to Pico Ruivo. The hardest part is no longer the ridge but getting back to your car.",
        sections: [
          {
            heading: "Is PR1 open?",
            paragraphs: [
              "Yes. The trail was closed after the 2024 fire, reopened in spring 2026 for weekends only and has been open daily since 26 June 2026. The authorities still close it for a few days when work or weather requires, so check the status on the IFCN or Visit Madeira site the day before.",
            ],
          },
          {
            heading: "The one-way rule",
            paragraphs: [
              "You may walk only from Pico do Areeiro (1,818 m) towards Pico Ruivo (1,862 m), Madeira’s highest peak. Walking back the same way is not allowed. From Pico Ruivo you descend on PR1.2 to the car park at Achada do Teixeira above Santana, so the hike ends on the other side of the mountains from where it started.",
            ],
            list: [
              "Pico do Areeiro → Pico Ruivo: about 7 km",
              "With the descent to Achada do Teixeira: about 9.4 km, 3–5 hours of walking",
              "Stone stairs, rock tunnels and exposed ridge sections; good shoes and a head for heights are needed",
            ],
          },
          {
            heading: "Ticket price",
            paragraphs: [
              "In 2026 PR1 costs €10.50 per person for independent hikers. Children under 12 do not pay but must still be registered. From 1 April 2027 the price for the full PR1 rises to €18. Fees for other trails are in our article on Madeira trail fees.",
            ],
          },
          {
            heading: "How to book on SIMplifica",
            paragraphs: [
              "Tickets are sold only online on the SIMplifica portal of the regional government. You choose the trail, the date and a 30-minute entry slot, add every person in the group and pay by card. You must start within your slot. Walking a classified trail without a booking is an offence and can lead to a fine.",
            ],
            list: [
              "Book a few days ahead: sunrise slots and weekends fill first",
              "Save the ticket on your phone: mobile internet at the top is unreliable",
              "If the authorities close the trail, the booking is moved or refunded; a change of plans for personal reasons is not",
            ],
          },
          {
            heading: "How to get to the start and back",
            paragraphs: [
              "Because the hike ends at Achada do Teixeira, a rented car stays at Pico do Areeiro, about an hour’s drive away by mountain roads. Hikers solve this with a pre-booked taxi from the finish, with two cars, or with a driver who drops them at the start and meets them at the end.",
            ],
          },
          {
            heading: "What to take",
            paragraphs: [
              "At dawn the summit can be close to zero, with strong wind, and an hour later the sun on the ridge is fierce. Take warm layers, a windproof jacket, water and food for the whole day, sun cream and a torch for the tunnels. In fog or rain the ridge is unpleasant and slippery: it is better to move the date than to walk blind.",
            ],
          },
          {
            heading: "PR1 with Pavel",
            paragraphs: [
              "On the Pico do Areeiro to Pico Ruivo tour Pavel picks you up from your hotel, drops you at the start for your time slot and waits for you at Achada do Teixeira, so the one-way rule stops being a problem. About 8 hours, €320 per car for up to 4 guests; the trail ticket is bought by each guest on SIMplifica, and Pavel tells you which slot to book. If you only want the sunrise at the viewpoint without the long hike, choose the Pico do Areeiro sunrise tour.",
            ],
          },
        ],
        cta: "Want to walk PR1 without worrying about the return trip? Send your dates — Pavel will check the trail status and suggest a time slot.",
      },
      de: {
        title: "PR1 Pico do Areeiro – Pico Ruivo: Tickets, Buchung und Ablauf der Wanderung",
        seoTitle: "PR1 Pico do Areeiro – Pico Ruivo: Tickets, Buchung, Einbahnregel",
        description:
          "Ist der PR1 geöffnet, was kostet das Ticket, wie bucht man ein Zeitfenster bei SIMplifica, wie lange dauert die Wanderung und wie kommt man von Achada do Teixeira zurück.",
        lead: "Der PR1 Vereda do Areeiro ist wieder offen, funktioniert aber anders als früher: kostenpflichtiges Ticket mit 30-Minuten-Zeitfenster und nur in eine Richtung, vom Pico do Areeiro zum Pico Ruivo. Schwierig ist heute nicht mehr der Grat, sondern der Rückweg zum Auto.",
        sections: [
          {
            heading: "Ist der PR1 geöffnet?",
            paragraphs: [
              "Ja. Der Weg war nach dem Brand 2024 gesperrt, wurde im Frühjahr 2026 zunächst nur am Wochenende geöffnet und ist seit dem 26. Juni 2026 täglich offen. Bei Arbeiten oder schlechtem Wetter wird er weiterhin für einige Tage gesperrt; prüfen Sie den Status am Vortag auf der Website von IFCN oder Visit Madeira.",
            ],
          },
          {
            heading: "Die Einbahnregel",
            paragraphs: [
              "Gehen darf man nur vom Pico do Areeiro (1.818 m) Richtung Pico Ruivo (1.862 m), dem höchsten Gipfel Madeiras. Auf demselben Weg zurückzugehen ist nicht erlaubt. Vom Pico Ruivo steigt man über den PR1.2 zum Parkplatz Achada do Teixeira oberhalb von Santana ab – die Wanderung endet also auf der anderen Seite der Berge.",
            ],
            list: [
              "Pico do Areeiro → Pico Ruivo: etwa 7 km",
              "Mit Abstieg nach Achada do Teixeira: etwa 9,4 km, 3–5 Stunden Gehzeit",
              "Steinstufen, Felstunnel und ausgesetzte Gratabschnitte; feste Schuhe und Schwindelfreiheit sind nötig",
            ],
          },
          {
            heading: "Ticketpreis",
            paragraphs: [
              "2026 kostet der PR1 für individuelle Wanderer 10,50 € pro Person. Kinder unter 12 zahlen nichts, müssen aber registriert werden. Ab dem 1. April 2027 steigt der Preis für den gesamten PR1 auf 18 €. Die Gebühren anderer Wege stehen in unserem Artikel über Wandergebühren auf Madeira.",
            ],
          },
          {
            heading: "Buchung bei SIMplifica",
            paragraphs: [
              "Tickets gibt es nur online im Portal SIMplifica der Regionalregierung. Sie wählen Weg, Datum und ein 30-minütiges Einlass-Zeitfenster, tragen alle Personen der Gruppe ein und zahlen per Karte. Sie müssen innerhalb Ihres Zeitfensters starten. Einen klassifizierten Weg ohne Buchung zu begehen ist eine Ordnungswidrigkeit und kann ein Bußgeld nach sich ziehen.",
            ],
            list: [
              "Einige Tage im Voraus buchen: Zeitfenster zum Sonnenaufgang und am Wochenende sind zuerst weg",
              "Ticket auf dem Handy speichern: mobiles Internet am Gipfel ist unzuverlässig",
              "Sperren die Behörden den Weg, wird die Buchung verschoben oder erstattet; persönliche Planänderungen nicht",
            ],
          },
          {
            heading: "Anfahrt zum Start und zurück",
            paragraphs: [
              "Da die Wanderung in Achada do Teixeira endet, steht ein Mietwagen am Pico do Areeiro – etwa eine Stunde Fahrt über Bergstraßen entfernt. Wanderer lösen das mit einem vorbestellten Taxi ab dem Ziel, mit zwei Autos oder mit einem Fahrer, der sie am Start absetzt und am Ende abholt.",
            ],
          },
          {
            heading: "Was mitnehmen",
            paragraphs: [
              "Bei Sonnenaufgang kann es am Gipfel nahe null Grad und sehr windig sein, eine Stunde später brennt die Sonne auf dem Grat. Nehmen Sie warme Schichten, eine winddichte Jacke, Wasser und Essen für den ganzen Tag, Sonnencreme und eine Lampe für die Tunnel mit. Bei Nebel oder Regen ist der Grat unangenehm und rutschig – dann lieber das Datum verschieben.",
            ],
          },
          {
            heading: "Der PR1 mit Pavel",
            paragraphs: [
              "Bei der Tour Pico do Areeiro – Pico Ruivo holt Pavel Sie am Hotel ab, bringt Sie zu Ihrem Zeitfenster an den Start und wartet in Achada do Teixeira auf Sie – die Einbahnregel ist dann kein Problem mehr. Die Tour findet auf Englisch statt. Etwa 8 Stunden, 320 € pro Auto für bis zu 4 Gäste; das Wegeticket kauft jeder Gast selbst bei SIMplifica, Pavel sagt Ihnen, welches Zeitfenster Sie buchen sollen. Wenn Sie nur den Sonnenaufgang am Aussichtspunkt ohne lange Wanderung möchten, wählen Sie die Sonnenaufgangstour am Pico do Areeiro.",
            ],
          },
        ],
        cta: "Möchten Sie den PR1 gehen, ohne sich um den Rückweg zu kümmern? Schicken Sie Ihre Daten – Pavel prüft den Wegstatus und schlägt ein Zeitfenster vor.",
      },
      fr: {
        title:
          "PR1 Pico do Areeiro – Pico Ruivo : billets, réservation et déroulement de la randonnée",
        seoTitle: "PR1 Pico do Areeiro – Pico Ruivo : billets, réservation, sens unique",
        description:
          "Le PR1 est-il ouvert, combien coûte le billet, comment réserver un créneau sur SIMplifica, combien de temps dure la randonnée et comment revenir d’Achada do Teixeira.",
        lead: "Le PR1 Vereda do Areeiro a rouvert, mais il fonctionne autrement : billet payant avec un créneau d’entrée de 30 minutes, et dans un seul sens, du Pico do Areeiro au Pico Ruivo. Le plus difficile n’est plus la crête, mais le retour à la voiture.",
        sections: [
          {
            heading: "Le PR1 est-il ouvert ?",
            paragraphs: [
              "Oui. Fermé après l’incendie de 2024, le sentier a rouvert au printemps 2026 le week-end seulement, puis tous les jours depuis le 26 juin 2026. Les autorités le ferment encore quelques jours en cas de travaux ou de mauvais temps : vérifiez son état la veille sur le site de l’IFCN ou de Visit Madeira.",
            ],
          },
          {
            heading: "La règle du sens unique",
            paragraphs: [
              "On ne peut marcher que du Pico do Areeiro (1 818 m) vers le Pico Ruivo (1 862 m), le plus haut sommet de Madère. Revenir par le même chemin est interdit. Depuis le Pico Ruivo, on descend par le PR1.2 jusqu’au parking d’Achada do Teixeira au-dessus de Santana : la randonnée se termine de l’autre côté des montagnes.",
            ],
            list: [
              "Pico do Areeiro → Pico Ruivo : environ 7 km",
              "Avec la descente vers Achada do Teixeira : environ 9,4 km, 3 à 5 heures de marche",
              "Marches de pierre, tunnels dans la roche et passages exposés sur la crête ; bonnes chaussures et absence de vertige indispensables",
            ],
          },
          {
            heading: "Prix du billet",
            paragraphs: [
              "En 2026, le PR1 coûte 10,50 € par personne pour les randonneurs indépendants. Les enfants de moins de 12 ans ne paient pas mais doivent être enregistrés. À partir du 1er avril 2027, le prix du PR1 complet passe à 18 €. Les tarifs des autres sentiers sont dans notre article sur les taxes de randonnée à Madère.",
            ],
          },
          {
            heading: "Réserver sur SIMplifica",
            paragraphs: [
              "Les billets se vendent uniquement en ligne sur le portail SIMplifica du gouvernement régional. Vous choisissez le sentier, la date et un créneau d’entrée de 30 minutes, ajoutez chaque membre du groupe et payez par carte. Vous devez partir pendant votre créneau. Emprunter un sentier classé sans réservation est une infraction passible d’amende.",
            ],
            list: [
              "Réservez quelques jours à l’avance : les créneaux du lever du soleil et du week-end partent en premier",
              "Gardez le billet sur votre téléphone : l’internet mobile au sommet est peu fiable",
              "Si les autorités ferment le sentier, la réservation est reportée ou remboursée ; un changement de programme personnel, non",
            ],
          },
          {
            heading: "Aller au départ et revenir",
            paragraphs: [
              "Comme la randonnée se termine à Achada do Teixeira, une voiture de location reste au Pico do Areeiro, à environ une heure de route de montagne. Les randonneurs s’en sortent avec un taxi réservé à l’arrivée, avec deux voitures ou avec un chauffeur qui les dépose au départ et les attend à l’arrivée.",
            ],
          },
          {
            heading: "Que prendre",
            paragraphs: [
              "Au lever du soleil, il peut faire près de zéro au sommet avec un vent fort, et une heure plus tard le soleil tape sur la crête. Prenez des couches chaudes, une veste coupe-vent, de l’eau et à manger pour la journée, de la crème solaire et une lampe pour les tunnels. Par brouillard ou pluie, la crête est désagréable et glissante : mieux vaut changer de date.",
            ],
          },
          {
            heading: "Le PR1 avec Pavel",
            paragraphs: [
              "Pour l’excursion Pico do Areeiro – Pico Ruivo, Pavel vient vous chercher à l’hôtel, vous dépose au départ pour votre créneau et vous attend à Achada do Teixeira : la règle du sens unique n’est plus un problème. L’excursion se déroule en anglais. Environ 8 heures, 320 € par voiture jusqu’à 4 personnes ; chaque participant achète son billet sur SIMplifica et Pavel vous indique quel créneau réserver. Si vous voulez seulement le lever du soleil au belvédère sans longue marche, choisissez l’excursion au lever du soleil au Pico do Areeiro.",
            ],
          },
        ],
        cta: "Envie de faire le PR1 sans vous soucier du retour ? Envoyez vos dates : Pavel vérifiera l’état du sentier et proposera un créneau.",
      },
      be: {
        title: "PR1 Піку-ду-Арейру — Піку-Руйву: квіткі, браніраванне і як прайсці сцежку",
        seoTitle: "PR1 Піку-ду-Арейру — Піку-Руйву: квіткі, бронь, рух у адзін бок",
        description:
          "Ці адкрыты PR1, колькі каштуе квіток, як забраніраваць час на SIMplifica, колькі ісці і як вярнуцца з Ашада-ду-Тэйшэйра.",
        lead: "Сцежка PR1 Vereda do Areeiro зноў адкрыта, але працуе па-новаму: платны квіток з 30-хвілінным слотам уваходу і рух толькі ў адзін бок — ад Піку-ду-Арейру да Піку-Руйву. Самае складанае цяпер не грэбень, а вярнуцца да машыны.",
        sections: [
          {
            heading: "Ці адкрыты PR1?",
            paragraphs: [
              "Так. Сцежку закрылі пасля пажару 2024 года, вясной 2026 года адкрылі толькі на выхадныя, а з 26 чэрвеня 2026 года яна адкрыта штодня. Пры рамонце ці дрэнным надвор’і яе па-ранейшаму закрываюць на некалькі дзён — правярайце статус напярэдадні на сайце IFCN або Visit Madeira.",
            ],
          },
          {
            heading: "Рух у адзін бок",
            paragraphs: [
              "Ісці можна толькі ад Піку-ду-Арейру (1818 м) да Піку-Руйву (1862 м), найвышэйшай вяршыні Мадэйры. Вяртацца тым жа шляхам забаронена. Ад Піку-Руйву спускаюцца па PR1.2 да стаянкі Ашада-ду-Тэйшэйра над Сантанай — паход заканчваецца з іншага боку гор.",
            ],
            list: [
              "Піку-ду-Арейру → Піку-Руйву: каля 7 км",
              "Са спускам да Ашада-ду-Тэйшэйра: каля 9,4 км, 3–5 гадзін хады",
              "Каменныя лесвіцы, тунэлі ў скале і адкрытыя ўчасткі грэбеня: патрэбны добры абутак і адсутнасць страху вышыні",
            ],
          },
          {
            heading: "Колькі каштуе квіток",
            paragraphs: [
              "У 2026 годзе PR1 каштуе 10,50 € з чалавека для самастойных турыстаў. Дзеці да 12 гадоў не плацяць, але іх трэба зарэгістраваць. З 1 красавіка 2027 года поўны PR1 падаражэе да 18 €. Цэны на іншыя сцежкі — у нашым артыкуле пра зборы за сцежкі Мадэйры.",
            ],
          },
          {
            heading: "Як забраніраваць на SIMplifica",
            paragraphs: [
              "Квіткі прадаюцца толькі анлайн на партале SIMplifica рэгіянальнага ўрада. Выбіраеце сцежку, дату і 30-хвілінны слот уваходу, дадаеце ўсіх удзельнікаў і плаціце картай. Пачаць трэба ў межах свайго слота. Праход па класіфікаванай сцежцы без браніравання — парушэнне, за яго можна атрымаць штраф.",
            ],
            list: [
              "Браніруйце за некалькі дзён: слоты на світанку і ў выхадныя заканчваюцца першымі",
              "Захавайце квіток у тэлефоне: мабільны інтэрнэт наверсе ненадзейны",
              "Калі ўлады закрываюць сцежку, бронь пераносяць або вяртаюць грошы; пры асабістай змене планаў — не",
            ],
          },
          {
            heading: "Як дабрацца да старту і назад",
            paragraphs: [
              "Паход заканчваецца ў Ашада-ду-Тэйшэйра, а арандаваная машына застаецца на Піку-ду-Арейру — прыкладна гадзіна язды па горных дарогах. Праблему вырашаюць таксі, загадзя замоўленым да фінішу, дзвюма машынамі або вадзіцелем, які высаджвае на старце і сустракае на фінішы.",
            ],
          },
          {
            heading: "Што ўзяць з сабой",
            paragraphs: [
              "На світанку на вяршыні можа быць каля нуля і моцны вецер, а праз гадзіну на грэбені паліць сонца. Вазьміце цёплыя пласты адзення, вятроўку, ваду і ежу на ўвесь дзень, крэм ад сонца і ліхтарык для тунэляў. У туман ці дождж на грэбені непрыемна і слізка — лепш перанесці дату.",
            ],
          },
          {
            heading: "PR1 з Паўлам",
            paragraphs: [
              "На туры «Піку-ду-Арейру — Піку-Руйву» Павел забірае вас з гатэля, прывозіць на старт да вашага слота і чакае ў Ашада-ду-Тэйшэйра — правіла руху ў адзін бок перастае быць праблемай. Каля 8 гадзін, 320 € за машыну да 4 гасцей; квіток на сцежку кожны госць купляе сам на SIMplifica, Павел падкажа, які слот браць. Калі хочаце толькі світанак на аглядной пляцоўцы без доўгага паходу, выбірайце тур «Світанак на Піку-ду-Арейру».",
            ],
          },
        ],
        cta: "Хочаце прайсці PR1 і не думаць пра дарогу назад? Напішыце даты — Павел праверыць статус сцежкі і прапануе слот.",
      },
      uk: {
        title: "PR1 Піку-ду-Арейру — Піку-Руйву: квитки, бронювання і як пройти стежку",
        seoTitle: "PR1 Піку-ду-Арейру — Піку-Руйву: квитки, бронь, рух в один бік",
        description:
          "Чи відкрита PR1, скільки коштує квиток, як забронювати час на SIMplifica, скільки йти і як повернутися з Ашада-ду-Тейшейра.",
        lead: "Стежка PR1 Vereda do Areeiro знову відкрита, але працює по-новому: платний квиток із 30-хвилинним слотом входу й рух лише в один бік — від Піку-ду-Арейру до Піку-Руйву. Найскладніше тепер не хребет, а повернутися до машини.",
        sections: [
          {
            heading: "Чи відкрита PR1?",
            paragraphs: [
              "Так. Стежку закрили після пожежі 2024 року, навесні 2026 року відкрили лише на вихідні, а з 26 червня 2026 року вона відкрита щодня. Під час робіт чи негоди її досі закривають на кілька днів — перевіряйте статус напередодні на сайті IFCN або Visit Madeira.",
            ],
          },
          {
            heading: "Рух в один бік",
            paragraphs: [
              "Йти можна лише від Піку-ду-Арейру (1818 м) до Піку-Руйву (1862 м), найвищої вершини Мадейри. Повертатися тим самим шляхом заборонено. Від Піку-Руйву спускаються стежкою PR1.2 до стоянки Ашада-ду-Тейшейра над Сантаною — похід закінчується з іншого боку гір.",
            ],
            list: [
              "Піку-ду-Арейру → Піку-Руйву: близько 7 км",
              "Зі спуском до Ашада-ду-Тейшейра: близько 9,4 км, 3–5 годин ходу",
              "Кам’яні сходи, тунелі в скелі та відкриті ділянки хребта: потрібні добре взуття й відсутність страху висоти",
            ],
          },
          {
            heading: "Скільки коштує квиток",
            paragraphs: [
              "У 2026 році PR1 коштує 10,50 € з людини для самостійних туристів. Діти до 12 років не платять, але їх треба зареєструвати. З 1 квітня 2027 року повна PR1 подорожчає до 18 €. Ціни на інші стежки — у нашій статті про збори за стежки Мадейри.",
            ],
          },
          {
            heading: "Як забронювати на SIMplifica",
            paragraphs: [
              "Квитки продають лише онлайн на порталі SIMplifica регіонального уряду. Обираєте стежку, дату й 30-хвилинний слот входу, додаєте всіх учасників і платите карткою. Почати треба в межах свого слота. Прохід класифікованою стежкою без бронювання — порушення, за нього можна отримати штраф.",
            ],
            list: [
              "Бронюйте за кілька днів: слоти на світанку та у вихідні закінчуються першими",
              "Збережіть квиток у телефоні: мобільний інтернет нагорі ненадійний",
              "Якщо влада закриває стежку, бронь переносять або повертають гроші; при особистій зміні планів — ні",
            ],
          },
          {
            heading: "Як дістатися до старту й назад",
            paragraphs: [
              "Похід закінчується в Ашада-ду-Тейшейра, а орендована машина лишається на Піку-ду-Арейру — приблизно година їзди гірськими дорогами. Проблему вирішують таксі, заздалегідь замовленим до фінішу, двома машинами або водієм, який висаджує на старті й зустрічає на фініші.",
            ],
          },
          {
            heading: "Що взяти з собою",
            paragraphs: [
              "На світанку на вершині може бути близько нуля й сильний вітер, а за годину на хребті пече сонце. Візьміть теплі шари одягу, вітрівку, воду та їжу на весь день, крем від сонця й ліхтарик для тунелів. У туман чи дощ на хребті неприємно й слизько — краще перенести дату.",
            ],
          },
          {
            heading: "PR1 з Павлом",
            paragraphs: [
              "На турі «Піку-ду-Арейру — Піку-Руйву» Павло забирає вас із готелю, привозить на старт до вашого слота й чекає в Ашада-ду-Тейшейра — правило руху в один бік перестає бути проблемою. Близько 8 годин, 320 € за машину до 4 гостей; квиток на стежку кожен гість купує сам на SIMplifica, Павло підкаже, який слот брати. Якщо хочете лише світанок на оглядовому майданчику без довгого походу, обирайте тур «Світанок на Піку-ду-Арейру».",
            ],
          },
        ],
        cta: "Хочете пройти PR1 і не думати про дорогу назад? Напишіть дати — Павло перевірить статус стежки й запропонує слот.",
      },
      ru: {
        title: "PR1 Пику-ду-Арейру — Пику-Руйву: билеты, бронирование и как пройти тропу",
        seoTitle: "PR1 Пику-ду-Арейру — Пику-Руйву: билеты, бронь, движение в одну сторону",
        description:
          "Открыта ли PR1, сколько стоит билет, как забронировать время на SIMplifica, сколько идти и как вернуться из Ашада-ду-Тейшейра.",
        lead: "Тропа PR1 Vereda do Areeiro снова открыта, но работает по-новому: платный билет с 30-минутным слотом входа и движение только в одну сторону — от Пику-ду-Арейру к Пику-Руйву. Самое сложное теперь не хребет, а вернуться к машине.",
        sections: [
          {
            heading: "Открыта ли PR1?",
            paragraphs: [
              "Да. Тропу закрыли после пожара 2024 года, весной 2026 года открыли только по выходным, а с 26 июня 2026 года она открыта ежедневно. При работах или непогоде её по-прежнему закрывают на несколько дней — проверяйте статус накануне на сайте IFCN или Visit Madeira.",
            ],
          },
          {
            heading: "Движение в одну сторону",
            paragraphs: [
              "Идти можно только от Пику-ду-Арейру (1818 м) к Пику-Руйву (1862 м), высшей точке Мадейры. Возвращаться тем же путём запрещено. От Пику-Руйву спускаются по тропе PR1.2 к стоянке Ашада-ду-Тейшейра над Сантаной — поход заканчивается с другой стороны гор.",
            ],
            list: [
              "Пику-ду-Арейру → Пику-Руйву: около 7 км",
              "Со спуском к Ашада-ду-Тейшейра: около 9,4 км, 3–5 часов ходьбы",
              "Каменные лестницы, тоннели в скале и открытые участки хребта: нужны хорошая обувь и отсутствие страха высоты",
            ],
          },
          {
            heading: "Сколько стоит билет",
            paragraphs: [
              "В 2026 году PR1 стоит 10,50 € с человека для самостоятельных туристов. Дети до 12 лет не платят, но их нужно зарегистрировать. С 1 апреля 2027 года полная PR1 подорожает до 18 €. Цены на другие тропы — в нашей статье о сборах за тропы Мадейры.",
            ],
          },
          {
            heading: "Как забронировать на SIMplifica",
            paragraphs: [
              "Билеты продаются только онлайн на портале SIMplifica регионального правительства. Выбираете тропу, дату и 30-минутный слот входа, добавляете всех участников и платите картой. Начать нужно в пределах своего слота. Проход по классифицированной тропе без бронирования — нарушение, за него можно получить штраф.",
            ],
            list: [
              "Бронируйте за несколько дней: слоты на рассвете и в выходные заканчиваются первыми",
              "Сохраните билет в телефоне: мобильный интернет наверху ненадёжен",
              "Если власти закрывают тропу, бронь переносят или возвращают деньги; при личной смене планов — нет",
            ],
          },
          {
            heading: "Как добраться до старта и обратно",
            paragraphs: [
              "Поход заканчивается в Ашада-ду-Тейшейра, а арендованная машина остаётся на Пику-ду-Арейру — примерно час езды по горным дорогам. Проблему решают такси, заранее заказанным к финишу, двумя машинами или водителем, который высаживает на старте и встречает на финише.",
            ],
          },
          {
            heading: "Что взять с собой",
            paragraphs: [
              "На рассвете на вершине может быть около нуля и сильный ветер, а через час на хребте палит солнце. Возьмите тёплые слои одежды, ветровку, воду и еду на весь день, крем от солнца и фонарик для тоннелей. В туман или дождь на хребте неприятно и скользко — лучше перенести дату.",
            ],
          },
          {
            heading: "PR1 с Павлом",
            paragraphs: [
              "На туре «Пику-ду-Арейру — Пику-Руйву» Павел забирает вас из отеля, привозит на старт к вашему слоту и ждёт в Ашада-ду-Тейшейра — правило движения в одну сторону перестаёт быть проблемой. Около 8 часов, 320 € за машину до 4 гостей; билет на тропу каждый гость покупает сам на SIMplifica, Павел подскажет, какой слот брать. Если хотите только рассвет на смотровой площадке без долгого похода, выбирайте тур «Рассвет на Пику-ду-Арейру».",
            ],
          },
        ],
        cta: "Хотите пройти PR1 и не думать о дороге назад? Напишите даты — Павел проверит статус тропы и предложит слот.",
      },
    },
  },
  {
    slug: "private-guide-vs-bus-tour-vs-rental-car",
    updated: "2026-12-10",
    imageId: "vw-t-cross",
    relatedTours: ["family-west", "whole-island", "east-north"],
    sources: [
      {
        label: "Civitatis — West Madeira bus tour",
        url: "https://www.civitatis.com/en/funchal/west-madeira-tour/",
      },
      {
        label: "Musement / TUI — Full-day Madeira Island West tour with a stop in Porto Moniz",
        url: "https://www.musement.com/us/madeira/tagesausflug-durch-den-westen-der-insel-madeira-mit-einem-zwischenstopp-in-porto-moniz-424206/",
      },
      {
        label: "Madeira Seekers — West Island full-day shared tour",
        url: "https://www.ebookers.fi/things-to-do/a.a5207867.activity-details",
      },
      {
        label: "Beyond Madeira — Car rental guide 2026",
        url: "https://beyondmadeira.com/car-rental-guide-2026",
      },
      {
        label: "Beyond Madeira — 12 practical tips for renting a car in 2026",
        url: "https://beyondmadeira.com/?p=29604",
      },
    ],
    copy: {
      en: {
        title: "Bus tour, rental car or private guide on Madeira: an honest comparison",
        seoTitle: "Madeira: Bus Tour vs Rental Car vs Private Guide — Honest Comparison",
        description:
          "What a group bus tour, a rental car and a private guide really cost on Madeira, what the hidden costs and risks are, and which option suits whom.",
        lead: "There are three ways to see Madeira in a day: a group bus tour, a rental car or a private guide with a car. Each has a real price and real limits. Here is an honest comparison from a guide who drives these roads every week, including the cases where a guide is not the best choice.",
        sections: [
          {
            heading: "Short answer",
            paragraphs: [],
            list: [
              "Travelling alone or as a couple on a tight budget: a group bus tour is the cheapest way to see the main sights",
              "Confident driver, several days, happy to plan everything yourself: a rental car with full insurance",
              "Group of 3–4, children, older parents, cruise stop or first time on the island: a private guide costs about the same per person as a bus tour and removes the stress",
            ],
          },
          {
            heading: "Group bus tour: pros and cons",
            paragraphs: [
              "A full-day bus tour to the west of the island starts at about €36–60 per person. The price is low because the bus is shared by dozens of people, and that also explains the limits.",
            ],
            list: [
              "Pro: the lowest price for one or two people",
              "Pro: you do not drive and do not plan",
              "Con: a fixed route and timetable — 20–30 minutes at each stop, whatever the weather",
              "Con: big buses cannot use narrow mountain roads, so many viewpoints and villages are out of reach",
              "Con: pick-ups outside Funchal often cost €10–20 extra per person, and collecting everyone takes up to an hour",
              "Con: the guide talks to the whole bus; there is little room for questions or for your own interests",
            ],
          },
          {
            heading: "Rental car: pros and cons",
            paragraphs: [
              "A rental car gives freedom, and for experienced drivers on a long stay it is a good option. But the daily price on the booking site is not the full cost.",
            ],
            list: [
              "Pro: freedom over the route, the timing and the number of days",
              "Con: the basic insurance usually leaves an excess of €800–1,500 — a scratch in a tight car park or on a stone wall can cost that much",
              "Con: the company blocks a deposit on your card, often several hundred euros, until the car is returned",
              "Con: gradients of 15–20%, hairpins and single-lane village streets; a weak car struggles uphill, and hill starts are stressful in a manual",
              "Con: popular viewpoints have small car parks that fill early; fog in the mountains appears within minutes",
              "Con: the driver watches the road, not the views, and has to plan, navigate and keep to trail time slots",
            ],
          },
          {
            heading: "Private guide: pros and cons",
            paragraphs: [
              "With a private guide you pay for the car, not per seat: the price is the same for one guest or four.",
            ],
            list: [
              "Pro: only your group in the car; pick-up from any hotel or from the cruise port",
              "Pro: the route is adjusted to the weather on the day — if the north is in cloud, we go where the sun is",
              "Pro: narrow roads to viewpoints and villages that buses do not reach; no time wasted parking",
              "Pro: your pace — stops for photos, children, a coffee or a swim when you want them",
              "Pro: a local who answers your questions, books trail slots and knows where to eat",
              "Con: for one or two people it costs more than a seat on a bus",
              "Con: it needs booking in advance; in high season dates fill up",
            ],
          },
          {
            heading: "What a day in the west costs for four people",
            paragraphs: [
              "Example: a full day with Cabo Girão, Porto Moniz and Seixal for a family of four staying outside central Funchal.",
            ],
            list: [
              "Group bus tour: 4 × €36–60 = €144–240, plus pick-up of €10–20 per person outside Funchal — up to about €320",
              "Rental car: the daily rate plus full insurance and fuel, a deposit blocked on the card, and the risk of an excess if something happens",
              "Pavel’s private tour to Porto Moniz and Seixal: €320 per car for up to 4 guests, hotel pick-up included, no prepayment",
            ],
          },
          {
            heading: "Safety and nerves",
            paragraphs: [
              "Most roads on Madeira are good, but the island is steep everywhere. On mountain roads you meet buses on bends, fog appears in minutes, and in winter the summit road can be icy at dawn. A local driver knows which road to take in which weather and where to stop safely. For many families this calm is the main reason to choose a guide.",
            ],
          },
          {
            heading: "How to choose",
            paragraphs: [
              "Count the people in your group and divide the price of a private tour by them; compare it with a bus seat plus pick-up. If the difference is small, choose the format where you control the pace. If you only have one or two days, do not spend them learning the roads. If you love driving and have a week, rent a car with full insurance and book a guide for the hardest day — the sunrise on Pico do Areeiro or the one-way PR1 hike.",
            ],
          },
        ],
        cta: "Send your dates and the number of guests — Pavel will suggest a route for the weather and give an exact price per car.",
      },
      de: {
        title: "Busausflug, Mietwagen oder privater Guide auf Madeira: ein ehrlicher Vergleich",
        seoTitle: "Madeira: Busausflug vs. Mietwagen vs. privater Guide – ehrlicher Vergleich",
        description:
          "Was ein Gruppen-Busausflug, ein Mietwagen und ein privater Guide auf Madeira wirklich kosten, welche versteckten Kosten und Risiken es gibt und was zu wem passt.",
        lead: "Es gibt drei Wege, Madeira an einem Tag zu sehen: Gruppen-Busausflug, Mietwagen oder privater Guide mit Auto. Jeder hat einen echten Preis und echte Grenzen. Hier ein ehrlicher Vergleich von einem Guide, der diese Straßen jede Woche fährt – auch mit den Fällen, in denen ein Guide nicht die beste Wahl ist.",
        sections: [
          {
            heading: "Kurze Antwort",
            paragraphs: [],
            list: [
              "Allein oder zu zweit mit knappem Budget: Ein Gruppen-Busausflug ist der günstigste Weg zu den Hauptsehenswürdigkeiten",
              "Sichere Fahrer mit mehreren Tagen, die alles selbst planen: Mietwagen mit Vollkasko",
              "Gruppe von 3–4, Kinder, ältere Eltern, Kreuzfahrtstopp oder erster Besuch: Ein privater Guide kostet pro Person etwa so viel wie ein Busausflug und nimmt den Stress",
            ],
          },
          {
            heading: "Gruppen-Busausflug: Vor- und Nachteile",
            paragraphs: [
              "Ein ganztägiger Busausflug in den Westen der Insel beginnt bei etwa 36–60 € pro Person. Der Preis ist niedrig, weil sich Dutzende Menschen den Bus teilen – das erklärt auch die Grenzen.",
            ],
            list: [
              "Vorteil: der niedrigste Preis für eine oder zwei Personen",
              "Vorteil: Sie fahren nicht und planen nicht",
              "Nachteil: feste Route und Zeitplan – 20–30 Minuten pro Halt, egal bei welchem Wetter",
              "Nachteil: Große Busse kommen nicht auf schmale Bergstraßen, viele Aussichtspunkte und Dörfer bleiben unerreichbar",
              "Nachteil: Abholung außerhalb von Funchal kostet oft 10–20 € extra pro Person, und das Einsammeln aller Gäste dauert bis zu einer Stunde",
              "Nachteil: Der Guide spricht zum ganzen Bus; für Fragen und eigene Interessen bleibt wenig Raum",
            ],
          },
          {
            heading: "Mietwagen: Vor- und Nachteile",
            paragraphs: [
              "Ein Mietwagen bietet Freiheit und ist für erfahrene Fahrer bei längerem Aufenthalt eine gute Option. Doch der Tagespreis auf der Buchungsseite ist nicht der volle Preis.",
            ],
            list: [
              "Vorteil: Freiheit bei Route, Zeit und Anzahl der Tage",
              "Nachteil: Die Basisversicherung lässt meist eine Selbstbeteiligung von 800–1.500 € – ein Kratzer auf einem engen Parkplatz oder an einer Steinmauer kann so viel kosten",
              "Nachteil: Die Firma blockiert eine Kaution auf Ihrer Karte, oft mehrere hundert Euro, bis zur Rückgabe",
              "Nachteil: Steigungen von 15–20 %, Haarnadelkurven und einspurige Dorfstraßen; ein schwacher Wagen kämpft bergauf, Anfahren am Berg mit Schaltung ist Stress",
              "Nachteil: Beliebte Aussichtspunkte haben kleine Parkplätze, die früh voll sind; Nebel in den Bergen kommt binnen Minuten",
              "Nachteil: Der Fahrer sieht die Straße, nicht die Aussicht, und muss planen, navigieren und Zeitfenster für Wanderwege einhalten",
            ],
          },
          {
            heading: "Privater Guide: Vor- und Nachteile",
            paragraphs: [
              "Beim privaten Guide zahlen Sie für das Auto, nicht pro Platz: Der Preis ist für einen Gast so hoch wie für vier.",
            ],
            list: [
              "Vorteil: nur Ihre Gruppe im Auto; Abholung an jedem Hotel oder am Kreuzfahrthafen",
              "Vorteil: Die Route richtet sich nach dem Wetter des Tages – liegt der Norden in Wolken, fahren wir dorthin, wo die Sonne scheint",
              "Vorteil: schmale Straßen zu Aussichtspunkten und Dörfern, die Busse nicht erreichen; keine Zeit fürs Parken verloren",
              "Vorteil: Ihr Tempo – Stopps für Fotos, Kinder, Kaffee oder Baden, wann Sie möchten",
              "Vorteil: ein Ortskundiger, der Fragen beantwortet, Zeitfenster für Wanderwege bucht und weiß, wo man gut isst; die Tour findet auf Englisch statt",
              "Nachteil: Für eine oder zwei Personen kostet es mehr als ein Platz im Bus",
              "Nachteil: Man muss vorab buchen; in der Hochsaison sind Termine schnell weg",
            ],
          },
          {
            heading: "Was ein Tag im Westen für vier Personen kostet",
            paragraphs: [
              "Beispiel: ein ganzer Tag mit Cabo Girão, Porto Moniz und Seixal für eine vierköpfige Familie, die außerhalb des Zentrums von Funchal wohnt.",
            ],
            list: [
              "Gruppen-Busausflug: 4 × 36–60 € = 144–240 €, plus Abholung außerhalb von Funchal für 10–20 € pro Person – bis etwa 320 €",
              "Mietwagen: Tagespreis plus Vollkasko und Benzin, eine auf der Karte blockierte Kaution und das Risiko der Selbstbeteiligung, falls etwas passiert",
              "Pavels private Tour nach Porto Moniz und Seixal: 320 € pro Auto für bis zu 4 Gäste, Abholung am Hotel inklusive, keine Vorauszahlung",
            ],
          },
          {
            heading: "Sicherheit und Nerven",
            paragraphs: [
              "Die meisten Straßen Madeiras sind gut, aber die Insel ist überall steil. Auf Bergstraßen begegnet man Bussen in Kurven, Nebel kommt binnen Minuten, und im Winter kann die Gipfelstraße bei Sonnenaufgang glatt sein. Ein ortskundiger Fahrer weiß, welche Straße bei welchem Wetter sinnvoll ist und wo man sicher hält. Für viele Familien ist diese Ruhe der Hauptgrund für einen Guide.",
            ],
          },
          {
            heading: "So entscheiden Sie",
            paragraphs: [
              "Zählen Sie die Personen Ihrer Gruppe und teilen Sie den Preis einer privaten Tour durch sie; vergleichen Sie das mit einem Busplatz plus Abholung. Ist der Unterschied klein, wählen Sie das Format, bei dem Sie das Tempo bestimmen. Haben Sie nur ein oder zwei Tage, verbringen Sie sie nicht damit, die Straßen kennenzulernen. Fahren Sie gern und haben eine Woche, mieten Sie ein Auto mit Vollkasko und buchen Sie einen Guide für den schwierigsten Tag – den Sonnenaufgang am Pico do Areeiro oder die Einbahn-Wanderung PR1.",
            ],
          },
        ],
        cta: "Schicken Sie Ihre Daten und die Zahl der Gäste – Pavel schlägt eine Route passend zum Wetter vor und nennt einen genauen Preis pro Auto.",
      },
      fr: {
        title:
          "Excursion en bus, voiture de location ou guide privé à Madère : une comparaison honnête",
        seoTitle: "Madère : bus, voiture de location ou guide privé — comparaison honnête",
        description:
          "Ce que coûtent vraiment une excursion en bus, une voiture de location et un guide privé à Madère, les coûts cachés et les risques, et quelle option convient à qui.",
        lead: "Il y a trois façons de voir Madère en une journée : une excursion en bus de groupe, une voiture de location ou un guide privé avec voiture. Chacune a un vrai prix et de vraies limites. Voici une comparaison honnête par un guide qui roule sur ces routes chaque semaine, y compris les cas où un guide n’est pas le meilleur choix.",
        sections: [
          {
            heading: "Réponse courte",
            paragraphs: [],
            list: [
              "Seul ou à deux avec un petit budget : l’excursion en bus de groupe est la façon la moins chère de voir l’essentiel",
              "Conducteur à l’aise, plusieurs jours, envie de tout organiser soi-même : une voiture de location avec assurance tous risques",
              "Groupe de 3–4, enfants, parents âgés, escale de croisière ou premier séjour : un guide privé coûte par personne à peu près autant qu’un bus et enlève le stress",
            ],
          },
          {
            heading: "Excursion en bus : pour et contre",
            paragraphs: [
              "Une excursion en bus d’une journée dans l’ouest de l’île commence vers 36–60 € par personne. Le prix est bas parce que des dizaines de personnes partagent le bus, et cela explique aussi ses limites.",
            ],
            list: [
              "Pour : le prix le plus bas pour une ou deux personnes",
              "Pour : vous ne conduisez pas et n’organisez rien",
              "Contre : itinéraire et horaires fixes — 20 à 30 minutes par arrêt, quel que soit le temps",
              "Contre : les grands bus ne passent pas sur les routes de montagne étroites, beaucoup de belvédères et de villages restent hors de portée",
              "Contre : la prise en charge hors de Funchal coûte souvent 10–20 € de plus par personne, et ramasser tout le monde prend jusqu’à une heure",
              "Contre : le guide parle à tout le bus ; peu de place pour vos questions et vos envies",
            ],
          },
          {
            heading: "Voiture de location : pour et contre",
            paragraphs: [
              "Une voiture de location donne de la liberté et convient bien aux conducteurs expérimentés pour un long séjour. Mais le prix journalier affiché n’est pas le coût total.",
            ],
            list: [
              "Pour : liberté d’itinéraire, d’horaires et de nombre de jours",
              "Contre : l’assurance de base laisse en général une franchise de 800 à 1 500 € — une rayure sur un parking étroit ou contre un muret peut coûter autant",
              "Contre : le loueur bloque une caution sur votre carte, souvent plusieurs centaines d’euros, jusqu’au retour",
              "Contre : pentes de 15 à 20 %, épingles et rues de village à voie unique ; une petite motorisation peine en montée, et démarrer en côte en boîte manuelle est stressant",
              "Contre : les belvédères connus ont de petits parkings vite pleins ; le brouillard en montagne arrive en quelques minutes",
              "Contre : le conducteur regarde la route, pas le paysage, et doit planifier, naviguer et respecter les créneaux des sentiers",
            ],
          },
          {
            heading: "Guide privé : pour et contre",
            paragraphs: [
              "Avec un guide privé, vous payez la voiture, pas la place : le prix est le même pour une personne ou pour quatre.",
            ],
            list: [
              "Pour : seulement votre groupe dans la voiture ; prise en charge à n’importe quel hôtel ou au port de croisière",
              "Pour : l’itinéraire suit la météo du jour — si le nord est dans les nuages, on va là où il fait beau",
              "Pour : des routes étroites vers des belvédères et villages inaccessibles aux bus ; pas de temps perdu à se garer",
              "Pour : votre rythme — arrêts photo, pauses pour les enfants, café ou baignade quand vous le souhaitez",
              "Pour : un habitant qui répond à vos questions, réserve les créneaux des sentiers et sait où bien manger ; l’excursion se déroule en anglais",
              "Contre : pour une ou deux personnes, c’est plus cher qu’une place dans un bus",
              "Contre : il faut réserver à l’avance ; en haute saison, les dates partent vite",
            ],
          },
          {
            heading: "Combien coûte une journée dans l’ouest pour quatre",
            paragraphs: [
              "Exemple : une journée avec Cabo Girão, Porto Moniz et Seixal pour une famille de quatre logée hors du centre de Funchal.",
            ],
            list: [
              "Excursion en bus : 4 × 36–60 € = 144–240 €, plus 10–20 € par personne de prise en charge hors de Funchal — jusqu’à environ 320 €",
              "Voiture de location : le tarif du jour plus l’assurance tous risques et l’essence, une caution bloquée sur la carte et le risque de franchise en cas de problème",
              "Excursion privée de Pavel à Porto Moniz et Seixal : 320 € par voiture jusqu’à 4 personnes, prise en charge à l’hôtel incluse, sans prépaiement",
            ],
          },
          {
            heading: "Sécurité et nerfs",
            paragraphs: [
              "La plupart des routes de Madère sont bonnes, mais l’île est raide partout. Sur les routes de montagne, on croise des bus dans les virages, le brouillard tombe en quelques minutes, et en hiver la route des sommets peut être glissante à l’aube. Un conducteur local sait quelle route prendre selon le temps et où s’arrêter en sécurité. Pour beaucoup de familles, ce calme est la raison principale de choisir un guide.",
            ],
          },
          {
            heading: "Comment choisir",
            paragraphs: [
              "Comptez les personnes de votre groupe et divisez le prix d’une excursion privée par ce nombre ; comparez avec une place de bus plus la prise en charge. Si l’écart est faible, choisissez la formule où vous maîtrisez le rythme. Si vous n’avez qu’un ou deux jours, ne les passez pas à apprendre les routes. Si vous aimez conduire et avez une semaine, louez une voiture avec assurance tous risques et réservez un guide pour la journée la plus difficile — le lever du soleil au Pico do Areeiro ou la randonnée à sens unique PR1.",
            ],
          },
        ],
        cta: "Envoyez vos dates et le nombre de personnes : Pavel proposera un itinéraire adapté à la météo et un prix exact par voiture.",
      },
      be: {
        title:
          "Аўтобусная экскурсія, арэнда машыны ці асабісты гід на Мадэйры: сумленнае параўнанне",
        seoTitle: "Мадэйра: аўтобус, арэнда машыны ці асабісты гід — сумленнае параўнанне",
        description:
          "Колькі насамрэч каштуюць групавая аўтобусная экскурсія, арэнда машыны і асабісты гід на Мадэйры, якія схаваныя выдаткі і рызыкі і што каму падыходзіць.",
        lead: "Ёсць тры спосабы ўбачыць Мадэйру за дзень: групавая аўтобусная экскурсія, арэндаваная машына або асабісты гід з машынай. У кожнага ёсць рэальная цана і рэальныя абмежаванні. Вось сумленнае параўнанне ад гіда, які ездзіць па гэтых дарогах кожны тыдзень, — у тым ліку з выпадкамі, калі гід не лепшы выбар.",
        sections: [
          {
            heading: "Кароткі адказ",
            paragraphs: [],
            list: [
              "Адзін ці ўдваіх з сціплым бюджэтам: групавая аўтобусная экскурсія — самы танны спосаб убачыць галоўнае",
              "Упэўнены вадзіцель, некалькі дзён, гатовы ўсё планаваць сам: арэнда машыны з поўнай страхоўкай",
              "Група з 3–4 чалавек, дзеці, пажылыя бацькі, стаянка круізнага лайнера ці першы прыезд: асабісты гід каштуе на чалавека прыкладна як аўтобус і здымае стрэс",
            ],
          },
          {
            heading: "Аўтобусная экскурсія: плюсы і мінусы",
            paragraphs: [
              "Аўтобусная экскурсія на дзень па захадзе выспы каштуе прыкладна ад 36–60 € з чалавека. Цана нізкая, бо аўтобус дзеляць дзясяткі людзей, — гэтым жа тлумачацца і абмежаванні.",
            ],
            list: [
              "Плюс: самая нізкая цана для аднаго ці двух чалавек",
              "Плюс: не трэба кіраваць і планаваць",
              "Мінус: фіксаваны маршрут і расклад — 20–30 хвілін на кожнай кропцы, якім бы ні было надвор’е",
              "Мінус: вялікія аўтобусы не праязджаюць па вузкіх горных дарогах, многія аглядныя пляцоўкі і вёскі недаступныя",
              "Мінус: збор па-за Фуншалам часта каштуе дадаткова 10–20 € з чалавека, а аб’езд усіх гатэляў займае да гадзіны",
              "Мінус: гід звяртаецца да ўсяго аўтобуса; для пытанняў і вашых інтарэсаў месца мала",
            ],
          },
          {
            heading: "Арэнда машыны: плюсы і мінусы",
            paragraphs: [
              "Арэнда дае свабоду і для вопытных вадзіцеляў на доўгі адпачынак — добры варыянт. Але цана за дзень на сайце браніравання — не ўся цана.",
            ],
            list: [
              "Плюс: свабода ў маршруце, часе і колькасці дзён",
              "Мінус: базавая страхоўка звычайна пакідае франшызу 800–1500 € — драпіна на цеснай стаянцы ці аб каменную сценку можа каштаваць столькі ж",
              "Мінус: кампанія блакуе на картцы дэпазіт, часта некалькі сотняў еўра, да вяртання машыны",
              "Мінус: ухілы 15–20 %, серпанціны і вузкія вясковыя вуліцы ў адну паласу; слабая машына цяжка ідзе ўгору, а старт на ўздыме з механікай — стрэс",
              "Мінус: на папулярных аглядных пляцоўках маленькія стаянкі, якія рана запаўняюцца; туман у гарах з’яўляецца за некалькі хвілін",
              "Мінус: вадзіцель глядзіць на дарогу, а не на краявіды, і павінен планаваць, шукаць дарогу і трапляць у слоты на сцежкі",
            ],
          },
          {
            heading: "Асабісты гід: плюсы і мінусы",
            paragraphs: [
              "З асабістым гідам вы плаціце за машыну, а не за месца: цана аднолькавая для аднаго госця і для чатырох.",
            ],
            list: [
              "Плюс: у машыне толькі ваша група; забор з любога гатэля або з круізнага порта",
              "Плюс: маршрут падладжваецца пад надвор’е дня — калі поўнач у хмарах, едзем туды, дзе сонца",
              "Плюс: вузкія дарогі да аглядных пляцовак і вёсак, куды не дабяруцца аўтобусы; ніякага часу на пошук паркоўкі",
              "Плюс: ваш тэмп — прыпынкі для фота, дзяцей, кавы ці купання, калі хочаце",
              "Плюс: мясцовы чалавек, які адказвае на пытанні, браніруе слоты на сцежкі і ведае, дзе смачна паесці",
              "Мінус: для аднаго ці двух чалавек гэта даражэй за месца ў аўтобусе",
              "Мінус: трэба браніраваць загадзя; у высокі сезон даты хутка заканчваюцца",
            ],
          },
          {
            heading: "Колькі каштуе дзень на захадзе для чатырох",
            paragraphs: [
              "Прыклад: увесь дзень з Кабу-Жыран, Порту-Монішам і Сейшалам для сям’і з чатырох чалавек, якая жыве не ў цэнтры Фуншала.",
            ],
            list: [
              "Аўтобусная экскурсія: 4 × 36–60 € = 144–240 €, плюс збор па-за Фуншалам па 10–20 € з чалавека — да прыкладна 320 €",
              "Арэнда машыны: цана дня плюс поўная страхоўка і паліва, заблакаваны на картцы дэпазіт і рызыка франшызы, калі нешта здарыцца",
              "Асабісты тур Паўла ў Порту-Моніш і Сейшал: 320 € за машыну да 4 гасцей, забор з гатэля ўключаны, без перадаплаты",
            ],
          },
          {
            heading: "Бяспека і нервы",
            paragraphs: [
              "Большасць дарог на Мадэйры добрыя, але выспа стромкая ўсюды. На горных дарогах сустракаеш аўтобусы на паваротах, туман з’яўляецца за хвіліны, а зімой дарога да вяршынь на світанку можа быць слізкай. Мясцовы вадзіцель ведае, якой дарогай ехаць у якое надвор’е і дзе бяспечна спыніцца. Для многіх сем’яў менавіта гэты спакой — галоўная прычына выбраць гіда.",
            ],
          },
          {
            heading: "Як выбраць",
            paragraphs: [
              "Палічыце, колькі вас, і падзяліце цану асабістага тура на гэтую лічбу; параўнайце з месцам у аўтобусе плюс збор. Калі розніца невялікая, выбірайце фармат, дзе тэмп кіруеце вы. Калі ў вас адзін-два дні, не марнуйце іх на вывучэнне дарог. Калі любіце кіраваць і маеце тыдзень, бярыце машыну з поўнай страхоўкай, а гіда — на самы складаны дзень: світанак на Піку-ду-Арейру або паход PR1 у адзін бок.",
            ],
          },
        ],
        cta: "Напішыце даты і колькасць гасцей — Павел прапануе маршрут пад надвор’е і назаве дакладную цану за машыну.",
      },
      uk: {
        title: "Автобусна екскурсія, оренда авто чи персональний гід на Мадейрі: чесне порівняння",
        seoTitle: "Мадейра: автобус, оренда авто чи персональний гід — чесне порівняння",
        description:
          "Скільки насправді коштують групова автобусна екскурсія, оренда авто й персональний гід на Мадейрі, які приховані витрати й ризики та що кому підходить.",
        lead: "Є три способи побачити Мадейру за день: групова автобусна екскурсія, орендоване авто або персональний гід з машиною. У кожного є реальна ціна й реальні обмеження. Ось чесне порівняння від гіда, який їздить цими дорогами щотижня, — зокрема з випадками, коли гід не найкращий вибір.",
        sections: [
          {
            heading: "Коротка відповідь",
            paragraphs: [],
            list: [
              "Сам або вдвох зі скромним бюджетом: групова автобусна екскурсія — найдешевший спосіб побачити головне",
              "Впевнений водій, кілька днів, готовий усе планувати сам: оренда авто з повною страховкою",
              "Група з 3–4 людей, діти, літні батьки, стоянка круїзного лайнера чи перший приїзд: персональний гід коштує на людину приблизно як автобус і знімає стрес",
            ],
          },
          {
            heading: "Автобусна екскурсія: плюси й мінуси",
            paragraphs: [
              "Автобусна екскурсія на день заходом острова коштує приблизно від 36–60 € з людини. Ціна низька, бо автобус ділять десятки людей, — цим же пояснюються й обмеження.",
            ],
            list: [
              "Плюс: найнижча ціна для однієї чи двох людей",
              "Плюс: не треба кермувати й планувати",
              "Мінус: фіксований маршрут і розклад — 20–30 хвилин на кожній точці, хоч яка погода",
              "Мінус: великі автобуси не проїжджають вузькими гірськими дорогами, багато оглядових майданчиків і сіл недоступні",
              "Мінус: збір за межами Фуншала часто коштує додатково 10–20 € з людини, а об’їзд усіх готелів триває до години",
              "Мінус: гід звертається до всього автобуса; для запитань і ваших інтересів місця мало",
            ],
          },
          {
            heading: "Оренда авто: плюси й мінуси",
            paragraphs: [
              "Оренда дає свободу, і для досвідчених водіїв на довгий відпочинок це добрий варіант. Але ціна за день на сайті бронювання — не вся ціна.",
            ],
            list: [
              "Плюс: свобода в маршруті, часі й кількості днів",
              "Мінус: базова страховка зазвичай лишає франшизу 800–1500 € — подряпина на тісній стоянці чи об кам’яну стінку може коштувати стільки ж",
              "Мінус: компанія блокує на картці депозит, часто кілька сотень євро, до повернення авто",
              "Мінус: ухили 15–20 %, серпантини й вузькі сільські вулиці в одну смугу; слабке авто важко йде вгору, а старт на підйомі з механікою — стрес",
              "Мінус: на популярних оглядових майданчиках маленькі стоянки, що рано заповнюються; туман у горах з’являється за кілька хвилин",
              "Мінус: водій дивиться на дорогу, а не на краєвиди, і мусить планувати, шукати дорогу й встигати в слоти на стежки",
            ],
          },
          {
            heading: "Персональний гід: плюси й мінуси",
            paragraphs: [
              "З персональним гідом ви платите за машину, а не за місце: ціна однакова для одного гостя й для чотирьох.",
            ],
            list: [
              "Плюс: у машині лише ваша група; забір з будь-якого готелю або з круїзного порту",
              "Плюс: маршрут підлаштовується під погоду дня — якщо північ у хмарах, їдемо туди, де сонце",
              "Плюс: вузькі дороги до оглядових майданчиків і сіл, куди не дістануться автобуси; жодного часу на пошук паркування",
              "Плюс: ваш темп — зупинки для фото, дітей, кави чи купання, коли хочете",
              "Плюс: місцевий, який відповідає на запитання, бронює слоти на стежки й знає, де смачно поїсти",
              "Мінус: для однієї чи двох людей це дорожче за місце в автобусі",
              "Мінус: треба бронювати заздалегідь; у високий сезон дати швидко закінчуються",
            ],
          },
          {
            heading: "Скільки коштує день на заході для чотирьох",
            paragraphs: [
              "Приклад: цілий день із Кабу-Жиран, Порту-Монішем і Сейшалом для родини з чотирьох людей, яка живе не в центрі Фуншала.",
            ],
            list: [
              "Автобусна екскурсія: 4 × 36–60 € = 144–240 €, плюс збір за межами Фуншала по 10–20 € з людини — до приблизно 320 €",
              "Оренда авто: ціна дня плюс повна страховка й пальне, заблокований на картці депозит і ризик франшизи, якщо щось станеться",
              "Персональний тур Павла в Порту-Моніш і Сейшал: 320 € за машину до 4 гостей, забір з готелю включено, без передоплати",
            ],
          },
          {
            heading: "Безпека й нерви",
            paragraphs: [
              "Більшість доріг на Мадейрі добрі, але острів крутий усюди. На гірських дорогах зустрічаєш автобуси на поворотах, туман з’являється за хвилини, а взимку дорога до вершин на світанку може бути слизькою. Місцевий водій знає, якою дорогою їхати в яку погоду й де безпечно зупинитися. Для багатьох родин саме цей спокій — головна причина обрати гіда.",
            ],
          },
          {
            heading: "Як обрати",
            paragraphs: [
              "Порахуйте, скільки вас, і поділіть ціну персонального туру на це число; порівняйте з місцем в автобусі плюс збір. Якщо різниця невелика, обирайте формат, де темп задаєте ви. Якщо у вас один-два дні, не витрачайте їх на вивчення доріг. Якщо любите кермувати й маєте тиждень, беріть авто з повною страховкою, а гіда — на найскладніший день: світанок на Піку-ду-Арейру або похід PR1 в один бік.",
            ],
          },
        ],
        cta: "Напишіть дати й кількість гостей — Павло запропонує маршрут під погоду й назве точну ціну за машину.",
      },
      ru: {
        title: "Автобусная экскурсия, аренда машины или личный гид на Мадейре: честное сравнение",
        seoTitle: "Мадейра: автобусный тур, аренда авто или личный гид — честное сравнение",
        description:
          "Сколько на самом деле стоят групповая автобусная экскурсия, аренда машины и личный гид на Мадейре, какие скрытые расходы и риски и что кому подходит.",
        lead: "Есть три способа увидеть Мадейру за день: групповая автобусная экскурсия, арендованная машина или личный гид с машиной. У каждого есть реальная цена и реальные ограничения. Вот честное сравнение от гида, который ездит по этим дорогам каждую неделю, — в том числе со случаями, когда гид не лучший выбор.",
        sections: [
          {
            heading: "Короткий ответ",
            paragraphs: [],
            list: [
              "Один или вдвоём со скромным бюджетом: групповая автобусная экскурсия — самый дешёвый способ увидеть главное",
              "Уверенный водитель, несколько дней, готовы всё планировать сами: аренда машины с полной страховкой",
              "Группа из 3–4 человек, дети, пожилые родители, стоянка круизного лайнера или первый приезд: личный гид стоит на человека примерно как автобус и снимает стресс",
            ],
          },
          {
            heading: "Автобусная экскурсия: плюсы и минусы",
            paragraphs: [
              "Автобусная экскурсия на день по западу острова стоит примерно от 36–60 € с человека. Цена низкая, потому что автобус делят десятки людей, — этим же объясняются и ограничения.",
            ],
            list: [
              "Плюс: самая низкая цена для одного или двух человек",
              "Плюс: не нужно рулить и планировать",
              "Минус: фиксированный маршрут и расписание — 20–30 минут на каждой точке, какой бы ни была погода",
              "Минус: большие автобусы не проезжают по узким горным дорогам, многие смотровые площадки и деревни недоступны",
              "Минус: сбор за пределами Фуншала часто стоит дополнительно 10–20 € с человека, а объезд всех отелей занимает до часа",
              "Минус: гид обращается ко всему автобусу; для вопросов и ваших интересов места мало",
            ],
          },
          {
            heading: "Аренда машины: плюсы и минусы",
            paragraphs: [
              "Аренда даёт свободу, и для опытных водителей на долгий отдых это хороший вариант. Но цена за день на сайте бронирования — не вся цена.",
            ],
            list: [
              "Плюс: свобода в маршруте, времени и количестве дней",
              "Минус: базовая страховка обычно оставляет франшизу 800–1500 € — царапина на тесной стоянке или о каменную стенку может стоить столько же",
              "Минус: компания блокирует на карте депозит, часто несколько сотен евро, до возврата машины",
              "Минус: уклоны 15–20 %, серпантины и узкие деревенские улицы в одну полосу; слабая машина тяжело идёт в гору, а старт на подъёме на механике — стресс",
              "Минус: на популярных смотровых площадках маленькие стоянки, которые рано заполняются; туман в горах появляется за несколько минут",
              "Минус: водитель смотрит на дорогу, а не на виды, и должен планировать, искать дорогу и попадать в слоты на тропы",
            ],
          },
          {
            heading: "Личный гид: плюсы и минусы",
            paragraphs: [
              "С личным гидом вы платите за машину, а не за место: цена одинакова для одного гостя и для четырёх.",
            ],
            list: [
              "Плюс: в машине только ваша группа; забор из любого отеля или из круизного порта",
              "Плюс: маршрут подстраивается под погоду дня — если север в облаках, едем туда, где солнце",
              "Плюс: узкие дороги к смотровым площадкам и деревням, куда не доберутся автобусы; никакого времени на поиск парковки",
              "Плюс: ваш темп — остановки для фото, детей, кофе или купания, когда хотите",
              "Плюс: местный житель, который отвечает на вопросы, бронирует слоты на тропы и знает, где вкусно поесть",
              "Минус: для одного или двух человек это дороже места в автобусе",
              "Минус: нужно бронировать заранее; в высокий сезон даты быстро заканчиваются",
            ],
          },
          {
            heading: "Сколько стоит день на западе для четверых",
            paragraphs: [
              "Пример: целый день с Кабу-Жиран, Порту-Монишем и Сейшалом для семьи из четырёх человек, которая живёт не в центре Фуншала.",
            ],
            list: [
              "Автобусная экскурсия: 4 × 36–60 € = 144–240 €, плюс сбор за пределами Фуншала по 10–20 € с человека — до примерно 320 €",
              "Аренда машины: цена дня плюс полная страховка и бензин, заблокированный на карте депозит и риск франшизы, если что-то случится",
              "Личный тур Павла в Порту-Мониш и Сейшал: 320 € за машину до 4 гостей, забор из отеля включён, без предоплаты",
            ],
          },
          {
            heading: "Безопасность и нервы",
            paragraphs: [
              "Большинство дорог на Мадейре хорошие, но остров крутой везде. На горных дорогах встречаешь автобусы на поворотах, туман появляется за минуты, а зимой дорога к вершинам на рассвете может быть скользкой. Местный водитель знает, какой дорогой ехать в какую погоду и где безопасно остановиться. Для многих семей именно это спокойствие — главная причина выбрать гида.",
            ],
          },
          {
            heading: "Как выбрать",
            paragraphs: [
              "Посчитайте, сколько вас, и разделите цену личного тура на это число; сравните с местом в автобусе плюс сбор. Если разница небольшая, выбирайте формат, где темп задаёте вы. Если у вас один-два дня, не тратьте их на изучение дорог. Если любите водить и у вас неделя, берите машину с полной страховкой, а гида — на самый сложный день: рассвет на Пику-ду-Арейру или поход PR1 в одну сторону.",
            ],
          },
        ],
        cta: "Напишите даты и количество гостей — Павел предложит маршрут под погоду и назовёт точную цену за машину.",
      },
    },
  },
  {
    slug: "madeira-without-a-car-bus-taxi-uber-bolt",
    updated: "2026-12-10",
    imageId: "home-coast",
    relatedTours: ["whole-island", "fanal", "sunrise"],
    sources: [
      {
        label: "SIGA — new route numbers from 9 March 2026",
        url: "https://siga.madeira.gov.pt/noticias/download/2181",
      },
      {
        label: "SIGA — FAQ about the regional bus network",
        url: "https://siga.madeira.gov.pt/public/faq",
      },
      {
        label: "Visit Madeira — Getting around Madeira",
        url: "https://visitmadeira.com/en/blog/visit-madeira/everything-you-need-to-know-about-getting-around-madeira/",
      },
      {
        label: "Times of Madeira — public transport fares",
        url: "https://timesofmadeira.com/public-transportation-in-madeira",
      },
      {
        label: "Yellow Bus Madeira — hop-on hop-off routes",
        url: "https://www.headout.com/hop-on-hop-off-tours-funchal-sc-1011~23529",
      },
      {
        label: "Welcome Pickups — Madeira taxi prices",
        url: "https://www.welcomepickups.com/madeira/taxi/",
      },
    ],
    copy: {
      en: {
        title: "Madeira without a car: buses, hop-on hop-off, taxi, Uber and Bolt",
        seoTitle: "Madeira Without a Car: Buses, Taxi, Uber & Bolt — 2026 Guide",
        description:
          "How Madeira’s buses work after the 2026 renumbering, what the open-top sightseeing buses offer, how taxis, Uber and Bolt work, and where each option stops working.",
        lead: "You can see a lot of Madeira without a car: the island has a regional bus network, open-top sightseeing buses in Funchal, metered taxis and the Uber and Bolt apps. Here is how each works, what it costs, and where it stops being practical — from someone who drives the island every day.",
        sections: [
          {
            heading: "Short answer",
            paragraphs: [],
            list: [
              "Funchal, Câmara de Lobos, Cabo Girão and the south coast: buses and the sightseeing bus are enough",
              "Short rides in and around Funchal and the airport: taxi, Uber or Bolt",
              "Pico do Areeiro at sunrise, Fanal, the north coast and several places in one day: buses do not get there in time, and taxis become expensive — this is where a private day with a driver makes sense",
            ],
          },
          {
            heading: "Public buses: how the network works",
            paragraphs: [
              "Today the island’s buses run under one brand, SIGA, with three operators: Horários do Funchal for the city and the central mountains, SIGA Rodoeste for the west and the north-west coast, and CAM for the east and the airport. A single ride costs about €1.95 within one municipality and €2.60 between municipalities; the airport bus has its own fare.",
              "Buses are the cheapest way to travel, and the coastal routes are beautiful: the road from Funchal to Ribeira Brava and on to the west runs above the ocean.",
            ],
            list: [
              "Funchal → Câmara de Lobos: frequent buses, about 20 minutes",
              "Funchal → Machico and the east: regular service, about 45 minutes",
              "Funchal → Santana: about 1.5 hours",
              "Funchal → Porto Moniz: 2.5–3 hours, only a few departures a day",
            ],
          },
          {
            heading: "Open-top sightseeing buses",
            paragraphs: [
              "In Funchal two companies run hop-on hop-off double-deckers, Yellow Bus and City Sightseeing. The open upper deck gives wide views of the bay, the old town and the hills; an audio guide runs in many languages, including Russian. Routes cover Funchal, Câmara de Lobos and Cabo Girão, and tickets start at about €19–26 for one or two days. For a first day in Funchal this is a pleasant, relaxed option.",
            ],
          },
          {
            heading: "Taxi, Uber and Bolt",
            paragraphs: [
              "Metered taxis wait at ranks in Funchal and at the airport; a ride from the airport to Funchal costs about €30. Uber and Bolt work in Funchal and the surrounding area: the price is shown before the ride and you pay by card. For a ride across town or back to the hotel after dinner, this is the fastest option.",
            ],
          },
          {
            heading: "What to watch out for on buses",
            paragraphs: [
              "On 9 March 2026 all island routes were given new numbers: for example, route 80 to Porto Moniz via Calheta became 380. Google Maps, older guides and some stops still show the old numbers and timetables, so a bus you are waiting for may no longer exist under that number.",
            ],
            list: [
              "Check the timetable on the SIGA website on the day of travel, not only in Google Maps",
              "Outside the south coast there are few departures; the last bus back from the north leaves early, and missing it can mean a long, expensive taxi",
              "On Sundays and public holidays services run less often",
              "Buses do not go to the summit of Pico do Areeiro, Fanal or the Paul da Serra plateau",
            ],
          },
          {
            heading: "What to watch out for with taxis and apps",
            paragraphs: [],
            list: [
              "In high season and at peak times you may wait a long time for a car",
              "Outside Funchal there are few cars: in villages in the north you may be the only one calling, and a car has to come from far away",
              "In our experience app drivers often decline or cancel long trips into the mountains, where the return journey is empty",
              "Waiting time is charged — about €15 per hour — so keeping a taxi while you walk or swim quickly adds up",
            ],
          },
          {
            heading: "When a day with a driver is the better deal",
            paragraphs: [
              "If you want to see two to four places in one day — for example Cabo Girão, Fanal, Porto Moniz and Seixal — buses cannot connect them in time, and with taxis you pay for every leg, for waiting and for the empty return from remote places. Pavel’s day to Porto Moniz and Seixal costs €320 per car for up to 4 guests, with hotel pick-up, waiting at every stop and a route adjusted to the weather. For three or four people this is usually comparable to or cheaper than a string of taxi rides, and calmer.",
            ],
          },
        ],
        cta: "Planning Madeira without a car? Send your dates and the places you want to see — Pavel will tell you which days you can do by bus and where a day with a driver is worth it.",
      },
      de: {
        title: "Madeira ohne Auto: Busse, Hop-on-Hop-off, Taxi, Uber und Bolt",
        seoTitle: "Madeira ohne Auto: Bus, Taxi, Uber & Bolt — Ratgeber 2026",
        description:
          "Wie Madeiras Busse nach der Neunummerierung 2026 funktionieren, was die offenen Sightseeing-Busse bieten, wie Taxi, Uber und Bolt funktionieren und wo jede Option an Grenzen stößt.",
        lead: "Vieles auf Madeira lässt sich ohne Auto sehen: Es gibt ein regionales Busnetz, offene Sightseeing-Busse in Funchal, Taxis mit Taxameter sowie die Apps Uber und Bolt. Hier steht, wie jede Option funktioniert, was sie kostet und wo sie unpraktisch wird – von jemandem, der täglich auf der Insel fährt.",
        sections: [
          {
            heading: "Kurze Antwort",
            paragraphs: [],
            list: [
              "Funchal, Câmara de Lobos, Cabo Girão und die Südküste: Busse und Sightseeing-Bus reichen aus",
              "Kurze Fahrten in und um Funchal und zum Flughafen: Taxi, Uber oder Bolt",
              "Sonnenaufgang am Pico do Areeiro, Fanal, Nordküste und mehrere Orte an einem Tag: Busse schaffen das nicht rechtzeitig und Taxis werden teuer – hier lohnt ein privater Tag mit Fahrer",
            ],
          },
          {
            heading: "Linienbusse: So funktioniert das Netz",
            paragraphs: [
              "Heute fahren die Busse der Insel unter einer Marke, SIGA, mit drei Betreibern: Horários do Funchal für die Stadt und die zentralen Berge, SIGA Rodoeste für den Westen und die Nordwestküste und CAM für den Osten und den Flughafen. Eine Einzelfahrt kostet etwa 1,95 € innerhalb einer Gemeinde und 2,60 € zwischen Gemeinden; der Flughafenbus hat einen eigenen Tarif.",
              "Busse sind die günstigste Art zu reisen, und die Küstenstrecken sind schön: Die Straße von Funchal nach Ribeira Brava und weiter in den Westen verläuft hoch über dem Ozean.",
            ],
            list: [
              "Funchal → Câmara de Lobos: häufige Busse, etwa 20 Minuten",
              "Funchal → Machico und der Osten: regelmäßiger Verkehr, etwa 45 Minuten",
              "Funchal → Santana: etwa 1,5 Stunden",
              "Funchal → Porto Moniz: 2,5–3 Stunden, nur wenige Abfahrten am Tag",
            ],
          },
          {
            heading: "Offene Sightseeing-Busse",
            paragraphs: [
              "In Funchal fahren zwei Firmen Hop-on-Hop-off-Doppeldecker, Yellow Bus und City Sightseeing. Das offene Oberdeck bietet weite Blicke auf die Bucht, die Altstadt und die Hügel; ein Audioguide läuft in vielen Sprachen. Die Routen umfassen Funchal, Câmara de Lobos und Cabo Girão, Tickets beginnen bei etwa 19–26 € für einen oder zwei Tage. Für den ersten Tag in Funchal ist das eine angenehme, entspannte Option.",
            ],
          },
          {
            heading: "Taxi, Uber und Bolt",
            paragraphs: [
              "Taxis mit Taxameter warten an Ständen in Funchal und am Flughafen; eine Fahrt vom Flughafen nach Funchal kostet etwa 30 €. Uber und Bolt funktionieren in Funchal und Umgebung: Der Preis wird vor der Fahrt angezeigt, bezahlt wird per Karte. Für eine Fahrt durch die Stadt oder zurück ins Hotel nach dem Abendessen ist das die schnellste Option.",
            ],
          },
          {
            heading: "Worauf man bei Bussen achten muss",
            paragraphs: [
              "Am 9. März 2026 bekamen alle Linien der Insel neue Nummern: Zum Beispiel wurde die Linie 80 nach Porto Moniz über Calheta zur 380. Google Maps, ältere Reiseführer und manche Haltestellen zeigen noch die alten Nummern und Fahrpläne – der Bus, auf den Sie warten, existiert unter dieser Nummer vielleicht nicht mehr.",
            ],
            list: [
              "Prüfen Sie den Fahrplan am Reisetag auf der SIGA-Website, nicht nur in Google Maps",
              "Abseits der Südküste gibt es wenige Abfahrten; der letzte Bus aus dem Norden fährt früh, und wer ihn verpasst, braucht ein langes, teures Taxi",
              "An Sonn- und Feiertagen fahren die Busse seltener",
              "Busse fahren nicht auf den Gipfel des Pico do Areeiro, nach Fanal oder auf die Hochebene Paul da Serra",
            ],
          },
          {
            heading: "Worauf man bei Taxi und Apps achten muss",
            paragraphs: [],
            list: [
              "In der Hochsaison und zu Stoßzeiten kann man lange auf ein Auto warten",
              "Außerhalb von Funchal gibt es wenige Autos: In Dörfern im Norden sind Sie vielleicht der einzige Fahrgast, und ein Wagen muss von weit her kommen",
              "Nach unserer Erfahrung lehnen App-Fahrer lange Fahrten in die Berge mit leerer Rückfahrt oft ab oder stornieren sie",
              "Wartezeit wird berechnet – etwa 15 € pro Stunde –, ein wartendes Taxi während Wanderung oder Baden summiert sich schnell",
            ],
          },
          {
            heading: "Wann ein Tag mit Fahrer günstiger ist",
            paragraphs: [
              "Wenn Sie an einem Tag zwei bis vier Orte sehen möchten – etwa Cabo Girão, Fanal, Porto Moniz und Seixal –, können Busse sie nicht rechtzeitig verbinden, und beim Taxi zahlen Sie jede Etappe, die Wartezeit und die leere Rückfahrt aus abgelegenen Orten. Pavels Tag nach Porto Moniz und Seixal kostet 320 € pro Auto für bis zu 4 Gäste, mit Abholung am Hotel, Warten an jedem Halt und einer Route passend zum Wetter; die Tour findet auf Englisch statt. Für drei oder vier Personen ist das meist vergleichbar mit oder günstiger als eine Kette von Taxifahrten – und entspannter.",
            ],
          },
        ],
        cta: "Planen Sie Madeira ohne Auto? Schicken Sie Ihre Daten und die gewünschten Orte – Pavel sagt Ihnen, welche Tage mit dem Bus gehen und wo sich ein Tag mit Fahrer lohnt.",
      },
      fr: {
        title: "Madère sans voiture : bus, hop-on hop-off, taxi, Uber et Bolt",
        seoTitle: "Madère sans voiture : bus, taxi, Uber et Bolt — guide 2026",
        description:
          "Comment fonctionnent les bus de Madère après la renumérotation de 2026, ce qu’offrent les bus touristiques à impériale, comment marchent taxi, Uber et Bolt, et où chaque option atteint ses limites.",
        lead: "On peut voir beaucoup de Madère sans voiture : l’île a un réseau régional de bus, des bus touristiques à impériale à Funchal, des taxis au compteur et les applications Uber et Bolt. Voici comment chaque option fonctionne, ce qu’elle coûte et où elle devient peu pratique — par quelqu’un qui roule sur l’île tous les jours.",
        sections: [
          {
            heading: "Réponse courte",
            paragraphs: [],
            list: [
              "Funchal, Câmara de Lobos, Cabo Girão et la côte sud : bus et bus touristique suffisent",
              "Petits trajets dans et autour de Funchal et vers l’aéroport : taxi, Uber ou Bolt",
              "Lever du soleil au Pico do Areeiro, Fanal, côte nord et plusieurs lieux en une journée : les bus n’y arrivent pas à temps et le taxi devient cher — c’est là qu’une journée privée avec chauffeur a du sens",
            ],
          },
          {
            heading: "Bus publics : comment fonctionne le réseau",
            paragraphs: [
              "Aujourd’hui, les bus de l’île circulent sous une seule marque, SIGA, avec trois opérateurs : Horários do Funchal pour la ville et les montagnes du centre, SIGA Rodoeste pour l’ouest et la côte nord-ouest, et CAM pour l’est et l’aéroport. Un trajet simple coûte environ 1,95 € dans une commune et 2,60 € entre communes ; le bus de l’aéroport a son propre tarif.",
              "Le bus est le moyen le moins cher, et les lignes côtières sont belles : la route de Funchal à Ribeira Brava puis vers l’ouest surplombe l’océan.",
            ],
            list: [
              "Funchal → Câmara de Lobos : bus fréquents, environ 20 minutes",
              "Funchal → Machico et l’est : service régulier, environ 45 minutes",
              "Funchal → Santana : environ 1 h 30",
              "Funchal → Porto Moniz : 2 h 30 à 3 h, seulement quelques départs par jour",
            ],
          },
          {
            heading: "Bus touristiques à impériale",
            paragraphs: [
              "À Funchal, deux compagnies font rouler des bus hop-on hop-off à impériale : Yellow Bus et City Sightseeing. Le pont supérieur ouvert offre de larges vues sur la baie, la vieille ville et les collines ; un audioguide est disponible en de nombreuses langues. Les circuits couvrent Funchal, Câmara de Lobos et Cabo Girão, et les billets commencent vers 19–26 € pour un ou deux jours. Pour une première journée à Funchal, c’est une option agréable et détendue.",
            ],
          },
          {
            heading: "Taxi, Uber et Bolt",
            paragraphs: [
              "Les taxis au compteur attendent aux stations de Funchal et à l’aéroport ; un trajet de l’aéroport à Funchal coûte environ 30 €. Uber et Bolt fonctionnent à Funchal et aux alentours : le prix s’affiche avant la course et on paie par carte. Pour traverser la ville ou rentrer à l’hôtel après le dîner, c’est l’option la plus rapide.",
            ],
          },
          {
            heading: "Points de vigilance avec le bus",
            paragraphs: [
              "Le 9 mars 2026, toutes les lignes de l’île ont reçu de nouveaux numéros : par exemple, la ligne 80 vers Porto Moniz par Calheta est devenue la 380. Google Maps, les anciens guides et certains arrêts affichent encore les anciens numéros et horaires : le bus que vous attendez n’existe peut-être plus sous ce numéro.",
            ],
            list: [
              "Vérifiez l’horaire le jour même sur le site de SIGA, pas seulement dans Google Maps",
              "Hors de la côte sud, les départs sont rares ; le dernier bus du nord part tôt, et le manquer peut coûter un long taxi cher",
              "Les dimanches et jours fériés, les bus passent moins souvent",
              "Aucun bus ne monte au sommet du Pico do Areeiro, à Fanal ou sur le plateau de Paul da Serra",
            ],
          },
          {
            heading: "Points de vigilance avec le taxi et les applis",
            paragraphs: [],
            list: [
              "En haute saison et aux heures de pointe, l’attente peut être longue",
              "Hors de Funchal, il y a peu de voitures : dans les villages du nord, vous êtes peut-être le seul client et la voiture doit venir de loin",
              "D’après notre expérience, les chauffeurs d’applis refusent ou annulent souvent les longues courses en montagne avec un retour à vide",
              "L’attente est facturée — environ 15 € de l’heure —, garder un taxi pendant une marche ou une baignade revient vite cher",
            ],
          },
          {
            heading: "Quand une journée avec chauffeur est plus avantageuse",
            paragraphs: [
              "Si vous voulez voir deux à quatre lieux en une journée — par exemple Cabo Girão, Fanal, Porto Moniz et Seixal —, les bus ne peuvent pas les relier à temps, et en taxi vous payez chaque trajet, l’attente et le retour à vide depuis les endroits isolés. La journée de Pavel à Porto Moniz et Seixal coûte 320 € par voiture jusqu’à 4 personnes, avec prise en charge à l’hôtel, attente à chaque arrêt et itinéraire adapté à la météo ; l’excursion se déroule en anglais. Pour trois ou quatre personnes, c’est en général comparable ou moins cher qu’une série de taxis — et plus serein.",
            ],
          },
        ],
        cta: "Vous préparez Madère sans voiture ? Envoyez vos dates et les lieux souhaités : Pavel vous dira quels jours se font en bus et où une journée avec chauffeur vaut le coup.",
      },
      be: {
        title: "Мадэйра без машыны: аўтобусы, hop-on hop-off, таксі, Uber і Bolt",
        seoTitle: "Мадэйра без машыны: аўтобусы, таксі, Uber і Bolt — гід 2026",
        description:
          "Як працуюць аўтобусы Мадэйры пасля перанумарацыі 2026 года, што даюць двухпавярховыя экскурсійныя аўтобусы, як працуюць таксі, Uber і Bolt і дзе кожны варыянт перастае быць зручным.",
        lead: "Шмат што на Мадэйры можна ўбачыць без машыны: ёсць рэгіянальная сетка аўтобусаў, адкрытыя экскурсійныя аўтобусы ў Фуншале, таксі з лічыльнікам і праграмы Uber і Bolt. Вось як працуе кожны варыянт, колькі каштуе і дзе становіцца нязручным — ад чалавека, які кожны дзень ездзіць па выспе.",
        sections: [
          {
            heading: "Кароткі адказ",
            paragraphs: [],
            list: [
              "Фуншал, Камара-дэ-Лобуш, Кабу-Жыран і паўднёвае ўзбярэжжа: хопіць аўтобусаў і экскурсійнага аўтобуса",
              "Кароткія паездкі па Фуншале, наваколлі і ў аэрапорт: таксі, Uber або Bolt",
              "Світанак на Піку-ду-Арейру, Фанал, паўночнае ўзбярэжжа і некалькі месцаў за дзень: аўтобусы не паспяваюць, а таксі становіцца дарагім — тут мае сэнс асабісты дзень з вадзіцелем",
            ],
          },
          {
            heading: "Рэйсавыя аўтобусы: як працуе сетка",
            paragraphs: [
              "Цяпер аўтобусы выспы ходзяць пад адной маркай SIGA, у якой тры перавозчыкі: Horários do Funchal — горад і цэнтральныя горы, SIGA Rodoeste — захад і паўночна-заходняе ўзбярэжжа, CAM — усход і аэрапорт. Адна паездка каштуе каля 1,95 € у межах аднаго муніцыпалітэта і 2,60 € паміж муніцыпалітэтамі; у аўтобуса ў аэрапорт свой тарыф.",
              "Аўтобус — самы танны транспарт, а прыбярэжныя маршруты прыгожыя: дарога з Фуншала ў Рыбейру-Браву і далей на захад ідзе высока над акіянам.",
            ],
            list: [
              "Фуншал → Камара-дэ-Лобуш: частыя аўтобусы, каля 20 хвілін",
              "Фуншал → Машыку і ўсход: рэгулярны рух, каля 45 хвілін",
              "Фуншал → Сантана: каля 1,5 гадзіны",
              "Фуншал → Порту-Моніш: 2,5–3 гадзіны, толькі некалькі рэйсаў у дзень",
            ],
          },
          {
            heading: "Двухпавярховыя экскурсійныя аўтобусы",
            paragraphs: [
              "У Фуншале дзве кампаніі вазяць на двухпавярховых аўтобусах hop-on hop-off — Yellow Bus і City Sightseeing. З адкрытага другога паверха шырокі від на заліў, стары горад і пагоркі; аўдыягід працуе на многіх мовах, у тым ліку на рускай. Маршруты ахопліваюць Фуншал, Камара-дэ-Лобуш і Кабу-Жыран, квіткі — прыкладна ад 19–26 € на адзін-два дні. Для першага дня ў Фуншале гэта прыемны і спакойны варыянт.",
            ],
          },
          {
            heading: "Таксі, Uber і Bolt",
            paragraphs: [
              "Таксі з лічыльнікам чакаюць на стаянках у Фуншале і ў аэрапорце; паездка з аэрапорта ў Фуншал каштуе каля 30 €. Uber і Bolt працуюць у Фуншале і наваколлі: цана відаць да паездкі, аплата картай. Каб праехаць праз горад або вярнуцца ў гатэль пасля вячэры — гэта самы хуткі варыянт.",
            ],
          },
          {
            heading: "На што зважаць з аўтобусамі",
            paragraphs: [
              "9 сакавіка 2026 года ўсім маршрутам выспы далі новыя нумары: напрыклад, 80-ы ў Порту-Моніш праз Калейту стаў 380-м. Google Карты, старыя даведнікі і некаторыя прыпынкі яшчэ паказваюць старыя нумары і расклад — аўтобуса, якога вы чакаеце, пад гэтым нумарам можа ўжо не быць.",
            ],
            list: [
              "Правярайце расклад у дзень паездкі на сайце SIGA, а не толькі ў Google Картах",
              "Па-за паўднёвым узбярэжжам рэйсаў мала; апошні аўтобус з поўначы адыходзіць рана, і калі на яго спазніцца, давядзецца браць доўгае і дарагое таксі",
              "У нядзелі і святы аўтобусы ходзяць радзей",
              "Аўтобусы не ходзяць на вяршыню Піку-ду-Арейру, у Фанал і на плато Пол-да-Сера",
            ],
          },
          {
            heading: "На што зважаць з таксі і праграмамі",
            paragraphs: [],
            list: [
              "У высокі сезон і ў гадзіну пік машыну можна чакаць доўга",
              "Па-за Фуншалам машын мала: у вёсках на поўначы вы можаце быць адзіным кліентам, і машына едзе здалёк",
              "Па нашым досведзе вадзіцелі праграм часта адмаўляюцца ці адмяняюць доўгія паездкі ў горы з пустой дарогай назад",
              "Чаканне платнае — каля 15 € у гадзіну, — таму трымаць таксі, пакуль вы гуляеце ці купаецеся, хутка выходзіць дорага",
            ],
          },
          {
            heading: "Калі дзень з вадзіцелем выгадней",
            paragraphs: [
              "Калі за дзень хочаце ўбачыць два-чатыры месцы — напрыклад, Кабу-Жыран, Фанал, Порту-Моніш і Сейшал, — аўтобусы не звяжуць іх своечасова, а ў таксі вы плаціце за кожны адрэзак, чаканне і пусты зваротны шлях з аддаленых месцаў. Дзень з Паўлам у Порту-Моніш і Сейшал каштуе 320 € за машыну да 4 гасцей, з заборам з гатэля, чаканнем на кожнай кропцы і маршрутам пад надвор’е. Для траіх-чатырох чалавек гэта звычайна параўнальна з ланцужком таксі або танней — і спакайней.",
            ],
          },
        ],
        cta: "Плануеце Мадэйру без машыны? Напішыце даты і месцы, якія хочаце ўбачыць, — Павел падкажа, якія дні можна зрабіць на аўтобусе, а дзе варта ўзяць дзень з вадзіцелем.",
      },
      uk: {
        title: "Мадейра без авто: автобуси, hop-on hop-off, таксі, Uber і Bolt",
        seoTitle: "Мадейра без авто: автобуси, таксі, Uber і Bolt — гід 2026",
        description:
          "Як працюють автобуси Мадейри після перенумерації 2026 року, що дають двоповерхові екскурсійні автобуси, як працюють таксі, Uber і Bolt і де кожен варіант перестає бути зручним.",
        lead: "Багато що на Мадейрі можна побачити без авто: є регіональна мережа автобусів, відкриті екскурсійні автобуси у Фуншалі, таксі з лічильником і застосунки Uber та Bolt. Ось як працює кожен варіант, скільки коштує й де стає незручним — від людини, яка щодня їздить островом.",
        sections: [
          {
            heading: "Коротка відповідь",
            paragraphs: [],
            list: [
              "Фуншал, Камара-де-Лобуш, Кабу-Жиран і південне узбережжя: вистачить автобусів та екскурсійного автобуса",
              "Короткі поїздки Фуншалом, околицями й до аеропорту: таксі, Uber або Bolt",
              "Світанок на Піку-ду-Арейру, Фанал, північне узбережжя й кілька місць за день: автобуси не встигають, а таксі стає дорогим — тут має сенс персональний день з водієм",
            ],
          },
          {
            heading: "Рейсові автобуси: як працює мережа",
            paragraphs: [
              "Зараз автобуси острова ходять під однією маркою SIGA, у якій три перевізники: Horários do Funchal — місто й центральні гори, SIGA Rodoeste — захід і північно-західне узбережжя, CAM — схід і аеропорт. Одна поїздка коштує близько 1,95 € у межах одного муніципалітету й 2,60 € між муніципалітетами; в автобуса до аеропорту свій тариф.",
              "Автобус — найдешевший транспорт, а прибережні маршрути гарні: дорога з Фуншала до Рібейри-Брави й далі на захід іде високо над океаном.",
            ],
            list: [
              "Фуншал → Камара-де-Лобуш: часті автобуси, близько 20 хвилин",
              "Фуншал → Машику й схід: регулярний рух, близько 45 хвилин",
              "Фуншал → Сантана: близько 1,5 години",
              "Фуншал → Порту-Моніш: 2,5–3 години, лише кілька рейсів на день",
            ],
          },
          {
            heading: "Двоповерхові екскурсійні автобуси",
            paragraphs: [
              "У Фуншалі дві компанії возять на двоповерхових автобусах hop-on hop-off — Yellow Bus і City Sightseeing. З відкритого другого поверху широкий вид на затоку, старе місто й пагорби; аудіогід працює багатьма мовами. Маршрути охоплюють Фуншал, Камара-де-Лобуш і Кабу-Жиран, квитки — приблизно від 19–26 € на один-два дні. Для першого дня у Фуншалі це приємний і спокійний варіант.",
            ],
          },
          {
            heading: "Таксі, Uber і Bolt",
            paragraphs: [
              "Таксі з лічильником чекають на стоянках у Фуншалі й в аеропорту; поїздка з аеропорту до Фуншала коштує близько 30 €. Uber і Bolt працюють у Фуншалі та околицях: ціну видно до поїздки, оплата карткою. Щоб проїхати містом або повернутися в готель після вечері — це найшвидший варіант.",
            ],
          },
          {
            heading: "На що зважати з автобусами",
            paragraphs: [
              "9 березня 2026 року всім маршрутам острова дали нові номери: наприклад, 80-й до Порту-Моніша через Калейту став 380-м. Google Карти, старі довідники й деякі зупинки ще показують старі номери й розклад — автобуса, на який ви чекаєте, під цим номером може вже не бути.",
            ],
            list: [
              "Перевіряйте розклад у день поїздки на сайті SIGA, а не лише в Google Картах",
              "Поза південним узбережжям рейсів мало; останній автобус з півночі відходить рано, і якщо на нього запізнитися, доведеться брати довге й дороге таксі",
              "У неділі та свята автобуси ходять рідше",
              "Автобуси не їздять на вершину Піку-ду-Арейру, у Фанал і на плато Пол-да-Сера",
            ],
          },
          {
            heading: "На що зважати з таксі й застосунками",
            paragraphs: [],
            list: [
              "У високий сезон і в години пік машину можна чекати довго",
              "Поза Фуншалом машин мало: у селах на півночі ви можете бути єдиним клієнтом, і машина їде здалеку",
              "За нашим досвідом водії застосунків часто відмовляються чи скасовують довгі поїздки в гори з порожньою дорогою назад",
              "Очікування платне — близько 15 € на годину, — тож тримати таксі, поки ви гуляєте чи купаєтеся, швидко виходить дорого",
            ],
          },
          {
            heading: "Коли день з водієм вигідніший",
            paragraphs: [
              "Якщо за день хочете побачити два-чотири місця — наприклад, Кабу-Жиран, Фанал, Порту-Моніш і Сейшал, — автобуси не з’єднають їх вчасно, а в таксі ви платите за кожен відрізок, очікування й порожню дорогу назад із віддалених місць. День з Павлом у Порту-Моніш і Сейшал коштує 320 € за машину до 4 гостей, із забором з готелю, очікуванням на кожній точці й маршрутом під погоду. Для трьох-чотирьох людей це зазвичай порівнянно з ланцюжком таксі або дешевше — і спокійніше.",
            ],
          },
        ],
        cta: "Плануєте Мадейру без авто? Напишіть дати й місця, які хочете побачити, — Павло підкаже, які дні можна зробити автобусом, а де варто взяти день з водієм.",
      },
      ru: {
        title: "Мадейра без машины: автобусы, hop-on hop-off, такси, Uber и Bolt",
        seoTitle: "Мадейра без машины: автобусы, такси, Uber и Bolt — гид 2026",
        description:
          "Как работают автобусы Мадейры после перенумерации 2026 года, что дают двухэтажные экскурсионные автобусы, как работают такси, Uber и Bolt и где каждый вариант перестаёт быть удобным.",
        lead: "Многое на Мадейре можно увидеть без машины: есть региональная сеть автобусов, открытые экскурсионные автобусы в Фуншале, такси со счётчиком и приложения Uber и Bolt. Вот как работает каждый вариант, сколько стоит и где становится неудобным — от человека, который каждый день ездит по острову.",
        sections: [
          {
            heading: "Короткий ответ",
            paragraphs: [],
            list: [
              "Фуншал, Камара-де-Лобуш, Кабу-Жиран и южное побережье: хватит автобусов и экскурсионного автобуса",
              "Короткие поездки по Фуншалу, окрестностям и в аэропорт: такси, Uber или Bolt",
              "Рассвет на Пику-ду-Арейру, Фанал, северное побережье и несколько мест за день: автобусы не успевают, а такси становится дорогим — здесь имеет смысл личный день с водителем",
            ],
          },
          {
            heading: "Рейсовые автобусы: как работает сеть",
            paragraphs: [
              "Сейчас автобусы острова ходят под одной маркой SIGA, в которой три перевозчика: Horários do Funchal — город и центральные горы, SIGA Rodoeste — запад и северо-западное побережье, CAM — восток и аэропорт. Одна поездка стоит около 1,95 € в пределах одного муниципалитета и 2,60 € между муниципалитетами; у автобуса в аэропорт свой тариф.",
              "Автобус — самый дешёвый транспорт, а прибрежные маршруты красивы: дорога из Фуншала в Рибейру-Браву и дальше на запад идёт высоко над океаном.",
            ],
            list: [
              "Фуншал → Камара-де-Лобуш: частые автобусы, около 20 минут",
              "Фуншал → Машику и восток: регулярное движение, около 45 минут",
              "Фуншал → Сантана: около 1,5 часа",
              "Фуншал → Порту-Мониш: 2,5–3 часа, всего несколько рейсов в день",
            ],
          },
          {
            heading: "Двухэтажные экскурсионные автобусы",
            paragraphs: [
              "В Фуншале две компании возят на двухэтажных автобусах hop-on hop-off — Yellow Bus и City Sightseeing. С открытого второго этажа широкий вид на залив, старый город и холмы; аудиогид работает на многих языках, в том числе на русском. Маршруты охватывают Фуншал, Камара-де-Лобуш и Кабу-Жиран, билеты — примерно от 19–26 € на один-два дня. Для первого дня в Фуншале это приятный и спокойный вариант.",
            ],
          },
          {
            heading: "Такси, Uber и Bolt",
            paragraphs: [
              "Такси со счётчиком ждут на стоянках в Фуншале и в аэропорту; поездка из аэропорта в Фуншал стоит около 30 €. Uber и Bolt работают в Фуншале и окрестностях: цена видна до поездки, оплата картой. Чтобы проехать через город или вернуться в отель после ужина — это самый быстрый вариант.",
            ],
          },
          {
            heading: "На что обратить внимание с автобусами",
            paragraphs: [
              "9 марта 2026 года всем маршрутам острова дали новые номера: например, 80-й в Порту-Мониш через Калету стал 380-м. Google Карты, старые путеводители и некоторые остановки ещё показывают старые номера и расписание — автобуса, которого вы ждёте, под этим номером может уже не быть.",
            ],
            list: [
              "Проверяйте расписание в день поездки на сайте SIGA, а не только в Google Картах",
              "За пределами южного побережья рейсов мало; последний автобус с севера уходит рано, и если на него опоздать, придётся брать долгое и дорогое такси",
              "В воскресенье и праздники автобусы ходят реже",
              "Автобусы не ходят на вершину Пику-ду-Арейру, в Фанал и на плато Пол-да-Серра",
            ],
          },
          {
            heading: "На что обратить внимание с такси и приложениями",
            paragraphs: [],
            list: [
              "В высокий сезон и в час пик машину можно ждать долго",
              "За пределами Фуншала машин мало: в деревнях на севере вы можете быть единственным клиентом, и машина едет издалека",
              "По нашему опыту водители приложений часто отказываются или отменяют долгие поездки в горы с пустой дорогой назад",
              "Ожидание платное — около 15 € в час, — поэтому держать такси, пока вы гуляете или купаетесь, быстро выходит дорого",
            ],
          },
          {
            heading: "Когда день с водителем выгоднее",
            paragraphs: [
              "Если за день хотите увидеть два-четыре места — например, Кабу-Жиран, Фанал, Порту-Мониш и Сейшал, — автобусы не свяжут их вовремя, а в такси вы платите за каждый отрезок, ожидание и пустой обратный путь из удалённых мест. День с Павлом в Порту-Мониш и Сейшал стоит 320 € за машину до 4 гостей, с забором из отеля, ожиданием на каждой точке и маршрутом под погоду. Для троих-четверых это обычно сравнимо с цепочкой такси или дешевле — и спокойнее.",
            ],
          },
        ],
        cta: "Планируете Мадейру без машины? Напишите даты и места, которые хотите увидеть, — Павел подскажет, какие дни можно сделать на автобусе, а где стоит взять день с водителем.",
      },
    },
  },
  {
    slug: "christmas-madeira-lights-markets-villages",
    updated: "2026-12-10",
    imageId: "fireworks",
    relatedTours: ["christmas-lights", "funchal", "camara"],
    sources: [
      {
        label: "DNOTICIAS — Funchal Christmas lights schedule 2026/27",
        url: "https://www.dnoticias.pt/2026/11/29/514676-iluminacao-de-natal-no-funchal-acende-se-as-19-horas-de-1-de-dezembro/",
      },
      {
        label: "Funchal Notícias — €4.7 million programme, Christmas market and nativity scenes",
        url: "https://funchalnoticias.net/2026/11/30/albuquerque-visita-amanha-mercadinho-de-natal-presepio-e-aldeia-etnografica/",
      },
      {
        label: "Funchal Notícias — €2.69 million for decorative lighting 2026–2028",
        url: "https://funchalnoticias.net/2026/11/24/iluminacoes-na-madeira-27-milhoes-de-euros-para-repetir-sempre-a-mesma-musica/",
      },
      {
        label: "Visit Madeira — municipal Christmas programmes 2026/27 (PDF)",
        url: "https://visitmadeira.com/media/yjtosroj/iniciativas-municipios-2026-27_pt.pdf",
      },
      {
        label: "Madeira Web — Christmas lights in Santa Cruz 2026",
        url: "https://www.madeira-web.com/en/news/santa-cruz-invests-heavily-in-christmas-lights.html",
      },
      {
        label: "DNOTICIAS — Câmara de Lobos opens Christmas with fireworks",
        url: "https://www.dnoticias.pt/2026/11/27/514511-camara-de-lobos-estreia-fogo-de-artificio-em-tres-locais-para-assinalar-o-arranque-do-natal/",
      },
      {
        label: "DNOTICIAS — Vila Natal in Ponta do Sol",
        url: "https://www.dnoticias.pt/2026/12/4/515266-ja-e-natal-na-ponta-do-sol/",
      },
      {
        label: "DNOTICIAS — Ribeira Brava opens Christmas with video mapping",
        url: "https://www.dnoticias.pt/2026/11/28/514597-ribeira-brava-inaugura-natal-com-espectaculo-de-videomapping/",
      },
      {
        label: "DNOTICIAS — 19th Presépio Ecológico contest",
        url: "https://www.dnoticias.pt/2025/12/3/472691-cmf-entrega-29-premios-no-19o-concurso-presepio-ecologico/",
      },
    ],
    copy: {
      en: {
        title:
          "Christmas on Madeira 2026: lights, Christmas villages, markets and nativity scenes across the island",
        seoTitle: "Christmas on Madeira 2026: Lights, Markets, Christmas Villages",
        description:
          "When the lights are on in Funchal, which towns have Christmas villages and markets, where to see the best nativity scenes, meet Santa and taste local liqueurs — and how to see it all in one evening.",
        lead: "Madeira celebrates Christmas from late November to mid-January: Funchal’s amphitheatre glows, every town opens its own Christmas village or market, and churches and squares fill with nativity scenes. Here is the 2026/27 season town by town, with dates, times and tips on how to see the most in one evening.",
        sections: [
          {
            heading: "The essentials",
            paragraphs: [],
            list: [
              "Regional programme: 1 December 2026 – 10 January 2027",
              "Funchal lights: every evening from 18:00 to 01:00, longer around Christmas and New Year",
              "Funchal Christmas market: Avenida Arriaga, 25 thatched stalls, 1 December – 10 January",
              "Market Night (Noite do Mercado): 23 December at Mercado dos Lavradores",
              "Santa Cruz and Câmara de Lobos light up earliest, in late November",
            ],
          },
          {
            heading: "When the lights are on",
            paragraphs: [
              "In Funchal the lights cover the city centre and the whole amphitheatre of hills: streets, squares, churches, fortresses, the quay and gardens. Highlights include Praça do Povo, the quay, Praça de Colombo, Largo do Chafariz, Largo do Phelps, Rua Fernão de Ornelas and Rua Câmara Pestana.",
            ],
            list: [
              "Every evening: 18:00 – 01:00, until 10 January 2027",
              "25 and 30 December: until 04:00",
              "23, 24 and 31 December: until 06:00",
              "Porto Santo (Vila Baleira): 18:00 – 01:00, until 04:00 on 24 and 31 December",
            ],
          },
          {
            heading: "How much the island spends",
            paragraphs: [
              "Christmas lights are one of Madeira’s biggest tourist draws, and the budgets are serious.",
            ],
            list: [
              "The regional Christmas and New Year programme: about €4.7 million (including Carnival lights), with 2,900 people involved",
              "Decorative lighting for 2026/27 and 2027/28: about €2.69 million; the quay alone over €451,000 and central Funchal over €401,000",
              "Santa Cruz: about 500,000 lamps and nearly 40 km of string lights across five parishes",
              "Funchal city council in 2025: €310,000 for its own Christmas programme, on top of the regional budget",
            ],
          },
          {
            heading: "Funchal: what to see",
            paragraphs: [],
            list: [
              "Christmas market (Mercadinho de Natal) on the central walkway of Avenida Arriaga: 25 thatched stalls with crafts, regional food, plants and cane honey",
              "Life-size nativity scene next to the Cathedral (Sé)",
              "Ethnographic village and a giant nativity scene over the fountain in Largo da Restauração",
              "Aldeia Natal for children in Praça do Município: 4 December – 6 January, 10:00 – 20:00, with a small train and games",
              "Natal na Praça at Mercado dos Lavradores: 6, 13 and 20 December, 09:00 – 20:00",
              "Market Night on 23 December: the market and surrounding streets stay open late, with music, food and crowds",
            ],
          },
          {
            heading: "Christmas villages and markets around the island",
            paragraphs: [
              "Each municipality runs its own programme, and the smaller towns often feel more traditional than Funchal.",
            ],
            list: [
              "Santa Cruz: the first town to light up (21 November), with video mapping on the town hall and lights in all five parishes",
              "Camacha: Market Day on 13 December with live cooking, folk music and Santa arriving at 16:00",
              "Câmara de Lobos: lights since 28 November, opened with fireworks from three points; Christmas in the Market with sweets, liqueurs and crafts; programme until 17 January",
              "Estreito de Câmara de Lobos: its own Market Night on 22 December from 20:00",
              "Ponta do Sol: Vila Natal from 4 December, a market with more than 40 artisans, concerts on Fridays and Saturdays and workshops for children",
              "Ribeira Brava: Christmas opened with video mapping on the town hall; seafront market until 9 January",
              "Calheta: the municipal nativity scene and lights from 4 December",
            ],
          },
          {
            heading: "Nativity scenes (lapinhas) and the nativity contest",
            paragraphs: [
              "Building a nativity scene is one of the most loved Madeiran Christmas traditions. Traditional island versions include the lapinha de escadinha (on steps) and the rochinha, a small rocky landscape inspired by the island’s mountains, decorated with greenery and fruit.",
            ],
            list: [
              "Presépio Ecológico in the atrium of Funchal city hall: a contest of nativity scenes made from reused materials; in 2025 its 19th edition had 61 scenes and 1,022 participants",
              "The life-size nativity next to the Cathedral and the giant one in Largo da Restauração",
              "Municipal nativity scenes in Calheta and other towns, and scenes in parish churches across the island",
            ],
          },
          {
            heading: "Santa, children and fun",
            paragraphs: [],
            list: [
              "Aldeia Natal in Funchal opened with Santa’s arrival on 4 December and runs until 6 January",
              "Camacha: Santa arrives on 13 December at 16:00",
              "Ponta do Sol: letters to Santa, ornament workshops and Santa’s arrival during Vila Natal",
              "Câmara de Lobos: Santa’s arrival and Christmas in the Square with a market and music",
            ],
          },
          {
            heading: "Liqueurs, poncha and Madeira wine",
            paragraphs: [
              "Madeiran Christmas markets are less about mulled wine and more about local drinks: homemade fruit liqueurs, poncha and Madeira wine, alongside honey cake (bolo de mel) and other seasonal sweets. Stalls at the markets in Funchal, Câmara de Lobos and Ponta do Sol usually offer small tastings. For a proper tasting, combine an evening in the centre with a visit to Blandy’s Wine Lodge in Funchal.",
            ],
          },
          {
            heading: "How to see the most",
            paragraphs: [],
            list: [
              "Start at dusk, around 18:00, when the lights come on: walk Avenida Arriaga, the Cathedral and Largo da Restauração",
              "Go up to a viewpoint above the city, such as Pico dos Barcelos, to see the whole lit amphitheatre and the bay",
              "Weekday evenings are much calmer than weekends and the days around 23 and 31 December",
              "Combine Funchal with Câmara de Lobos or Santa Cruz: both are 20–30 minutes away by car",
              "Around Market Night and New Year many streets are closed to traffic, and parking in the centre is very hard",
            ],
          },
          {
            heading: "Christmas lights tour with Pavel",
            paragraphs: [
              "Pavel runs a 5-hour Christmas lights tour along the south coast: Machico, Santa Cruz, Funchal, Câmara de Lobos and Ribeira Brava in one evening. There are stops for photos and the Christmas markets, and in Câmara de Lobos a visit to the church with a beautiful nativity installation: figures, a water mill and many small details. Pavel chooses the start time so the lights are already on, deals with closed streets and parking, and brings you back to your hotel.",
            ],
          },
        ],
        cta: "Want to see the Christmas lights of several towns in one evening? Send your date — Pavel will suggest a route and the best time to start.",
      },
      de: {
        title:
          "Weihnachten auf Madeira 2026: Lichter, Weihnachtsdörfer, Märkte und Krippen auf der ganzen Insel",
        seoTitle: "Weihnachten auf Madeira 2026: Lichter, Märkte, Weihnachtsdörfer",
        description:
          "Wann in Funchal die Lichter brennen, welche Orte Weihnachtsdörfer und Märkte haben, wo man die schönsten Krippen sieht, den Weihnachtsmann trifft und Liköre probiert – und wie man alles an einem Abend sieht.",
        lead: "Madeira feiert Weihnachten von Ende November bis Mitte Januar: Funchals Amphitheater leuchtet, jede Gemeinde eröffnet ihr eigenes Weihnachtsdorf oder ihren Markt, Kirchen und Plätze füllen sich mit Krippen. Hier die Saison 2026/27 Ort für Ort, mit Daten, Uhrzeiten und Tipps, wie man an einem Abend am meisten sieht.",
        sections: [
          {
            heading: "Das Wichtigste",
            paragraphs: [],
            list: [
              "Regionales Programm: 1. Dezember 2026 – 10. Januar 2027",
              "Lichter in Funchal: jeden Abend von 18:00 bis 01:00, rund um Weihnachten und Silvester länger",
              "Weihnachtsmarkt in Funchal: Avenida Arriaga, 25 strohgedeckte Hütten, 1. Dezember – 10. Januar",
              "Marktnacht (Noite do Mercado): 23. Dezember im Mercado dos Lavradores",
              "Santa Cruz und Câmara de Lobos leuchten am frühesten, Ende November",
            ],
          },
          {
            heading: "Wann die Lichter brennen",
            paragraphs: [
              "In Funchal reichen die Lichter vom Zentrum über das ganze Amphitheater der Hügel: Straßen, Plätze, Kirchen, Festungen, Kai und Gärten. Höhepunkte sind die Praça do Povo, der Kai, die Praça de Colombo, der Largo do Chafariz, der Largo do Phelps, die Rua Fernão de Ornelas und die Rua Câmara Pestana.",
            ],
            list: [
              "Jeden Abend: 18:00 – 01:00, bis 10. Januar 2027",
              "25. und 30. Dezember: bis 04:00",
              "23., 24. und 31. Dezember: bis 06:00",
              "Porto Santo (Vila Baleira): 18:00 – 01:00, am 24. und 31. Dezember bis 04:00",
            ],
          },
          {
            heading: "Was die Insel ausgibt",
            paragraphs: [
              "Die Weihnachtsbeleuchtung ist einer der größten touristischen Magneten Madeiras, und die Budgets sind beachtlich.",
            ],
            list: [
              "Regionales Weihnachts- und Silvesterprogramm: etwa 4,7 Mio. € (inklusive Karnevalsbeleuchtung), 2.900 Beteiligte",
              "Dekorative Beleuchtung 2026/27 und 2027/28: etwa 2,69 Mio. €; allein der Kai über 451.000 €, das Zentrum Funchals über 401.000 €",
              "Santa Cruz: etwa 500.000 Lampen und fast 40 km Lichterketten in fünf Gemeindeteilen",
              "Stadt Funchal 2025: 310.000 € für das eigene Weihnachtsprogramm, zusätzlich zum regionalen Budget",
            ],
          },
          {
            heading: "Funchal: was man sehen sollte",
            paragraphs: [],
            list: [
              "Weihnachtsmarkt (Mercadinho de Natal) auf dem Mittelstreifen der Avenida Arriaga: 25 strohgedeckte Hütten mit Kunsthandwerk, regionalen Speisen, Pflanzen und Zuckerrohrhonig",
              "Lebensgroße Krippe neben der Kathedrale (Sé)",
              "Ethnografisches Dorf und eine riesige Krippe über dem Brunnen am Largo da Restauração",
              "Aldeia Natal für Kinder auf der Praça do Município: 4. Dezember – 6. Januar, 10:00 – 20:00, mit Bähnchen und Spielen",
              "Natal na Praça im Mercado dos Lavradores: 6., 13. und 20. Dezember, 09:00 – 20:00",
              "Marktnacht am 23. Dezember: Markt und umliegende Straßen bleiben lange offen, mit Musik, Essen und vielen Menschen",
            ],
          },
          {
            heading: "Weihnachtsdörfer und Märkte auf der Insel",
            paragraphs: [
              "Jede Gemeinde hat ihr eigenes Programm, und kleinere Orte wirken oft traditioneller als Funchal.",
            ],
            list: [
              "Santa Cruz: der erste Ort mit Lichtern (21. November), mit Video-Mapping am Rathaus und Lichtern in allen fünf Gemeindeteilen",
              "Camacha: Markttag am 13. Dezember mit Live-Kochen, Folklore und Ankunft des Weihnachtsmanns um 16:00",
              "Câmara de Lobos: Lichter seit 28. November, eröffnet mit Feuerwerk von drei Punkten; Weihnachten im Markt mit Süßem, Likören und Kunsthandwerk; Programm bis 17. Januar",
              "Estreito de Câmara de Lobos: eigene Marktnacht am 22. Dezember ab 20:00",
              "Ponta do Sol: Vila Natal ab 4. Dezember, Markt mit über 40 Kunsthandwerkern, Konzerte freitags und samstags, Workshops für Kinder",
              "Ribeira Brava: Weihnachtsauftakt mit Video-Mapping am Rathaus; Markt an der Uferpromenade bis 9. Januar",
              "Calheta: Gemeindekrippe und Lichter ab 4. Dezember",
            ],
          },
          {
            heading: "Krippen (Lapinhas) und der Krippenwettbewerb",
            paragraphs: [
              "Der Krippenbau gehört zu den beliebtesten Weihnachtstraditionen Madeiras. Typische Inselformen sind die Lapinha de escadinha (auf Stufen) und die Rochinha, eine kleine Felslandschaft nach dem Vorbild der Berge, geschmückt mit Grün und Früchten.",
            ],
            list: [
              "Presépio Ecológico im Foyer des Rathauses von Funchal: ein Wettbewerb von Krippen aus wiederverwendeten Materialien; 2025 hatte die 19. Ausgabe 61 Krippen und 1.022 Teilnehmer",
              "Die lebensgroße Krippe neben der Kathedrale und die riesige am Largo da Restauração",
              "Gemeindekrippen in Calheta und anderen Orten sowie Krippen in Pfarrkirchen auf der ganzen Insel",
            ],
          },
          {
            heading: "Weihnachtsmann, Kinder und Spaß",
            paragraphs: [],
            list: [
              "Die Aldeia Natal in Funchal wurde am 4. Dezember mit der Ankunft des Weihnachtsmanns eröffnet und läuft bis 6. Januar",
              "Camacha: Der Weihnachtsmann kommt am 13. Dezember um 16:00",
              "Ponta do Sol: Briefe an den Weihnachtsmann, Bastelwerkstätten und seine Ankunft während der Vila Natal",
              "Câmara de Lobos: Ankunft des Weihnachtsmanns und Weihnachten auf dem Platz mit Markt und Musik",
            ],
          },
          {
            heading: "Liköre, Poncha und Madeirawein",
            paragraphs: [
              "Auf Madeiras Weihnachtsmärkten geht es weniger um Glühwein als um lokale Getränke: hausgemachte Fruchtliköre, Poncha und Madeirawein, dazu Honigkuchen (Bolo de mel) und anderes Saisongebäck. An den Ständen in Funchal, Câmara de Lobos und Ponta do Sol kann man meist kleine Kostproben bekommen. Für eine richtige Verkostung verbinden Sie den Abend im Zentrum mit einem Besuch in Blandy’s Wine Lodge in Funchal.",
            ],
          },
          {
            heading: "So sieht man am meisten",
            paragraphs: [],
            list: [
              "Beginnen Sie in der Dämmerung gegen 18:00, wenn die Lichter angehen: Avenida Arriaga, Kathedrale und Largo da Restauração",
              "Fahren Sie zu einem Aussichtspunkt über der Stadt, etwa Pico dos Barcelos, um das ganze leuchtende Amphitheater und die Bucht zu sehen",
              "Abende unter der Woche sind viel ruhiger als Wochenenden und die Tage um den 23. und 31. Dezember",
              "Verbinden Sie Funchal mit Câmara de Lobos oder Santa Cruz: beide liegen 20–30 Minuten mit dem Auto entfernt",
              "Rund um die Marktnacht und Silvester sind viele Straßen gesperrt, Parken im Zentrum ist sehr schwierig",
            ],
          },
          {
            heading: "Weihnachtslichter-Tour mit Pavel",
            paragraphs: [
              "Pavel bietet eine 5-stündige Weihnachtslichter-Tour entlang der Südküste an: Machico, Santa Cruz, Funchal, Câmara de Lobos und Ribeira Brava an einem Abend. Es gibt Stopps für Fotos und die Weihnachtsmärkte, in Câmara de Lobos besuchen wir die Kirche mit einer schönen Krippeninstallation: Figuren, eine Wassermühle und viele Details. Pavel wählt die Startzeit so, dass die Lichter schon brennen, kümmert sich um gesperrte Straßen und Parkplätze und bringt Sie zurück zum Hotel; die Tour findet auf Englisch statt.",
            ],
          },
        ],
        cta: "Möchten Sie die Weihnachtslichter mehrerer Orte an einem Abend sehen? Schicken Sie Ihr Datum – Pavel schlägt eine Route und die beste Startzeit vor.",
      },
      fr: {
        title:
          "Noël à Madère 2026 : illuminations, villages de Noël, marchés et crèches dans toute l’île",
        seoTitle: "Noël à Madère 2026 : illuminations, marchés, villages de Noël",
        description:
          "Quand Funchal s’illumine, quelles villes ont un village ou un marché de Noël, où voir les plus belles crèches, rencontrer le Père Noël et goûter les liqueurs locales — et comment tout voir en une soirée.",
        lead: "Madère fête Noël de fin novembre à mi-janvier : l’amphithéâtre de Funchal s’illumine, chaque commune ouvre son village ou son marché de Noël, et les églises et places se remplissent de crèches. Voici la saison 2026/27 ville par ville, avec dates, horaires et conseils pour en voir le plus en une soirée.",
        sections: [
          {
            heading: "L’essentiel",
            paragraphs: [],
            list: [
              "Programme régional : 1er décembre 2026 – 10 janvier 2027",
              "Illuminations de Funchal : chaque soir de 18 h à 1 h, plus tard autour de Noël et du Nouvel An",
              "Marché de Noël de Funchal : avenue Arriaga, 25 chalets au toit de chaume, 1er décembre – 10 janvier",
              "Nuit du Marché (Noite do Mercado) : 23 décembre au Mercado dos Lavradores",
              "Santa Cruz et Câmara de Lobos s’illuminent les premières, fin novembre",
            ],
          },
          {
            heading: "Quand les lumières sont allumées",
            paragraphs: [
              "À Funchal, les illuminations couvrent le centre et tout l’amphithéâtre des collines : rues, places, églises, forteresses, quai et jardins. Points forts : Praça do Povo, le quai, Praça de Colombo, Largo do Chafariz, Largo do Phelps, rue Fernão de Ornelas et rue Câmara Pestana.",
            ],
            list: [
              "Chaque soir : 18 h – 1 h, jusqu’au 10 janvier 2027",
              "25 et 30 décembre : jusqu’à 4 h",
              "23, 24 et 31 décembre : jusqu’à 6 h",
              "Porto Santo (Vila Baleira) : 18 h – 1 h, jusqu’à 4 h les 24 et 31 décembre",
            ],
          },
          {
            heading: "Combien l’île dépense",
            paragraphs: [
              "Les illuminations de Noël sont l’un des grands atouts touristiques de Madère, et les budgets sont conséquents.",
            ],
            list: [
              "Programme régional de Noël et Nouvel An : environ 4,7 millions € (illuminations du Carnaval comprises), 2 900 personnes mobilisées",
              "Illuminations décoratives 2026/27 et 2027/28 : environ 2,69 millions € ; le quai seul plus de 451 000 €, le centre de Funchal plus de 401 000 €",
              "Santa Cruz : environ 500 000 lampes et près de 40 km de guirlandes dans cinq paroisses",
              "Ville de Funchal en 2025 : 310 000 € pour son propre programme de Noël, en plus du budget régional",
            ],
          },
          {
            heading: "Funchal : à voir",
            paragraphs: [],
            list: [
              "Marché de Noël (Mercadinho de Natal) sur le terre-plein de l’avenue Arriaga : 25 chalets au toit de chaume avec artisanat, produits régionaux, plantes et miel de canne",
              "Crèche grandeur nature à côté de la cathédrale (Sé)",
              "Village ethnographique et crèche géante sur la fontaine du Largo da Restauração",
              "Aldeia Natal pour les enfants, Praça do Município : 4 décembre – 6 janvier, 10 h – 20 h, avec petit train et jeux",
              "Natal na Praça au Mercado dos Lavradores : 6, 13 et 20 décembre, 9 h – 20 h",
              "Nuit du Marché le 23 décembre : le marché et les rues voisines restent ouverts tard, avec musique, nourriture et foule",
            ],
          },
          {
            heading: "Villages et marchés de Noël dans l’île",
            paragraphs: [
              "Chaque commune a son programme, et les petites villes paraissent souvent plus traditionnelles que Funchal.",
            ],
            list: [
              "Santa Cruz : première ville illuminée (21 novembre), avec vidéo-mapping sur la mairie et des lumières dans les cinq paroisses",
              "Camacha : Jour du Marché le 13 décembre avec cuisine en direct, folklore et arrivée du Père Noël à 16 h",
              "Câmara de Lobos : illuminée depuis le 28 novembre, ouverture avec feu d’artifice depuis trois points ; Noël au Marché avec douceurs, liqueurs et artisanat ; programme jusqu’au 17 janvier",
              "Estreito de Câmara de Lobos : sa propre Nuit du Marché le 22 décembre dès 20 h",
              "Ponta do Sol : Vila Natal dès le 4 décembre, marché de plus de 40 artisans, concerts les vendredis et samedis, ateliers pour enfants",
              "Ribeira Brava : ouverture de Noël avec vidéo-mapping sur la mairie ; marché sur le front de mer jusqu’au 9 janvier",
              "Calheta : crèche municipale et illuminations dès le 4 décembre",
            ],
          },
          {
            heading: "Crèches (lapinhas) et concours de crèches",
            paragraphs: [
              "Monter la crèche est l’une des traditions de Noël les plus aimées à Madère. Les formes insulaires typiques sont la lapinha de escadinha (en gradins) et la rochinha, un petit paysage rocheux inspiré des montagnes, décoré de verdure et de fruits.",
            ],
            list: [
              "Presépio Ecológico dans le hall de la mairie de Funchal : concours de crèches en matériaux réutilisés ; en 2025, la 19e édition a réuni 61 crèches et 1 022 participants",
              "La crèche grandeur nature près de la cathédrale et la crèche géante du Largo da Restauração",
              "Crèches municipales à Calheta et ailleurs, et crèches dans les églises paroissiales de toute l’île",
            ],
          },
          {
            heading: "Père Noël, enfants et animations",
            paragraphs: [],
            list: [
              "L’Aldeia Natal de Funchal a ouvert avec l’arrivée du Père Noël le 4 décembre et dure jusqu’au 6 janvier",
              "Camacha : le Père Noël arrive le 13 décembre à 16 h",
              "Ponta do Sol : lettres au Père Noël, ateliers de décorations et son arrivée pendant la Vila Natal",
              "Câmara de Lobos : arrivée du Père Noël et Noël sur la place avec marché et musique",
            ],
          },
          {
            heading: "Liqueurs, poncha et vin de Madère",
            paragraphs: [
              "Les marchés de Noël de Madère misent moins sur le vin chaud que sur les boissons locales : liqueurs de fruits maison, poncha et vin de Madère, avec le gâteau au miel (bolo de mel) et d’autres douceurs de saison. Les stands de Funchal, Câmara de Lobos et Ponta do Sol proposent souvent de petites dégustations. Pour une vraie dégustation, associez la soirée au centre à une visite de la Blandy’s Wine Lodge à Funchal.",
            ],
          },
          {
            heading: "Comment en voir le plus",
            paragraphs: [],
            list: [
              "Commencez au crépuscule, vers 18 h, quand les lumières s’allument : avenue Arriaga, cathédrale et Largo da Restauração",
              "Montez à un belvédère au-dessus de la ville, comme Pico dos Barcelos, pour voir tout l’amphithéâtre illuminé et la baie",
              "Les soirs de semaine sont bien plus calmes que le week-end et les jours autour des 23 et 31 décembre",
              "Associez Funchal à Câmara de Lobos ou Santa Cruz : chacune est à 20–30 minutes en voiture",
              "Autour de la Nuit du Marché et du Nouvel An, beaucoup de rues sont fermées et se garer au centre est très difficile",
            ],
          },
          {
            heading: "Excursion des illuminations avec Pavel",
            paragraphs: [
              "Pavel propose une excursion de 5 heures sur les illuminations de Noël le long de la côte sud : Machico, Santa Cruz, Funchal, Câmara de Lobos et Ribeira Brava en une soirée. Arrêts photo et marchés de Noël, et à Câmara de Lobos la visite de l’église avec une belle crèche : figurines, moulin à eau et mille détails. Pavel choisit l’heure de départ pour que les lumières soient déjà allumées, gère les rues fermées et le stationnement et vous ramène à l’hôtel ; l’excursion se déroule en anglais.",
            ],
          },
        ],
        cta: "Envie de voir les illuminations de plusieurs villes en une soirée ? Envoyez votre date : Pavel proposera un itinéraire et la meilleure heure de départ.",
      },
      be: {
        title: "Каляды на Мадэйры 2026: агні, калядныя вёскі, кірмашы і батлейкі па ўсёй выспе",
        seoTitle: "Каляды на Мадэйры 2026: агні, кірмашы, калядныя вёскі",
        description:
          "Калі ў Фуншале гараць агні, у якіх гарадах калядныя вёскі і кірмашы, дзе глядзець лепшыя батлейкі, сустрэць Дзеда Мароза і пакаштаваць мясцовыя лікёры — і як убачыць усё за адзін вечар.",
        lead: "Мадэйра святкуе Каляды з канца лістапада да сярэдзіны студзеня: амфітэатр Фуншала свеціцца, кожны горад адкрывае сваю калядную вёску ці кірмаш, а цэрквы і плошчы напаўняюцца батлейкамі. Вось сезон 2026/27 горад за горадам — з датамі, часам і парадамі, як убачыць найбольш за адзін вечар.",
        sections: [
          {
            heading: "Галоўнае",
            paragraphs: [],
            list: [
              "Рэгіянальная праграма: 1 снежня 2026 — 10 студзеня 2027",
              "Агні Фуншала: кожны вечар з 18:00 да 01:00, вакол Калядаў і Новага года — даўжэй",
              "Калядны кірмаш Фуншала: праспект Арыяга, 25 домікаў пад саламяным дахам, 1 снежня — 10 студзеня",
              "Ноч рынку (Noite do Mercado): 23 снежня на рынку Mercado dos Lavradores",
              "Санта-Крус і Камара-дэ-Лобуш запальваюць агні першымі, у канцы лістапада",
            ],
          },
          {
            heading: "Калі гараць агні",
            paragraphs: [
              "У Фуншале агні ахопліваюць цэнтр і ўвесь амфітэатр пагоркаў: вуліцы, плошчы, цэрквы, крэпасці, набярэжную і сады. Самыя прыгожыя месцы — Praça do Povo, набярэжная, Praça de Colombo, Largo do Chafariz, Largo do Phelps, вуліцы Fernão de Ornelas і Câmara Pestana.",
            ],
            list: [
              "Кожны вечар: 18:00 — 01:00, да 10 студзеня 2027",
              "25 і 30 снежня: да 04:00",
              "23, 24 і 31 снежня: да 06:00",
              "Порту-Санту (Віла-Бальейра): 18:00 — 01:00, 24 і 31 снежня да 04:00",
            ],
          },
          {
            heading: "Колькі выдаткоўвае выспа",
            paragraphs: [
              "Калядная ілюмінацыя — адна з галоўных турыстычных прывабнасцей Мадэйры, і бюджэты сур’ёзныя.",
            ],
            list: [
              "Рэгіянальная праграма Калядаў і Новага года: каля 4,7 млн € (разам з ілюмінацыяй карнавала), задзейнічана 2900 чалавек",
              "Дэкаратыўная ілюмінацыя на 2026/27 і 2027/28: каля 2,69 млн €; адна набярэжная — больш за 451 000 €, цэнтр Фуншала — больш за 401 000 €",
              "Санта-Крус: каля 500 000 лямпаў і амаль 40 км гірлянд у пяці парафіях",
              "Гарадская рада Фуншала ў 2025 годзе: 310 000 € на ўласную калядную праграму, акрамя рэгіянальнага бюджэту",
            ],
          },
          {
            heading: "Фуншал: што паглядзець",
            paragraphs: [],
            list: [
              "Калядны кірмаш (Mercadinho de Natal) на цэнтральнай алеі праспекта Арыяга: 25 домікаў пад саламяным дахам з рамёствамі, мясцовымі прысмакамі, раслінамі і трысняговым мёдам",
              "Батлейка ў натуральную велічыню каля кафедральнага сабора (Sé)",
              "Этнаграфічная вёска і гіганцкая батлейка над фантанам на Largo da Restauração",
              "Aldeia Natal для дзяцей на Praça do Município: 4 снежня — 6 студзеня, 10:00 — 20:00, з цягніком і гульнямі",
              "Natal na Praça на рынку Mercado dos Lavradores: 6, 13 і 20 снежня, 09:00 — 20:00",
              "Ноч рынку 23 снежня: рынак і вуліцы вакол працуюць дапазна, з музыкай, ежай і натоўпам",
            ],
          },
          {
            heading: "Калядныя вёскі і кірмашы па выспе",
            paragraphs: [
              "У кожнага муніцыпалітэта свая праграма, і невялікія гарады часта выглядаюць больш традыцыйна, чым Фуншал.",
            ],
            list: [
              "Санта-Крус: першы горад з агнямі (21 лістапада), відэамапінг на будынку ратушы і агні ва ўсіх пяці парафіях",
              "Камача: Дзень кірмашу 13 снежня — кулінарыя ўжывую, фальклор і прыезд Дзеда Мароза ў 16:00",
              "Камара-дэ-Лобуш: агні з 28 лістапада, адкрыццё з феерверкам з трох кропак; «Каляды на рынку» з прысмакамі, лікёрамі і рамёствамі; праграма да 17 студзеня",
              "Эштрэйту-дэ-Камара-дэ-Лобуш: свая Ноч рынку 22 снежня з 20:00",
              "Понта-ду-Сол: Vila Natal з 4 снежня, кірмаш больш чым з 40 рамеснікамі, канцэрты па пятніцах і суботах, майстэрні для дзяцей",
              "Рыбейра-Брава: адкрыццё Калядаў з відэамапінгам на ратушы; кірмаш на набярэжнай да 9 студзеня",
              "Калейта: муніцыпальная батлейка і агні з 4 снежня",
            ],
          },
          {
            heading: "Батлейкі (лапіньяш) і конкурс батлеек",
            paragraphs: [
              "Збіраць батлейку — адна з самых любімых калядных традыцый Мадэйры. Тыповыя мясцовыя формы — lapinha de escadinha (на прыступках) і rochinha, маленькі скалісты пейзаж паводле гор выспы, упрыгожаны зелянінай і садавінай.",
            ],
            list: [
              "Presépio Ecológico у вестыбюлі ратушы Фуншала: конкурс батлеек з другасных матэрыялаў; у 2025 годзе 19-ы конкурс сабраў 61 батлейку і 1022 удзельнікі",
              "Батлейка ў натуральную велічыню каля сабора і гіганцкая на Largo da Restauração",
              "Муніцыпальныя батлейкі ў Калейце і іншых гарадах і батлейкі ў парафіяльных цэрквах па ўсёй выспе",
            ],
          },
          {
            heading: "Дзед Мароз, дзеці і забавы",
            paragraphs: [],
            list: [
              "Aldeia Natal у Фуншале адкрылася прыездам Дзеда Мароза 4 снежня і працуе да 6 студзеня",
              "Камача: Дзед Мароз прыязджае 13 снежня ў 16:00",
              "Понта-ду-Сол: лісты Дзеду Марозу, майстэрні ўпрыгожванняў і яго прыезд падчас Vila Natal",
              "Камара-дэ-Лобуш: прыезд Дзеда Мароза і «Каляды на плошчы» з кірмашом і музыкай",
            ],
          },
          {
            heading: "Лікёры, понча і мадэра",
            paragraphs: [
              "На калядных кірмашах Мадэйры менш глінтвейну і больш мясцовых напояў: хатнія садавінныя лікёры, понча і віно мадэра, а да іх мядовы пірог (bolo de mel) і іншыя сезонныя прысмакі. На кірмашах Фуншала, Камара-дэ-Лобуша і Понта-ду-Сола звычайна можна пакаштаваць патрошку. Для сапраўднай дэгустацыі спалучыце вечар у цэнтры з візітам у Blandy’s Wine Lodge у Фуншале.",
            ],
          },
          {
            heading: "Як убачыць найбольш",
            paragraphs: [],
            list: [
              "Пачынайце ў прыцемках, каля 18:00, калі запальваюцца агні: праспект Арыяга, сабор і Largo da Restauração",
              "Падніміцеся на аглядную пляцоўку над горадам, напрыклад Піку-дуж-Барселуш, каб убачыць увесь асветлены амфітэатр і заліў",
              "Будні вечар значна спакайнейшы за выхадныя і дні каля 23 і 31 снежня",
              "Спалучыце Фуншал з Камара-дэ-Лобушам ці Санта-Крусам: абодва за 20–30 хвілін на машыне",
              "Каля Ночы рынку і Новага года многія вуліцы перакрыты, а прыпаркавацца ў цэнтры вельмі цяжка",
            ],
          },
          {
            heading: "Экскурсія «Калядныя агні» з Паўлам",
            paragraphs: [
              "Павел праводзіць 5-гадзінную экскурсію па калядных агнях уздоўж паўднёвага ўзбярэжжа: Машыку, Санта-Крус, Фуншал, Камара-дэ-Лобуш і Рыбейра-Брава за адзін вечар. Прыпынкі для фота і калядных кірмашоў, а ў Камара-дэ-Лобушы — храм з прыгожай калядной інсталяцыяй: фігуркі, вадзяны млын і мноства дэталяў. Павел падбярэ час старту, каб агні ўжо гарэлі, возьме на сябе перакрытыя вуліцы і паркоўку і прывязе вас назад да гатэля.",
            ],
          },
        ],
        cta: "Хочаце ўбачыць калядныя агні некалькіх гарадоў за адзін вечар? Напішыце дату — Павел прапануе маршрут і лепшы час старту.",
      },
      uk: {
        title:
          "Різдво на Мадейрі 2026: вогні, різдвяні містечка, ярмарки й вертепи по всьому острову",
        seoTitle: "Різдво на Мадейрі 2026: вогні, ярмарки, різдвяні містечка",
        description:
          "Коли у Фуншалі горять вогні, у яких містах різдвяні містечка й ярмарки, де дивитися найкращі вертепи, зустріти Санта-Клауса й скуштувати місцеві лікери — і як побачити все за один вечір.",
        lead: "Мадейра святкує Різдво з кінця листопада до середини січня: амфітеатр Фуншала світиться, кожне місто відкриває своє різдвяне містечко чи ярмарок, а церкви й площі наповнюються вертепами. Ось сезон 2026/27 місто за містом — з датами, часом і порадами, як побачити найбільше за один вечір.",
        sections: [
          {
            heading: "Головне",
            paragraphs: [],
            list: [
              "Регіональна програма: 1 грудня 2026 — 10 січня 2027",
              "Вогні Фуншала: щовечора з 18:00 до 01:00, довкола Різдва й Нового року — довше",
              "Різдвяний ярмарок Фуншала: проспект Арріага, 25 будиночків під солом’яним дахом, 1 грудня — 10 січня",
              "Ніч ринку (Noite do Mercado): 23 грудня на ринку Mercado dos Lavradores",
              "Санта-Круш і Камара-де-Лобуш запалюють вогні першими, наприкінці листопада",
            ],
          },
          {
            heading: "Коли горять вогні",
            paragraphs: [
              "У Фуншалі вогні охоплюють центр і весь амфітеатр пагорбів: вулиці, площі, церкви, фортеці, набережну й сади. Найгарніші місця — Praça do Povo, набережна, Praça de Colombo, Largo do Chafariz, Largo do Phelps, вулиці Fernão de Ornelas і Câmara Pestana.",
            ],
            list: [
              "Щовечора: 18:00 — 01:00, до 10 січня 2027",
              "25 і 30 грудня: до 04:00",
              "23, 24 і 31 грудня: до 06:00",
              "Порту-Санту (Віла-Балейра): 18:00 — 01:00, 24 і 31 грудня до 04:00",
            ],
          },
          {
            heading: "Скільки витрачає острів",
            paragraphs: [
              "Різдвяна ілюмінація — одна з головних туристичних принад Мадейри, і бюджети серйозні.",
            ],
            list: [
              "Регіональна програма Різдва й Нового року: близько 4,7 млн € (разом з ілюмінацією карнавалу), задіяно 2900 людей",
              "Декоративна ілюмінація на 2026/27 і 2027/28: близько 2,69 млн €; сама набережна — понад 451 000 €, центр Фуншала — понад 401 000 €",
              "Санта-Круш: близько 500 000 ламп і майже 40 км гірлянд у п’яти парафіях",
              "Міська рада Фуншала у 2025 році: 310 000 € на власну різдвяну програму, окрім регіонального бюджету",
            ],
          },
          {
            heading: "Фуншал: що подивитися",
            paragraphs: [],
            list: [
              "Різдвяний ярмарок (Mercadinho de Natal) на центральній алеї проспекту Арріага: 25 будиночків під солом’яним дахом із ремеслами, місцевими смаколиками, рослинами й тростинним медом",
              "Вертеп у натуральну величину біля кафедрального собору (Sé)",
              "Етнографічне містечко й гігантський вертеп над фонтаном на Largo da Restauração",
              "Aldeia Natal для дітей на Praça do Município: 4 грудня — 6 січня, 10:00 — 20:00, з потягом та іграми",
              "Natal na Praça на ринку Mercado dos Lavradores: 6, 13 і 20 грудня, 09:00 — 20:00",
              "Ніч ринку 23 грудня: ринок і вулиці довкола працюють допізна, з музикою, їжею й натовпом",
            ],
          },
          {
            heading: "Різдвяні містечка й ярмарки острова",
            paragraphs: [
              "Кожен муніципалітет має свою програму, і невеликі міста часто виглядають традиційніше за Фуншал.",
            ],
            list: [
              "Санта-Круш: перше місто з вогнями (21 листопада), відеомапінг на будівлі ратуші й вогні в усіх п’яти парафіях",
              "Камача: День ярмарку 13 грудня — кулінарія наживо, фольклор і приїзд Санта-Клауса о 16:00",
              "Камара-де-Лобуш: вогні з 28 листопада, відкриття з феєрверком із трьох точок; «Різдво на ринку» з солодощами, лікерами й ремеслами; програма до 17 січня",
              "Ештрейту-де-Камара-де-Лобуш: своя Ніч ринку 22 грудня з 20:00",
              "Понта-ду-Сол: Vila Natal з 4 грудня, ярмарок із понад 40 ремісниками, концерти по п’ятницях і суботах, майстерні для дітей",
              "Рібейра-Брава: відкриття Різдва з відеомапінгом на ратуші; ярмарок на набережній до 9 січня",
              "Калейта: муніципальний вертеп і вогні з 4 грудня",
            ],
          },
          {
            heading: "Вертепи (лапіньяш) і конкурс вертепів",
            paragraphs: [
              "Складати вертеп — одна з найулюбленіших різдвяних традицій Мадейри. Типові місцеві форми — lapinha de escadinha (на сходинках) і rochinha, маленький скелястий пейзаж за мотивами гір острова, прикрашений зеленню й фруктами.",
            ],
            list: [
              "Presépio Ecológico у вестибюлі ратуші Фуншала: конкурс вертепів із вторинних матеріалів; у 2025 році 19-й конкурс зібрав 61 вертеп і 1022 учасники",
              "Вертеп у натуральну величину біля собору й гігантський на Largo da Restauração",
              "Муніципальні вертепи в Калейті та інших містах і вертепи в парафіяльних церквах по всьому острову",
            ],
          },
          {
            heading: "Санта-Клаус, діти й розваги",
            paragraphs: [],
            list: [
              "Aldeia Natal у Фуншалі відкрилася приїздом Санта-Клауса 4 грудня й працює до 6 січня",
              "Камача: Санта-Клаус приїжджає 13 грудня о 16:00",
              "Понта-ду-Сол: листи Санта-Клаусу, майстерні прикрас і його приїзд під час Vila Natal",
              "Камара-де-Лобуш: приїзд Санта-Клауса й «Різдво на площі» з ярмарком і музикою",
            ],
          },
          {
            heading: "Лікери, понча й мадера",
            paragraphs: [
              "На різдвяних ярмарках Мадейри менше глінтвейну й більше місцевих напоїв: домашні фруктові лікери, понча й вино мадера, а до них медовий пиріг (bolo de mel) та інші сезонні солодощі. На ярмарках Фуншала, Камара-де-Лобуша й Понта-ду-Сола зазвичай можна скуштувати потроху. Для справжньої дегустації поєднайте вечір у центрі з візитом до Blandy’s Wine Lodge у Фуншалі.",
            ],
          },
          {
            heading: "Як побачити найбільше",
            paragraphs: [],
            list: [
              "Починайте в сутінках, близько 18:00, коли запалюються вогні: проспект Арріага, собор і Largo da Restauração",
              "Підніміться на оглядовий майданчик над містом, наприклад Піку-душ-Барселуш, щоб побачити весь освітлений амфітеатр і затоку",
              "Вечори буднів значно спокійніші за вихідні й дні довкола 23 і 31 грудня",
              "Поєднайте Фуншал із Камара-де-Лобушем чи Санта-Крушем: обидва за 20–30 хвилин автомобілем",
              "Довкола Ночі ринку й Нового року багато вулиць перекрито, а припаркуватися в центрі дуже важко",
            ],
          },
          {
            heading: "Екскурсія «Різдвяні вогні» з Павлом",
            paragraphs: [
              "Павло проводить 5-годинну екскурсію різдвяними вогнями вздовж південного узбережжя: Машику, Санта-Круш, Фуншал, Камара-де-Лобуш і Рібейра-Брава за один вечір. Зупинки для фото й різдвяних ярмарків, а в Камара-де-Лобуші — храм із гарною різдвяною інсталяцією: фігурки, водяний млин і безліч деталей. Павло підбере час старту, щоб вогні вже горіли, візьме на себе перекриті вулиці й паркування та привезе вас назад до готелю.",
            ],
          },
        ],
        cta: "Хочете побачити різдвяні вогні кількох міст за один вечір? Напишіть дату — Павло запропонує маршрут і найкращий час старту.",
      },
      ru: {
        title:
          "Рождество на Мадейре 2026: огни, рождественские деревни, ярмарки и вертепы по всему острову",
        seoTitle: "Рождество на Мадейре 2026: огни, ярмарки, рождественские деревни",
        description:
          "Когда в Фуншале горят огни, в каких городах рождественские деревни и ярмарки, где смотреть лучшие вертепы, встретить Санта-Клауса и попробовать местные ликёры — и как увидеть всё за один вечер.",
        lead: "Мадейра празднует Рождество с конца ноября до середины января: амфитеатр Фуншала светится, каждый город открывает свою рождественскую деревню или ярмарку, а церкви и площади наполняются вертепами. Вот сезон 2026/27 город за городом — с датами, временем и советами, как увидеть больше всего за один вечер.",
        sections: [
          {
            heading: "Главное",
            paragraphs: [],
            list: [
              "Региональная программа: 1 декабря 2026 — 10 января 2027",
              "Огни Фуншала: каждый вечер с 18:00 до 01:00, вокруг Рождества и Нового года — дольше",
              "Рождественская ярмарка Фуншала: проспект Арриага, 25 домиков под соломенной крышей, 1 декабря — 10 января",
              "Ночь рынка (Noite do Mercado): 23 декабря на рынке Mercado dos Lavradores",
              "Санта-Круш и Камара-де-Лобуш зажигают огни первыми, в конце ноября",
            ],
          },
          {
            heading: "Когда горят огни",
            paragraphs: [
              "В Фуншале огни охватывают центр и весь амфитеатр холмов: улицы, площади, церкви, крепости, набережную и сады. Самые красивые места — Praça do Povo, набережная, Praça de Colombo, Largo do Chafariz, Largo do Phelps, улицы Fernão de Ornelas и Câmara Pestana.",
            ],
            list: [
              "Каждый вечер: 18:00 — 01:00, до 10 января 2027",
              "25 и 30 декабря: до 04:00",
              "23, 24 и 31 декабря: до 06:00",
              "Порту-Санту (Вила-Балейра): 18:00 — 01:00, 24 и 31 декабря до 04:00",
            ],
          },
          {
            heading: "Сколько тратит остров",
            paragraphs: [
              "Рождественская иллюминация — одна из главных туристических приманок Мадейры, и бюджеты серьёзные.",
            ],
            list: [
              "Региональная программа Рождества и Нового года: около 4,7 млн € (вместе с иллюминацией карнавала), задействовано 2900 человек",
              "Декоративная иллюминация на 2026/27 и 2027/28: около 2,69 млн €; одна набережная — больше 451 000 €, центр Фуншала — больше 401 000 €",
              "Санта-Круш: около 500 000 ламп и почти 40 км гирлянд в пяти приходах",
              "Мэрия Фуншала в 2025 году: 310 000 € на собственную рождественскую программу, сверх регионального бюджета",
            ],
          },
          {
            heading: "Фуншал: что посмотреть",
            paragraphs: [],
            list: [
              "Рождественская ярмарка (Mercadinho de Natal) на центральной аллее проспекта Арриага: 25 домиков под соломенной крышей с ремёслами, местными угощениями, растениями и тростниковым мёдом",
              "Вертеп в натуральную величину у кафедрального собора (Sé)",
              "Этнографическая деревня и гигантский вертеп над фонтаном на Largo da Restauração",
              "Aldeia Natal для детей на Praça do Município: 4 декабря — 6 января, 10:00 — 20:00, с паровозиком и играми",
              "Natal na Praça на рынке Mercado dos Lavradores: 6, 13 и 20 декабря, 09:00 — 20:00",
              "Ночь рынка 23 декабря: рынок и улицы вокруг работают допоздна, с музыкой, едой и толпой",
            ],
          },
          {
            heading: "Рождественские деревни и ярмарки острова",
            paragraphs: [
              "У каждого муниципалитета своя программа, и небольшие города часто выглядят традиционнее Фуншала.",
            ],
            list: [
              "Санта-Круш: первый город с огнями (21 ноября), видеомаппинг на здании мэрии и огни во всех пяти приходах",
              "Камаша: День ярмарки 13 декабря — живая кулинария, фольклор и приезд Санта-Клауса в 16:00",
              "Камара-де-Лобуш: огни с 28 ноября, открытие с фейерверком из трёх точек; «Рождество на рынке» со сладостями, ликёрами и ремёслами; программа до 17 января",
              "Эштрейту-де-Камара-де-Лобуш: своя Ночь рынка 22 декабря с 20:00",
              "Понта-ду-Сол: Vila Natal с 4 декабря, ярмарка с более чем 40 мастерами, концерты по пятницам и субботам, мастер-классы для детей",
              "Рибейра-Брава: открытие Рождества с видеомаппингом на мэрии; ярмарка на набережной до 9 января",
              "Калета: муниципальный вертеп и огни с 4 декабря",
            ],
          },
          {
            heading: "Вертепы (лапиньяш) и конкурс вертепов",
            paragraphs: [
              "Собирать вертеп — одна из самых любимых рождественских традиций Мадейры. Типичные местные формы — lapinha de escadinha (на ступенях) и rochinha, маленький скалистый пейзаж по мотивам гор острова, украшенный зеленью и фруктами.",
            ],
            list: [
              "Presépio Ecológico в вестибюле мэрии Фуншала: конкурс вертепов из вторичных материалов; в 2025 году 19-й конкурс собрал 61 вертеп и 1022 участника",
              "Вертеп в натуральную величину у собора и гигантский на Largo da Restauração",
              "Муниципальные вертепы в Калете и других городах и вертепы в приходских церквях по всему острову",
            ],
          },
          {
            heading: "Санта-Клаус, дети и развлечения",
            paragraphs: [],
            list: [
              "Aldeia Natal в Фуншале открылась приездом Санта-Клауса 4 декабря и работает до 6 января",
              "Камаша: Санта-Клаус приезжает 13 декабря в 16:00",
              "Понта-ду-Сол: письма Санта-Клаусу, мастер-классы украшений и его приезд во время Vila Natal",
              "Камара-де-Лобуш: приезд Санта-Клауса и «Рождество на площади» с ярмаркой и музыкой",
            ],
          },
          {
            heading: "Ликёры, понча и мадера",
            paragraphs: [
              "На рождественских ярмарках Мадейры меньше глинтвейна и больше местных напитков: домашние фруктовые ликёры, понча и вино мадера, а к ним медовый пирог (bolo de mel) и другие сезонные сладости. На ярмарках Фуншала, Камара-де-Лобуша и Понта-ду-Сола обычно можно попробовать понемногу. Для настоящей дегустации совместите вечер в центре с визитом в Blandy’s Wine Lodge в Фуншале.",
            ],
          },
          {
            heading: "Как увидеть больше всего",
            paragraphs: [],
            list: [
              "Начинайте в сумерках, около 18:00, когда зажигаются огни: проспект Арриага, собор и Largo da Restauração",
              "Поднимитесь на смотровую площадку над городом, например Пику-душ-Барселуш, чтобы увидеть весь освещённый амфитеатр и залив",
              "Вечера будней намного спокойнее выходных и дней около 23 и 31 декабря",
              "Совместите Фуншал с Камара-де-Лобушем или Санта-Крушем: оба в 20–30 минутах на машине",
              "Вокруг Ночи рынка и Нового года многие улицы перекрыты, а припарковаться в центре очень трудно",
            ],
          },
          {
            heading: "Экскурсия «Рождественские огни» с Павлом",
            paragraphs: [
              "Павел проводит 5-часовую экскурсию по рождественским огням вдоль южного побережья: Машику, Санта-Круш, Фуншал, Камара-де-Лобуш и Рибейра-Брава за один вечер. Остановки для фото и рождественских ярмарок, а в Камара-де-Лобуше — храм с очень красивой рождественской инсталляцией: фигурки, водяная мельница и множество деталей. Павел подберёт время старта, чтобы огни уже горели, возьмёт на себя перекрытые улицы и парковку и привезёт вас обратно к отелю.",
            ],
          },
        ],
        cta: "Хотите увидеть рождественские огни нескольких городов за один вечер? Напишите дату — Павел предложит маршрут и лучшее время старта.",
      },
    },
  },
  {
    slug: "madeira-carnival-2027",
    updated: "2026-12-21",
    imageId: "carnival-funchal",
    relatedTours: ["funchal", "east-north", "family-west", "cruise-one"],
    sources: [
      {
        label: "Visit Madeira — Carnaval (event page)",
        url: "https://visitmadeira.com/pt/a-acontecer/eventos/carnaval/",
      },
      {
        label: "Visit Madeira — official tourist events calendar 2026–2028 (PDF)",
        url: "https://visitmadeira.com/media/xxzmwfqk/061026-calendario-animacao-turistica_-srtc-drt_-pt_2026-2028.pdf",
      },
      {
        label: "DNOTICIAS — 1,700 performers in the 2026 Funchal carnival parade, route",
        url: "https://www.dnoticias.pt/2026/2/14/481377-1700-folioes-animam-cortejo-alegorico-no-funchal/",
      },
      {
        label: "DNOTICIAS — Cortejo Trapalhão 2026 and parades in the eastern parishes",
        url: "https://www.dnoticias.pt/2026/2/17/481713-cortejo-trapalhao-anima-o-carnaval-no-funchal/",
      },
      {
        label: "Madeira Island Magazine — Carnaval 2025: where to buy grandstand tickets",
        url: "https://madeiraislandmagazine.pt/eventos/mim/2904-carnaval-da-madeira-2025",
      },
      {
        label: "JM Madeira — about 6,000 grandstand seats along the avenue (2026)",
        url: "https://www.jm-madeira.pt/not%C3%ADcias/regi-o/19664420/milhares-de-pessoas-aguardam-desfile-alegorico-com-fotos.html",
      },
      {
        label: "idealista — Carnaval da Madeira 2026: grandstand prices",
        url: "https://www.idealista.pt/news/node/73820",
      },
      {
        label: "Câmara Municipal do Funchal — road closures for the carnival parades",
        url: "https://www.funchal.pt/?p=37124",
      },
      {
        label: "Direção Regional da Cultura — Festa dos Compadres, Santana",
        url: "https://cultura.madeira.gov.pt/en/cultural-agenda-ing/6779-festa-dos-compadres-2025.html",
      },
    ],
    copy: {
      ru: {
        title: "Карнавал на Мадейре 2027: даты, парады в Фуншале и как их посмотреть",
        seoTitle: "Карнавал на Мадейре 2027: даты парадов в Фуншале",
        description:
          "Когда карнавал на Мадейре в 2027 году: большой парад 5 и 6 февраля, Cortejo Trapalhão 9 февраля, детский карнавал, праздник в Сантане. Маршрут, время, где встать и что успеть днём.",
        lead: "Карнавал на Мадейре в 2027 году пройдёт с 3 по 14 февраля, главные события — в центре Фуншала. Большой парад с платформами и костюмами впервые идёт два вечера подряд: в пятницу 5 и в субботу 6 февраля. Ниже — даты, маршрут, советы, где встать, и как совместить карнавал с поездкой по острову.",
        sections: [
          {
            heading: "Даты карнавала 2027",
            paragraphs: [
              "Даты взяты из официального календаря туристических событий Мадейры. Точное время начала публикуют в программе примерно за две-три недели до праздника — проверьте его ближе к поездке.",
            ],
            list: [
              "3–14 февраля — праздничная программа в нижнем городе Фуншала.",
              "4 февраля, четверг — детский карнавал и благотворительный карнавал в центре.",
              "5 и 6 февраля, пятница и суббота — большой карнавальный парад (Grande Cortejo Alegórico), вечером.",
              "9 февраля, вторник — сатирическое шествие Cortejo Trapalhão, днём.",
              "Праздник Compadres в Сантане — обычно открывает сезон, даты на 2027 год пока не объявлены.",
            ],
          },
          {
            heading: "Большой парад: маршрут и время",
            paragraphs: [
              "Парад идёт по набережной: старт на Avenida Francisco Sá Carneiro у порта, дальше через кольцо на Avenida do Mar e das Comunidades Madeirenses и до площади Praça da Autonomia. В 2026 году в нём участвовало около 1700 человек и больше десятка платформ, начало было в 20:00, шествие шло около трёх часов.",
              "В 2027 году парад впервые проходит два вечера. Программа одинаковая, поэтому можно выбрать вечер, который удобнее, а в пятницу людей обычно меньше, чем в субботу.",
              "Смотреть можно бесплатно стоя вдоль всего маршрута или сидя на платных трибунах — о билетах ниже.",
            ],
          },
          {
            heading: "Билеты на трибуны: где купить и какие места выбрать",
            paragraphs: [
              "Вдоль набережной ставят около 6000 сидячих мест на трибунах. В 2026 году билет стоил около 20 €. Стоя у ограждения смотреть бесплатно, но за спинами других видно плохо, поэтому, чтобы спокойно увидеть весь парад, лучше взять место на трибуне.",
              "Билеты продают карнавальные объединения, которые участвуют в параде, и туристический информационный пункт на Avenida Arriaga. В 2025 году он работал по будням с 9:00 до 19:00, по выходным с 9:00 до 15:30. Список объединений публикуют в официальной программе карнавала за две-три недели до праздника.",
            ],
            list: [
              "Покупайте билеты заранее, как только начнётся продажа: лучшие места разбирают первыми, а в день парада билетов может уже не быть — особенно в субботу и когда в порту стоят лайнеры.",
              "Берите первый ряд: танцоры идут по земле, и со второго-третьего ряда их закрывают головы впереди сидящих.",
              "Выбирайте трибуну ближе к началу шествия, у Avenida Francisco Sá Carneiro: парад доходит туда раньше, и вы раньше освободитесь вечером.",
            ],
          },
          {
            heading: "Cortejo Trapalhão — шествие, где участвует каждый",
            paragraphs: [
              "Во вторник, в последний день карнавала, по тому же маршруту идёт Cortejo Trapalhão. Это шуточное шествие с самодельными костюмами и сатирой на новости года. Записываться не нужно — можно просто нарядиться и пойти вместе со всеми. Начало обычно в 16:00, поэтому это хороший вариант для семей с детьми и для пассажиров круизных лайнеров, которые уходят из порта вечером.",
            ],
          },
          {
            heading: "Карнавал за пределами Фуншала",
            paragraphs: [
              "Свои шествия проходят почти во всех муниципалитетах острова, чаще всего во вторник днём. Например, в Канисале в 2026 году парад начался в 14:00 на набережной.",
              "Самый необычный праздник — Festa dos Compadres в Сантане на севере. Ему больше 50 лет: по улицам несут огромные куклы «кумы» и «кума», потом устраивают шуточный суд с приговором на злобу дня. Обычно праздник открывает карнавальный сезон, но в 2026 году его переносили, поэтому даты 2027 года лучше проверить отдельно.",
            ],
          },
          {
            heading: "Как смотреть парад: практические советы",
            paragraphs: [],
            list: [
              "Если смотрите стоя, приходите за час-полтора до начала: места у ограждения вдоль Avenida do Mar занимают рано.",
              "С середины дня в центре перекрывают дороги. Машину лучше оставить вне центра и дойти пешком или доехать на такси.",
              "Вечером в феврале у моря около 14–16 °C и бывает ветрено — возьмите кофту или лёгкую куртку.",
              "Рестораны у набережной в вечер парада заполнены — столик лучше забронировать заранее.",
              "С детьми удобнее сидеть на трибуне: ребёнку всё видно, не нужно стоять три часа в толпе.",
            ],
          },
          {
            heading: "Что успеть днём до вечернего парада",
            paragraphs: [
              "Парад начинается вечером, поэтому день свободен. Можно съездить на восток к мысу Понта-ди-Сан-Лоренсу и в Сантану или на запад к бассейнам Порту-Мониша и вернуться в Фуншал к 17–18 часам — останется время поужинать и занять место на набережной.",
              "Пассажирам лайнеров важно проверить время отхода: большинство судов уходит до начала вечернего парада. Тогда лучше рассчитывать на дневные события — Cortejo Trapalhão во вторник или праздничный центр днём.",
            ],
          },
          {
            heading: "Карнавальная еда",
            paragraphs: [
              "Во вторник перед Великим постом на Мадейре жарят маласадас — пышные пончики из дрожжевого теста, их посыпают сахаром или поливают медовым сиропом из сахарного тростника. На карнавальной ярмарке в центре продают также сонюш (sonhos), болу ду каку и шоколад.",
            ],
          },
        ],
        cta: "Будете на Мадейре в карнавал? Напишите даты — Павел подскажет, какой день выбрать для поездки по острову, чтобы вернуться в Фуншал к началу парада.",
      },
      en: {
        title: "Madeira Carnival 2027: dates, Funchal parades and how to watch them",
        seoTitle: "Madeira Carnival 2027: Parade Dates in Funchal",
        description:
          "When is Madeira Carnival 2027: the grand parade on 5 and 6 February, Cortejo Trapalhão on 9 February, the children's carnival and Santana's festival. Route, times, where to stand and what to do during the day.",
        lead: "Madeira Carnival 2027 runs from 3 to 14 February, with the main events in central Funchal. For the first time, the grand parade of floats and costumes takes place on two nights in a row: Friday 5 and Saturday 6 February. Below are the dates, the route, tips on where to stand, and how to combine the carnival with a day out on the island.",
        sections: [
          {
            heading: "Carnival dates 2027",
            paragraphs: [
              "The dates come from Madeira's official tourist events calendar. Start times are published in the programme about two to three weeks before the carnival, so check them closer to your trip.",
            ],
            list: [
              "3–14 February — festive programme in Funchal's lower town.",
              "Thursday 4 February — children's carnival and charity carnival in the centre.",
              "Friday 5 and Saturday 6 February — the grand carnival parade (Grande Cortejo Alegórico), in the evening.",
              "Tuesday 9 February — the satirical Cortejo Trapalhão, in the afternoon.",
              "Festa dos Compadres in Santana — usually opens the season; 2027 dates not announced yet.",
            ],
          },
          {
            heading: "The grand parade: route and times",
            paragraphs: [
              "The parade follows the seafront: it starts on Avenida Francisco Sá Carneiro by the port, goes through the roundabout onto Avenida do Mar e das Comunidades Madeirenses and ends at Praça da Autonomia. In 2026 about 1,700 people and more than ten floats took part; it started at 8 pm and lasted about three hours.",
              "In 2027 the parade runs on two nights for the first time. The programme is the same, so you can pick the evening that suits you; Friday is usually less crowded than Saturday.",
              "You can watch for free standing anywhere along the route, or sit in the paid grandstands — tickets are covered below.",
            ],
          },
          {
            heading: "Grandstand tickets: where to buy and which seats to choose",
            paragraphs: [
              "About 6,000 grandstand seats are set up along the seafront. In 2026 a ticket cost around €20. Standing at the barriers is free, but it is hard to see past other people, so if you want to watch the whole parade comfortably, take a grandstand seat.",
              "Tickets are sold by the carnival associations taking part in the parade and by the tourist information office on Avenida Arriaga. In 2025 it was open on weekdays from 9:00 to 19:00 and at weekends from 9:00 to 15:30. The list of associations is published in the official carnival programme two to three weeks before the event.",
            ],
            list: [
              "Buy tickets in advance, as soon as sales open: the best seats go first, and on parade day there may be none left — especially on Saturday and when cruise ships are in port.",
              "Take the front row: the dancers walk at street level, and from the second or third row the heads in front block them.",
              "Choose a grandstand near the start of the parade, by Avenida Francisco Sá Carneiro: the parade reaches it earlier, so your evening ends earlier too.",
            ],
          },
          {
            heading: "Cortejo Trapalhão — the parade anyone can join",
            paragraphs: [
              "On Tuesday, the last day of carnival, Cortejo Trapalhão follows the same route. It is a comic parade with home-made costumes and satire on the year's news. There is no sign-up: you can dress up and walk with everyone else. It usually starts at 4 pm, which makes it a good choice for families with children and for cruise passengers whose ship leaves in the evening.",
            ],
          },
          {
            heading: "Carnival outside Funchal",
            paragraphs: [
              "Almost every municipality on the island has its own parade, most often on Tuesday afternoon. In Caniçal, for example, the 2026 parade started at 2 pm on the seafront.",
              "The most unusual celebration is Festa dos Compadres in Santana, on the north coast. It is more than 50 years old: giant figures of the 'compadre' and 'comadre' are carried through the streets, followed by a mock trial with a verdict on current affairs. It usually opens the carnival season, but in 2026 it was moved, so check the 2027 dates separately.",
            ],
          },
          {
            heading: "How to watch the parade: practical tips",
            paragraphs: [],
            list: [
              "If you watch standing, arrive an hour to an hour and a half before the start: spots by the barriers along Avenida do Mar fill up early.",
              "Roads in the centre close from mid-afternoon. Leave the car outside the centre and walk in or take a taxi.",
              "February evenings by the sea are around 14–16 °C and can be windy — bring a sweater or a light jacket.",
              "Seafront restaurants are full on parade nights — book a table in advance.",
              "With children, a grandstand seat is easier: they can see everything and do not have to stand in the crowd for three hours.",
            ],
          },
          {
            heading: "What to do during the day before the evening parade",
            paragraphs: [
              "The parade starts in the evening, so the day is free. You can drive east to Ponta de São Lourenço and Santana, or west to the Porto Moniz pools, and be back in Funchal by 5–6 pm — with time for dinner and a spot on the seafront.",
              "Cruise passengers should check the departure time: most ships leave before the evening parade starts. In that case plan around the daytime events — Cortejo Trapalhão on Tuesday or the festive centre during the day.",
            ],
          },
          {
            heading: "Carnival food",
            paragraphs: [
              "On Shrove Tuesday Madeirans fry malassadas — fluffy yeast doughnuts rolled in sugar or drizzled with sugarcane honey. The carnival market in the centre also sells sonhos, bolo do caco and chocolate.",
            ],
          },
        ],
        cta: "Visiting Madeira during carnival? Send your dates — Pavel will suggest which day to take a tour of the island so you are back in Funchal in time for the parade.",
      },
      de: {
        title: "Karneval auf Madeira 2027: Termine, Umzüge in Funchal und Tipps zum Zuschauen",
        seoTitle: "Karneval Madeira 2027: Termine der Umzüge in Funchal",
        description:
          "Wann ist Karneval auf Madeira 2027: großer Umzug am 5. und 6. Februar, Cortejo Trapalhão am 9. Februar, Kinderkarneval und das Fest in Santana. Route, Uhrzeiten, beste Plätze und was man tagsüber machen kann.",
        lead: "Der Karneval auf Madeira 2027 dauert vom 3. bis 14. Februar, die wichtigsten Veranstaltungen finden im Zentrum von Funchal statt. Der große Umzug mit Motivwagen und Kostümen zieht zum ersten Mal an zwei Abenden hintereinander: Freitag, 5., und Samstag, 6. Februar. Hier finden Sie Termine, Route, Tipps zu den besten Plätzen und wie Sie den Karneval mit einem Ausflug auf der Insel verbinden.",
        sections: [
          {
            heading: "Karnevalstermine 2027",
            paragraphs: [
              "Die Termine stammen aus dem offiziellen Veranstaltungskalender Madeiras. Die genauen Uhrzeiten erscheinen im Programm etwa zwei bis drei Wochen vorher — prüfen Sie sie kurz vor der Reise.",
            ],
            list: [
              "3.–14. Februar — Festprogramm in der Unterstadt von Funchal.",
              "Donnerstag, 4. Februar — Kinderkarneval und Wohltätigkeitskarneval im Zentrum.",
              "Freitag, 5., und Samstag, 6. Februar — großer Karnevalsumzug (Grande Cortejo Alegórico), abends.",
              "Dienstag, 9. Februar — satirischer Umzug Cortejo Trapalhão, nachmittags.",
              "Festa dos Compadres in Santana — eröffnet meist die Saison, Termine für 2027 noch nicht bekannt.",
            ],
          },
          {
            heading: "Der große Umzug: Route und Uhrzeit",
            paragraphs: [
              "Der Umzug folgt der Uferpromenade: Start an der Avenida Francisco Sá Carneiro am Hafen, dann über den Kreisverkehr auf die Avenida do Mar e das Comunidades Madeirenses bis zur Praça da Autonomia. 2026 nahmen rund 1.700 Menschen und mehr als zehn Wagen teil; Beginn war um 20 Uhr, der Umzug dauerte etwa drei Stunden.",
              "2027 findet der Umzug erstmals an zwei Abenden statt. Das Programm ist gleich, Sie können also den passenden Abend wählen; am Freitag ist es meist weniger voll als am Samstag.",
              "Stehend können Sie entlang der ganzen Strecke kostenlos zuschauen oder auf den kostenpflichtigen Tribünen sitzen — mehr zu den Tickets unten.",
            ],
          },
          {
            heading: "Tribünentickets: wo kaufen und welche Plätze wählen",
            paragraphs: [
              "Entlang der Promenade stehen rund 6.000 Tribünenplätze. 2026 kostete ein Ticket etwa 20 €. An den Absperrungen ist Zuschauen kostenlos, aber hinter anderen sieht man schlecht — wer den ganzen Umzug in Ruhe sehen will, nimmt besser einen Tribünenplatz.",
              "Tickets verkaufen die am Umzug beteiligten Karnevalsvereine und die Touristeninformation an der Avenida Arriaga. 2025 war sie werktags von 9 bis 19 Uhr und am Wochenende von 9 bis 15:30 Uhr geöffnet. Die Liste der Vereine erscheint im offiziellen Karnevalsprogramm zwei bis drei Wochen vorher.",
            ],
            list: [
              "Kaufen Sie die Tickets im Voraus, sobald der Verkauf beginnt: Die besten Plätze sind zuerst weg, und am Umzugstag gibt es oft keine mehr — besonders samstags und wenn Kreuzfahrtschiffe im Hafen liegen.",
              "Nehmen Sie die erste Reihe: Die Tänzer laufen auf Straßenhöhe, und ab der zweiten oder dritten Reihe verdecken die Köpfe vor Ihnen die Sicht.",
              "Wählen Sie eine Tribüne nahe am Start des Umzugs, an der Avenida Francisco Sá Carneiro: Der Umzug erreicht sie früher, und Ihr Abend endet auch früher.",
            ],
          },
          {
            heading: "Cortejo Trapalhão — der Umzug für alle",
            paragraphs: [
              "Am Dienstag, dem letzten Karnevalstag, zieht der Cortejo Trapalhão über dieselbe Strecke. Ein lustiger Umzug mit selbstgemachten Kostümen und Satire auf die Nachrichten des Jahres. Anmelden muss man sich nicht — einfach verkleiden und mitlaufen. Beginn ist meist um 16 Uhr, ideal für Familien mit Kindern und für Kreuzfahrtgäste, deren Schiff abends ablegt.",
            ],
          },
          {
            heading: "Karneval außerhalb von Funchal",
            paragraphs: [
              "Fast jede Gemeinde der Insel hat ihren eigenen Umzug, meist am Dienstagnachmittag. In Caniçal begann der Umzug 2026 zum Beispiel um 14 Uhr an der Uferpromenade.",
              "Das ungewöhnlichste Fest ist die Festa dos Compadres in Santana an der Nordküste. Es ist über 50 Jahre alt: Riesenfiguren von „Compadre“ und „Comadre“ werden durch die Straßen getragen, danach folgt ein Scheingericht mit einem Urteil zu aktuellen Themen. Meist eröffnet es die Karnevalssaison, 2026 wurde es jedoch verschoben — prüfen Sie die Termine für 2027 gesondert.",
            ],
          },
          {
            heading: "Den Umzug ansehen: praktische Tipps",
            paragraphs: [],
            list: [
              "Wenn Sie stehend zuschauen, kommen Sie eine bis anderthalb Stunden vor Beginn: Die Plätze an den Absperrungen der Avenida do Mar sind früh besetzt.",
              "Ab dem Nachmittag sind die Straßen im Zentrum gesperrt. Parken Sie außerhalb und gehen Sie zu Fuß oder nehmen Sie ein Taxi.",
              "Februarabende am Meer haben etwa 14–16 °C und oft Wind — nehmen Sie einen Pullover oder eine leichte Jacke mit.",
              "Restaurants an der Promenade sind an Umzugsabenden voll — reservieren Sie vorher.",
              "Mit Kindern ist ein Tribünenplatz bequemer: Sie sehen alles und müssen nicht drei Stunden in der Menge stehen.",
            ],
          },
          {
            heading: "Was Sie tagsüber vor dem Abendumzug machen können",
            paragraphs: [
              "Der Umzug beginnt abends, der Tag ist also frei. Sie können nach Osten zur Ponta de São Lourenço und nach Santana oder nach Westen zu den Becken von Porto Moniz fahren und gegen 17–18 Uhr zurück in Funchal sein — mit Zeit fürs Abendessen und einen Platz an der Promenade.",
              "Kreuzfahrtgäste sollten die Abfahrtszeit prüfen: Die meisten Schiffe legen vor Beginn des Abendumzugs ab. Dann planen Sie besser mit den Veranstaltungen am Tag — dem Cortejo Trapalhão am Dienstag oder dem festlichen Zentrum tagsüber.",
            ],
          },
          {
            heading: "Karnevalsgebäck",
            paragraphs: [
              "Am Faschingsdienstag backen die Madeirer Malassadas aus — lockere Hefekrapfen mit Zucker oder Zuckerrohrhonig. Auf dem Karnevalsmarkt im Zentrum gibt es außerdem Sonhos, Bolo do Caco und Schokolade.",
            ],
          },
        ],
        cta: "Sind Sie zum Karneval auf Madeira? Schreiben Sie Ihre Daten — Pavel schlägt vor, an welchem Tag sich eine Inselfahrt lohnt, damit Sie rechtzeitig zum Umzug zurück in Funchal sind.",
      },
      fr: {
        title: "Carnaval de Madère 2027 : dates, défilés à Funchal et conseils pour y assister",
        seoTitle: "Carnaval de Madère 2027 : dates des défilés à Funchal",
        description:
          "Quand a lieu le carnaval de Madère 2027 : grand défilé les 5 et 6 février, Cortejo Trapalhão le 9 février, carnaval des enfants et fête de Santana. Parcours, horaires, où se placer et que faire en journée.",
        lead: "Le carnaval de Madère 2027 se tient du 3 au 14 février, avec les principaux événements dans le centre de Funchal. Pour la première fois, le grand défilé de chars et de costumes a lieu deux soirs de suite : vendredi 5 et samedi 6 février. Voici les dates, le parcours, des conseils pour bien se placer et comment combiner le carnaval avec une journée sur l'île.",
        sections: [
          {
            heading: "Dates du carnaval 2027",
            paragraphs: [
              "Les dates proviennent du calendrier officiel des événements touristiques de Madère. Les horaires sont publiés dans le programme deux à trois semaines avant la fête : vérifiez-les peu avant votre voyage.",
            ],
            list: [
              "Du 3 au 14 février — animations dans la ville basse de Funchal.",
              "Jeudi 4 février — carnaval des enfants et carnaval solidaire dans le centre.",
              "Vendredi 5 et samedi 6 février — grand défilé de carnaval (Grande Cortejo Alegórico), en soirée.",
              "Mardi 9 février — défilé satirique Cortejo Trapalhão, l'après-midi.",
              "Festa dos Compadres à Santana — ouvre en général la saison, dates 2027 pas encore annoncées.",
            ],
          },
          {
            heading: "Le grand défilé : parcours et horaires",
            paragraphs: [
              "Le défilé longe le front de mer : départ avenue Francisco Sá Carneiro près du port, puis par le rond-point sur l'Avenida do Mar e das Comunidades Madeirenses jusqu'à la Praça da Autonomia. En 2026, environ 1 700 personnes et plus de dix chars y ont participé ; il a commencé à 20 h et a duré environ trois heures.",
              "En 2027, le défilé a lieu pour la première fois sur deux soirs. Le programme est identique, vous pouvez donc choisir le soir qui vous convient ; le vendredi est en général moins bondé que le samedi.",
              "On peut regarder gratuitement debout tout au long du parcours, ou assis dans les tribunes payantes — les billets sont détaillés plus bas.",
            ],
          },
          {
            heading: "Billets pour les tribunes : où les acheter et quelles places choisir",
            paragraphs: [
              "Environ 6 000 places assises en tribune sont installées le long du front de mer. En 2026, un billet coûtait environ 20 €. Debout le long des barrières, c'est gratuit, mais on voit mal derrière les autres : pour profiter de tout le défilé, mieux vaut une place en tribune.",
              "Les billets sont vendus par les associations de carnaval qui participent au défilé et par l'office de tourisme de l'Avenida Arriaga. En 2025, il était ouvert en semaine de 9 h à 19 h et le week-end de 9 h à 15 h 30. La liste des associations est publiée dans le programme officiel deux à trois semaines avant la fête.",
            ],
            list: [
              "Achetez vos billets à l'avance, dès l'ouverture des ventes : les meilleures places partent en premier, et le jour du défilé il peut ne plus en rester — surtout le samedi et quand des paquebots sont au port.",
              "Prenez le premier rang : les danseurs défilent au niveau de la rue, et dès le deuxième ou troisième rang les têtes devant vous les cachent.",
              "Choisissez une tribune près du début du défilé, côté Avenida Francisco Sá Carneiro : le cortège y arrive plus tôt, et votre soirée se termine plus tôt aussi.",
            ],
          },
          {
            heading: "Cortejo Trapalhão — le défilé ouvert à tous",
            paragraphs: [
              "Le mardi, dernier jour du carnaval, le Cortejo Trapalhão emprunte le même parcours. C'est un défilé humoristique avec des costumes faits maison et de la satire sur l'actualité de l'année. Pas d'inscription : il suffit de se déguiser et de marcher avec les autres. Il commence en général à 16 h, idéal pour les familles avec enfants et pour les croisiéristes dont le navire part le soir.",
            ],
          },
          {
            heading: "Le carnaval hors de Funchal",
            paragraphs: [
              "Presque chaque commune de l'île a son propre défilé, le plus souvent le mardi après-midi. À Caniçal, par exemple, le défilé 2026 a commencé à 14 h sur le front de mer.",
              "La fête la plus originale est la Festa dos Compadres à Santana, sur la côte nord. Elle a plus de 50 ans : des figures géantes du « compadre » et de la « comadre » sont portées dans les rues, puis un faux procès rend un verdict sur l'actualité. Elle ouvre en général la saison du carnaval, mais en 2026 elle a été déplacée : vérifiez les dates 2027 à part.",
            ],
          },
          {
            heading: "Assister au défilé : conseils pratiques",
            paragraphs: [],
            list: [
              "Si vous regardez debout, arrivez une heure à une heure et demie avant le début : les places le long des barrières de l'Avenida do Mar partent tôt.",
              "Les rues du centre sont fermées dès l'après-midi. Laissez la voiture hors du centre et venez à pied ou en taxi.",
              "En février, les soirées au bord de la mer tournent autour de 14–16 °C et il peut y avoir du vent : prenez un pull ou une veste légère.",
              "Les restaurants du front de mer sont pleins les soirs de défilé : réservez une table à l'avance.",
              "Avec des enfants, une place en tribune est plus pratique : ils voient tout et n'ont pas à rester debout trois heures dans la foule.",
            ],
          },
          {
            heading: "Que faire en journée avant le défilé du soir",
            paragraphs: [
              "Le défilé commence le soir, la journée est donc libre. Vous pouvez aller à l'est vers la Ponta de São Lourenço et Santana, ou à l'ouest vers les piscines de Porto Moniz, et rentrer à Funchal vers 17–18 h — avec le temps de dîner et de trouver une place sur le front de mer.",
              "Les croisiéristes doivent vérifier l'heure de départ : la plupart des navires partent avant le début du défilé du soir. Prévoyez alors les événements de jour — le Cortejo Trapalhão le mardi ou le centre en fête dans la journée.",
            ],
          },
          {
            heading: "Les douceurs du carnaval",
            paragraphs: [
              "Le mardi gras, les Madériens font frire des malassadas — des beignets moelleux à la levure, roulés dans le sucre ou nappés de miel de canne. Le marché du carnaval dans le centre propose aussi des sonhos, du bolo do caco et du chocolat.",
            ],
          },
        ],
        cta: "Vous serez à Madère pendant le carnaval ? Envoyez vos dates — Pavel vous dira quel jour choisir pour un tour de l'île afin d'être de retour à Funchal à temps pour le défilé.",
      },
      uk: {
        title: "Карнавал на Мадейрі 2027: дати, паради у Фуншалі та як їх подивитися",
        seoTitle: "Карнавал на Мадейрі 2027: дати парадів у Фуншалі",
        description:
          "Коли карнавал на Мадейрі у 2027 році: великий парад 5 і 6 лютого, Cortejo Trapalhão 9 лютого, дитячий карнавал, свято в Сантані. Маршрут, час, де стати і що встигнути вдень.",
        lead: "Карнавал на Мадейрі у 2027 році триватиме з 3 по 14 лютого, головні події — у центрі Фуншала. Великий парад із платформами й костюмами вперше йде два вечори поспіль: у п’ятницю 5 і в суботу 6 лютого. Нижче — дати, маршрут, поради, де стати, і як поєднати карнавал із поїздкою островом.",
        sections: [
          {
            heading: "Дати карнавалу 2027",
            paragraphs: [
              "Дати взято з офіційного календаря туристичних подій Мадейри. Точний час початку публікують у програмі приблизно за два-три тижні до свята — перевірте його ближче до поїздки.",
            ],
            list: [
              "3–14 лютого — святкова програма в нижньому місті Фуншала.",
              "4 лютого, четвер — дитячий карнавал і благодійний карнавал у центрі.",
              "5 і 6 лютого, п’ятниця і субота — великий карнавальний парад (Grande Cortejo Alegórico), увечері.",
              "9 лютого, вівторок — сатирична хода Cortejo Trapalhão, вдень.",
              "Свято Compadres у Сантані — зазвичай відкриває сезон, дати на 2027 рік ще не оголошено.",
            ],
          },
          {
            heading: "Великий парад: маршрут і час",
            paragraphs: [
              "Парад іде набережною: старт на Avenida Francisco Sá Carneiro біля порту, далі через кільце на Avenida do Mar e das Comunidades Madeirenses і до площі Praça da Autonomia. У 2026 році в ньому брали участь близько 1700 людей і понад десяток платформ, початок був о 20:00, хода тривала близько трьох годин.",
              "У 2027 році парад уперше проходить два вечори. Програма однакова, тож можна обрати зручніший вечір, а в п’ятницю людей зазвичай менше, ніж у суботу.",
              "Дивитися можна безкоштовно стоячи вздовж усього маршруту або сидячи на платних трибунах — про квитки нижче.",
            ],
          },
          {
            heading: "Квитки на трибуни: де купити і які місця обрати",
            paragraphs: [
              "Уздовж набережної ставлять близько 6000 сидячих місць на трибунах. У 2026 році квиток коштував близько 20 €. Стоячи біля огорожі дивитися безкоштовно, але з-за спин інших видно погано, тож, щоб спокійно побачити весь парад, краще взяти місце на трибуні.",
              "Квитки продають карнавальні об’єднання, які беруть участь у параді, і туристичний інформаційний пункт на Avenida Arriaga. У 2025 році він працював у будні з 9:00 до 19:00, у вихідні з 9:00 до 15:30. Список об’єднань публікують в офіційній програмі карнавалу за два-три тижні до свята.",
            ],
            list: [
              "Купуйте квитки заздалегідь, щойно почнеться продаж: найкращі місця розбирають першими, а в день параду квитків може вже не бути — особливо в суботу і коли в порту стоять лайнери.",
              "Беріть перший ряд: танцюристи йдуть по землі, і з другого-третього ряду їх закривають голови тих, хто сидить попереду.",
              "Обирайте трибуну ближче до початку ходи, біля Avenida Francisco Sá Carneiro: парад доходить туди раніше, і ви раніше звільнитеся ввечері.",
            ],
          },
          {
            heading: "Cortejo Trapalhão — хода, де бере участь кожен",
            paragraphs: [
              "У вівторок, в останній день карнавалу, тим самим маршрутом іде Cortejo Trapalhão. Це жартівлива хода із саморобними костюмами та сатирою на новини року. Записуватися не треба — можна просто вбратися й піти разом з усіма. Початок зазвичай о 16:00, тому це гарний варіант для сімей із дітьми та для пасажирів круїзних лайнерів, які виходять із порту ввечері.",
            ],
          },
          {
            heading: "Карнавал за межами Фуншала",
            paragraphs: [
              "Свої ходи проходять майже в усіх муніципалітетах острова, найчастіше у вівторок удень. Наприклад, у Канісалі у 2026 році парад почався о 14:00 на набережній.",
              "Найнезвичайніше свято — Festa dos Compadres у Сантані на півночі. Йому понад 50 років: вулицями несуть величезні ляльки «кума» й «куми», потім влаштовують жартівливий суд із вироком на злобу дня. Зазвичай свято відкриває карнавальний сезон, але у 2026 році його переносили, тож дати 2027 року краще перевірити окремо.",
            ],
          },
          {
            heading: "Як дивитися парад: практичні поради",
            paragraphs: [],
            list: [
              "Якщо дивитеся стоячи, приходьте за годину-півтори до початку: місця біля огорожі вздовж Avenida do Mar займають рано.",
              "Із середини дня в центрі перекривають дороги. Машину краще залишити поза центром і дійти пішки або доїхати на таксі.",
              "Увечері в лютому біля моря близько 14–16 °C і буває вітряно — візьміть светр або легку куртку.",
              "Ресторани біля набережної у вечір параду заповнені — столик краще забронювати заздалегідь.",
              "Із дітьми зручніше сидіти на трибуні: дитині все видно, і не треба стояти три години в натовпі.",
            ],
          },
          {
            heading: "Що встигнути вдень до вечірнього параду",
            paragraphs: [
              "Парад починається ввечері, тож день вільний. Можна з’їздити на схід до мису Понта-ді-Сан-Лоренсу і в Сантану або на захід до басейнів Порту-Моніша і повернутися у Фуншал до 17–18 години — залишиться час повечеряти й зайняти місце на набережній.",
              "Пасажирам лайнерів варто перевірити час відходу: більшість суден іде до початку вечірнього параду. Тоді краще розраховувати на денні події — Cortejo Trapalhão у вівторок або святковий центр удень.",
            ],
          },
          {
            heading: "Карнавальна їжа",
            paragraphs: [
              "У вівторок перед Великим постом на Мадейрі смажать маласадаш — пишні пончики з дріжджового тіста, їх посипають цукром або поливають медовим сиропом із цукрової тростини. На карнавальному ярмарку в центрі продають також сонюш (sonhos), болу ду каку і шоколад.",
            ],
          },
        ],
        cta: "Будете на Мадейрі під час карнавалу? Напишіть дати — Павло підкаже, який день обрати для поїздки островом, щоб повернутися у Фуншал до початку параду.",
      },
      be: {
        title: "Карнавал на Мадэйры 2027: даты, парады ў Фуншале і як іх паглядзець",
        seoTitle: "Карнавал на Мадэйры 2027: даты парадаў у Фуншале",
        description:
          "Калі карнавал на Мадэйры ў 2027 годзе: вялікі парад 5 і 6 лютага, Cortejo Trapalhão 9 лютага, дзіцячы карнавал, свята ў Сантане. Маршрут, час, дзе стаць і што паспець удзень.",
        lead: "Карнавал на Мадэйры ў 2027 годзе пройдзе з 3 па 14 лютага, галоўныя падзеі — у цэнтры Фуншала. Вялікі парад з платформамі і касцюмамі ўпершыню ідзе два вечары запар: у пятніцу 5 і ў суботу 6 лютага. Ніжэй — даты, маршрут, парады, дзе стаць, і як спалучыць карнавал з паездкай па востраве.",
        sections: [
          {
            heading: "Даты карнавалу 2027",
            paragraphs: [
              "Даты ўзятыя з афіцыйнага календара турыстычных падзей Мадэйры. Дакладны час пачатку публікуюць у праграме прыкладна за два-тры тыдні да свята — праверце яго бліжэй да паездкі.",
            ],
            list: [
              "3–14 лютага — святочная праграма ў ніжнім горадзе Фуншала.",
              "4 лютага, чацвер — дзіцячы карнавал і дабрачынны карнавал у цэнтры.",
              "5 і 6 лютага, пятніца і субота — вялікі карнавальны парад (Grande Cortejo Alegórico), увечары.",
              "9 лютага, аўторак — сатырычнае шэсце Cortejo Trapalhão, удзень.",
              "Свята Compadres у Сантане — звычайна адкрывае сезон, даты на 2027 год пакуль не абвешчаныя.",
            ],
          },
          {
            heading: "Вялікі парад: маршрут і час",
            paragraphs: [
              "Парад ідзе па набярэжнай: старт на Avenida Francisco Sá Carneiro каля порта, далей праз кальцо на Avenida do Mar e das Comunidades Madeirenses і да плошчы Praça da Autonomia. У 2026 годзе ў ім удзельнічала каля 1700 чалавек і больш за дзясятак платформаў, пачатак быў а 20:00, шэсце ішло каля трох гадзін.",
              "У 2027 годзе парад упершыню праходзіць два вечары. Праграма аднолькавая, таму можна выбраць зручны вечар, а ў пятніцу людзей звычайна менш, чым у суботу.",
              "Глядзець можна бясплатна стоячы ўздоўж усяго маршруту або седзячы на платных трыбунах — пра білеты ніжэй.",
            ],
          },
          {
            heading: "Білеты на трыбуны: дзе купіць і якія месцы выбраць",
            paragraphs: [
              "Уздоўж набярэжнай ставяць каля 6000 сядзячых месцаў на трыбунах. У 2026 годзе білет каштаваў каля 20 €. Стоячы ля агароджы глядзець бясплатна, але з-за спін іншых відаць дрэнна, таму, каб спакойна ўбачыць увесь парад, лепш узяць месца на трыбуне.",
              "Білеты прадаюць карнавальныя аб’яднанні, якія ўдзельнічаюць у парадзе, і турыстычны інфармацыйны пункт на Avenida Arriaga. У 2025 годзе ён працаваў у будні з 9:00 да 19:00, у выхадныя з 9:00 да 15:30. Спіс аб’яднанняў публікуюць у афіцыйнай праграме карнавалу за два-тры тыдні да свята.",
            ],
            list: [
              "Купляйце білеты загадзя, як толькі пачнецца продаж: лепшыя месцы разбіраюць першымі, а ў дзень парада білетаў можа ўжо не быць — асабліва ў суботу і калі ў порце стаяць лайнеры.",
              "Бярыце першы рад: танцоры ідуць па зямлі, і з другога-трэцяга рада іх закрываюць галовы тых, хто сядзіць наперадзе.",
              "Выбірайце трыбуну бліжэй да пачатку шэсця, ля Avenida Francisco Sá Carneiro: парад даходзіць туды раней, і вы раней вызваліцеся ўвечары.",
            ],
          },
          {
            heading: "Cortejo Trapalhão — шэсце, дзе ўдзельнічае кожны",
            paragraphs: [
              "У аўторак, у апошні дзень карнавалу, па тым жа маршруце ідзе Cortejo Trapalhão. Гэта жартоўнае шэсце з самаробнымі касцюмамі і сатырай на навіны года. Запісвацца не трэба — можна проста перапрануцца і пайсці разам з усімі. Пачатак звычайна а 16:00, таму гэта добры варыянт для сем’яў з дзецьмі і для пасажыраў круізных лайнераў, якія выходзяць з порта ўвечары.",
            ],
          },
          {
            heading: "Карнавал за межамі Фуншала",
            paragraphs: [
              "Свае шэсці праходзяць амаль ва ўсіх муніцыпалітэтах вострава, часцей за ўсё ў аўторак удзень. Напрыклад, у Канісале ў 2026 годзе парад пачаўся а 14:00 на набярэжнай.",
              "Самае незвычайнае свята — Festa dos Compadres у Сантане на поўначы. Яму больш за 50 гадоў: па вуліцах нясуць вялізныя лялькі «кума» і «кумы», потым ладзяць жартоўны суд з прысудам на тэму дня. Звычайна свята адкрывае карнавальны сезон, але ў 2026 годзе яго пераносілі, таму даты 2027 года лепш праверыць асобна.",
            ],
          },
          {
            heading: "Як глядзець парад: практычныя парады",
            paragraphs: [],
            list: [
              "Калі глядзіце стоячы, прыходзьце за гадзіну-паўтары да пачатку: месцы ля агароджы ўздоўж Avenida do Mar займаюць рана.",
              "З сярэдзіны дня ў цэнтры перакрываюць дарогі. Машыну лепш пакінуць па-за цэнтрам і дайсці пешшу або даехаць на таксі.",
              "Увечары ў лютым ля мора каля 14–16 °C і бывае ветрана — вазьміце світэр або лёгкую куртку.",
              "Рэстараны ля набярэжнай у вечар парада запоўненыя — столік лепш забраніраваць загадзя.",
              "З дзецьмі зручней сядзець на трыбуне: дзіцяці ўсё відаць, і не трэба стаяць тры гадзіны ў натоўпе.",
            ],
          },
          {
            heading: "Што паспець удзень да вячэрняга парада",
            paragraphs: [
              "Парад пачынаецца ўвечары, таму дзень вольны. Можна з’ездзіць на ўсход да мыса Понта-дзі-Сан-Ларэнсу і ў Сантану або на захад да басейнаў Порту-Моніша і вярнуцца ў Фуншал да 17–18 гадзін — застанецца час павячэраць і заняць месца на набярэжнай.",
              "Пасажырам лайнераў варта праверыць час адыходу: большасць суднаў сыходзіць да пачатку вячэрняга парада. Тады лепш разлічваць на дзённыя падзеі — Cortejo Trapalhão у аўторак або святочны цэнтр удзень.",
            ],
          },
          {
            heading: "Карнавальная ежа",
            paragraphs: [
              "У аўторак перад Вялікім постам на Мадэйры смажаць маласадаш — пышныя пончыкі з дражджавога цеста, іх пасыпаюць цукрам або паліваюць мядовым сіропам з цукровага трыснёгу. На карнавальным кірмашы ў цэнтры прадаюць таксама сонюш (sonhos), болу ду каку і шакалад.",
            ],
          },
        ],
        cta: "Будзеце на Мадэйры ў карнавал? Напішыце даты — Павел падкажа, які дзень выбраць для паездкі па востраве, каб вярнуцца ў Фуншал да пачатку парада.",
      },
    },
  },
  {
    slug: "madeira-weather-by-month",
    updated: "2026-12-21",
    imageId: "own-pico-arieiro",
    relatedTours: ["sunrise", "east-north", "family-west", "whole-island"],
    sources: [
      {
        label: "IPMA — Climate normals 1991–2020, Funchal station (PDF)",
        url: "https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_FUNCHAL.pdf",
      },
      {
        label: "IPMA — Climate bulletin, Madeira, February 2026 (PDF)",
        url: "https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20260317/kmcCogIZSlckPMvCGHJD/cli_20260201_20260228_pcl_mm_md_pt.pdf",
      },
      {
        label: "IPMA — Climate bulletin summary, Madeira, March 2026 (PDF)",
        url: "https://www.ipma.pt/pt/media/noticias/documentos/2026/Resumo_RAMadeira_marco_2026.pdf",
      },
      {
        label: "weather2travel — Sea temperature in Funchal by month",
        url: "https://weather2travel.com/madeira/climate/?Units=0",
      },
    ],
    copy: {
      ru: {
        title: "Погода на Мадейре по месяцам: температура, вода, дожди и что взять с собой",
        seoTitle: "Погода на Мадейре по месяцам: температура воздуха и воды",
        description:
          "Какая погода на Мадейре в каждом месяце: температура днём и ночью, вода, дождливые дни. Чем отличаются юг, север и горы, какая Мадейра зимой, когда лучше ехать и что взять с собой.",
        lead: "На Мадейре нет резкой смены сезонов: в Фуншале зимой днём около 20 °C, летом — около 26 °C. Но остров гористый, и погода в один и тот же день сильно отличается на юге, на севере и на вершинах. Здесь — средние данные по месяцам от португальской метеослужбы IPMA и практические советы, как планировать поездки.",
        sections: [
          {
            heading: "Климат Мадейры коротко",
            paragraphs: [
              "Средняя температура в Фуншале за год — 20 °C. Самый прохладный месяц — февраль, самый тёплый — август, разница между ними всего около 7 градусов. Почти все дожди приходятся на период с октября по март, а с июня по август их почти нет.",
              "Важнее сезона — где вы находитесь. Южный берег с Фуншалом закрыт горами от северных ветров и самый сухой и тёплый. Север прохладнее и влажнее, а на высоте 1500–1800 метров даже летом бывает холодно.",
            ],
          },
          {
            heading: "Погода в Фуншале по месяцам",
            paragraphs: [
              "Температура воздуха и осадки — средние значения IPMA за 1991–2020 годы, температура воды — средняя по многолетним наблюдениям.",
            ],
            list: [
              "Январь: днём 20 °C, ночью 14 °C, вода около 18 °C, дождь примерно 6 дней в месяц.",
              "Февраль: днём 20 °C, ночью 14 °C, вода около 18 °C, дождь около 6 дней.",
              "Март: днём 21 °C, ночью 14 °C, вода около 18 °C, дождь около 6 дней.",
              "Апрель: днём 21 °C, ночью 15 °C, вода около 18 °C, дождь около 5 дней.",
              "Май: днём 22 °C, ночью 16 °C, вода около 19 °C, дождь около 3 дней.",
              "Июнь: днём 24 °C, ночью 18 °C, вода около 21 °C, дождь около 1 дня.",
              "Июль: днём 25 °C, ночью 20 °C, вода около 22 °C, дождей почти нет.",
              "Август: днём 27 °C, ночью 21 °C, вода около 23 °C, дождей почти нет.",
              "Сентябрь: днём 27 °C, ночью 20 °C, вода около 24 °C, дождь около 3 дней.",
              "Октябрь: днём 25 °C, ночью 19 °C, вода около 23 °C, дождь около 7 дней.",
              "Ноябрь: днём 23 °C, ночью 17 °C, вода около 21 °C, дождь около 7 дней.",
              "Декабрь: днём 21 °C, ночью 16 °C, вода около 20 °C, дождь около 9 дней — самый дождливый месяц.",
            ],
          },
          {
            heading: "Юг, север и горы: три разные погоды",
            paragraphs: [
              "На севере, в Сантане или Порту-Монише, обычно на 3–4 градуса прохладнее, чем в Фуншале, и дожди идут чаще. Зато там самые зелёные леса и водопады.",
              "В горах у Пику-ду-Арейру средняя ночная температура в феврале — около 2–3 °C, зимой бывает иней и даже снег. Часто вершины поднимаются над облаками: внизу пасмурно, а наверху солнце. Бывает и наоборот — на перевалах туман, хотя на побережье ясно.",
              "Поэтому прогноз «дождь на Мадейре» мало что значит: почти всегда на острове есть место, где сухо. Важно смотреть погоду по районам и выбирать маршрут под неё в день поездки.",
            ],
          },
          {
            heading: "Мадейра зимой",
            paragraphs: [
              "С декабря по февраль в Фуншале днём 20–21 °C, ночью около 14–16 °C. Дождь идёт примерно 6–9 дней в месяц, обычно это ливни на несколько часов, а не затяжная непогода. Зимой проходят Рождество с огнями по всему Фуншалу, новогодний фейерверк и карнавал.",
              "Купаться в океане зимой можно, если вы привыкли к прохладной воде: около 18 °C. Удобнее всего — в природных и городских бассейнах с морской водой.",
              "Зимой чаще дуют сильные ветра, и в такие дни самолёты в аэропорту Мадейры иногда не могут сесть и уходят на запасной аэродром. Оставляйте запас в день вылета и не планируйте пересадки впритык.",
            ],
          },
          {
            heading: "Когда лучше ехать",
            paragraphs: [],
            list: [
              "Для пеших маршрутов и левад — апрель–июнь и сентябрь–октябрь: тепло, но не жарко, и дождей меньше, чем зимой.",
              "Для купания — с июля по октябрь, когда вода прогревается до 22–24 °C.",
              "Для цветов — апрель и май, в это время проходит Праздник цветов.",
              "Чтобы было меньше туристов — январь (после праздников) и ноябрь.",
            ],
          },
          {
            heading: "Что взять с собой",
            paragraphs: [],
            list: [
              "Одежду слоями: утром на побережье тепло, а через час в горах может быть на 10 градусов холоднее.",
              "Лёгкую непромокаемую куртку в любой сезон — на севере и в горах она пригодится даже летом.",
              "Тёплую куртку, шапку и перчатки, если едете встречать рассвет на Пику-ду-Арейру: до восхода там бывает около нуля.",
              "Закрытую обувь с хорошей подошвой для левад: тропы бывают мокрыми и скользкими.",
              "Солнцезащитный крем: солнце сильное круглый год, особенно на высоте.",
            ],
          },
          {
            heading: "Как подстроиться под погоду на месте",
            paragraphs: [
              "Утром смотрите прогноз IPMA по районам и веб-камеры на перевалах и вершинах — по ним видно, есть ли облака у Пику-ду-Арейру. Если на севере дождь, день лучше провести на юге или на западе, и наоборот.",
              "На частной экскурсии маршрут можно поменять в то же утро: Павел смотрит погоду и камеры и предлагает, в какую сторону ехать, чтобы день прошёл под солнцем.",
            ],
          },
        ],
        cta: "Напишите даты поездки — Павел подскажет, какие маршруты лучше подходят под погоду в это время года, и поменяет программу в день поездки, если погода изменится.",
      },
      en: {
        title: "Madeira weather by month: temperatures, sea, rain and what to pack",
        seoTitle: "Madeira Weather by Month: Air and Sea Temperatures",
        description:
          "What the weather is like on Madeira each month: day and night temperatures, sea temperature, rainy days. How the south, north and mountains differ, Madeira in winter, the best time to go and what to pack.",
        lead: "Madeira has no sharp seasons: Funchal sees about 20 °C during the day in winter and about 26 °C in summer. But the island is mountainous, and on the same day the weather on the south coast, the north coast and the peaks can be completely different. Here are the monthly averages from IPMA, Portugal's weather service, and practical tips for planning your days.",
        sections: [
          {
            heading: "Madeira's climate in brief",
            paragraphs: [
              "The average annual temperature in Funchal is 20 °C. The coolest month is February and the warmest is August, only about 7 degrees apart. Almost all the rain falls between October and March, and June to August is nearly dry.",
              "Where you are matters more than the season. The south coast around Funchal is sheltered from northern winds by the mountains and is the driest and warmest. The north is cooler and wetter, and at 1,500–1,800 metres it can be cold even in summer.",
            ],
          },
          {
            heading: "Funchal weather by month",
            paragraphs: [
              "Air temperatures and rainfall are IPMA averages for 1991–2020; sea temperatures are long-term averages.",
            ],
            list: [
              "January: 20 °C by day, 14 °C at night, sea about 18 °C, rain on about 6 days a month.",
              "February: 20 °C by day, 14 °C at night, sea about 18 °C, rain on about 6 days.",
              "March: 21 °C by day, 14 °C at night, sea about 18 °C, rain on about 6 days.",
              "April: 21 °C by day, 15 °C at night, sea about 18 °C, rain on about 5 days.",
              "May: 22 °C by day, 16 °C at night, sea about 19 °C, rain on about 3 days.",
              "June: 24 °C by day, 18 °C at night, sea about 21 °C, rain on about 1 day.",
              "July: 25 °C by day, 20 °C at night, sea about 22 °C, almost no rain.",
              "August: 27 °C by day, 21 °C at night, sea about 23 °C, almost no rain.",
              "September: 27 °C by day, 20 °C at night, sea about 24 °C, rain on about 3 days.",
              "October: 25 °C by day, 19 °C at night, sea about 23 °C, rain on about 7 days.",
              "November: 23 °C by day, 17 °C at night, sea about 21 °C, rain on about 7 days.",
              "December: 21 °C by day, 16 °C at night, sea about 20 °C, rain on about 9 days — the wettest month.",
            ],
          },
          {
            heading: "South, north and mountains: three kinds of weather",
            paragraphs: [
              "In the north, in Santana or Porto Moniz, it is usually 3–4 degrees cooler than in Funchal and it rains more often. That is also why the north has the greenest forests and the waterfalls.",
              "In the mountains around Pico do Areeiro the average February night is about 2–3 °C, and in winter there can be frost and even snow. The peaks often rise above the clouds: grey below, sunshine on top. It also works the other way — fog on the passes while the coast is clear.",
              "So a forecast of 'rain on Madeira' says little: there is almost always a dry part of the island. Check the forecast by area and choose the route on the day.",
            ],
          },
          {
            heading: "Madeira in winter",
            paragraphs: [
              "From December to February Funchal has 20–21 °C by day and about 14–16 °C at night. It rains on roughly 6–9 days a month, usually showers lasting a few hours rather than days of bad weather. Winter brings Christmas lights all over Funchal, the New Year fireworks and the carnival.",
              "Swimming in the ocean in winter is possible if you are used to cool water: about 18 °C. Natural rock pools and seawater lidos are the most comfortable places.",
              "Strong winds are more common in winter, and on those days planes sometimes cannot land at Madeira airport and divert. Leave some slack on your departure day and avoid tight connections.",
            ],
          },
          {
            heading: "When to go",
            paragraphs: [],
            list: [
              "For hiking and levadas — April to June and September to October: warm but not hot, with less rain than in winter.",
              "For swimming — July to October, when the sea warms to 22–24 °C.",
              "For flowers — April and May, when the Flower Festival takes place.",
              "For fewer tourists — January (after the holidays) and November.",
            ],
          },
          {
            heading: "What to pack",
            paragraphs: [],
            list: [
              "Layers: it is warm on the coast in the morning, and an hour later in the mountains it can be 10 degrees colder.",
              "A light waterproof jacket in any season — you will use it in the north and in the mountains even in summer.",
              "A warm jacket, hat and gloves if you go for sunrise on Pico do Areeiro: before dawn it can be around zero.",
              "Closed shoes with good soles for the levadas: the paths can be wet and slippery.",
              "Sunscreen: the sun is strong all year, especially at altitude.",
            ],
          },
          {
            heading: "How to work around the weather on the island",
            paragraphs: [
              "In the morning, check the IPMA forecast by area and the webcams on the passes and peaks — they show whether Pico do Areeiro is in cloud. If it rains in the north, spend the day in the south or west, and the other way round.",
              "On a private tour the route can change the same morning: Pavel checks the weather and the cameras and suggests which side of the island to head for so the day stays sunny.",
            ],
          },
        ],
        cta: "Send your travel dates — Pavel will suggest which routes suit the weather at that time of year and will adjust the plan on the day if the weather changes.",
      },
      de: {
        title: "Wetter auf Madeira nach Monaten: Temperaturen, Wasser, Regen und Packliste",
        seoTitle: "Madeira Wetter nach Monaten: Luft- und Wassertemperatur",
        description:
          "Wie das Wetter auf Madeira in jedem Monat ist: Temperaturen tags und nachts, Wassertemperatur, Regentage. Unterschiede zwischen Süden, Norden und Bergen, Madeira im Winter, beste Reisezeit und Packliste.",
        lead: "Madeira hat keine ausgeprägten Jahreszeiten: In Funchal sind es im Winter tagsüber etwa 20 °C, im Sommer etwa 26 °C. Die Insel ist aber gebirgig, und am selben Tag kann das Wetter an der Südküste, an der Nordküste und auf den Gipfeln ganz verschieden sein. Hier die Monatsmittel des portugiesischen Wetterdienstes IPMA und praktische Tipps für die Tagesplanung.",
        sections: [
          {
            heading: "Madeiras Klima in Kürze",
            paragraphs: [
              "Die Jahresmitteltemperatur in Funchal liegt bei 20 °C. Der kühlste Monat ist der Februar, der wärmste der August — nur etwa 7 Grad Unterschied. Fast der ganze Regen fällt zwischen Oktober und März, von Juni bis August ist es nahezu trocken.",
              "Wichtiger als die Jahreszeit ist, wo man sich befindet. Die Südküste um Funchal ist durch die Berge vor Nordwinden geschützt und am trockensten und wärmsten. Der Norden ist kühler und feuchter, und auf 1.500–1.800 Metern kann es selbst im Sommer kalt sein.",
            ],
          },
          {
            heading: "Wetter in Funchal nach Monaten",
            paragraphs: [
              "Lufttemperatur und Niederschlag sind IPMA-Mittelwerte 1991–2020, die Wassertemperatur ist ein langjähriges Mittel.",
            ],
            list: [
              "Januar: tagsüber 20 °C, nachts 14 °C, Wasser etwa 18 °C, an etwa 6 Tagen im Monat Regen.",
              "Februar: tagsüber 20 °C, nachts 14 °C, Wasser etwa 18 °C, etwa 6 Regentage.",
              "März: tagsüber 21 °C, nachts 14 °C, Wasser etwa 18 °C, etwa 6 Regentage.",
              "April: tagsüber 21 °C, nachts 15 °C, Wasser etwa 18 °C, etwa 5 Regentage.",
              "Mai: tagsüber 22 °C, nachts 16 °C, Wasser etwa 19 °C, etwa 3 Regentage.",
              "Juni: tagsüber 24 °C, nachts 18 °C, Wasser etwa 21 °C, etwa 1 Regentag.",
              "Juli: tagsüber 25 °C, nachts 20 °C, Wasser etwa 22 °C, fast kein Regen.",
              "August: tagsüber 27 °C, nachts 21 °C, Wasser etwa 23 °C, fast kein Regen.",
              "September: tagsüber 27 °C, nachts 20 °C, Wasser etwa 24 °C, etwa 3 Regentage.",
              "Oktober: tagsüber 25 °C, nachts 19 °C, Wasser etwa 23 °C, etwa 7 Regentage.",
              "November: tagsüber 23 °C, nachts 17 °C, Wasser etwa 21 °C, etwa 7 Regentage.",
              "Dezember: tagsüber 21 °C, nachts 16 °C, Wasser etwa 20 °C, etwa 9 Regentage — der nasseste Monat.",
            ],
          },
          {
            heading: "Süden, Norden und Berge: drei Wetterzonen",
            paragraphs: [
              "Im Norden, in Santana oder Porto Moniz, ist es meist 3–4 Grad kühler als in Funchal, und es regnet öfter. Deshalb gibt es dort die grünsten Wälder und die Wasserfälle.",
              "In den Bergen am Pico do Areeiro liegt die mittlere Nachttemperatur im Februar bei etwa 2–3 °C; im Winter gibt es Reif und sogar Schnee. Oft ragen die Gipfel über die Wolken: unten grau, oben Sonne. Es geht auch umgekehrt — Nebel auf den Pässen, während die Küste klar ist.",
              "Eine Vorhersage „Regen auf Madeira“ sagt daher wenig: Fast immer gibt es einen trockenen Teil der Insel. Schauen Sie die Vorhersage nach Regionen an und wählen Sie die Route am Tag selbst.",
            ],
          },
          {
            heading: "Madeira im Winter",
            paragraphs: [
              "Von Dezember bis Februar hat Funchal tagsüber 20–21 °C und nachts etwa 14–16 °C. An etwa 6–9 Tagen im Monat regnet es, meist Schauer für ein paar Stunden statt tagelangem Schlechtwetter. Im Winter gibt es die Weihnachtsbeleuchtung in ganz Funchal, das Silvesterfeuerwerk und den Karneval.",
              "Baden im Ozean ist im Winter möglich, wenn man kühles Wasser gewohnt ist: etwa 18 °C. Am angenehmsten sind die Naturschwimmbecken und Meerwasserbäder.",
              "Im Winter weht öfter starker Wind; an solchen Tagen können Flugzeuge am Flughafen Madeira manchmal nicht landen und weichen aus. Planen Sie am Abreisetag Puffer ein und vermeiden Sie knappe Anschlüsse.",
            ],
          },
          {
            heading: "Beste Reisezeit",
            paragraphs: [],
            list: [
              "Zum Wandern und für Levadas — April bis Juni und September bis Oktober: warm, aber nicht heiß, und weniger Regen als im Winter.",
              "Zum Baden — Juli bis Oktober, wenn sich das Meer auf 22–24 °C erwärmt.",
              "Für Blumen — April und Mai, wenn das Blumenfest stattfindet.",
              "Für weniger Touristen — Januar (nach den Feiertagen) und November.",
            ],
          },
          {
            heading: "Was einpacken",
            paragraphs: [],
            list: [
              "Kleidung im Zwiebellook: Morgens ist es an der Küste warm, eine Stunde später in den Bergen kann es 10 Grad kälter sein.",
              "Eine leichte Regenjacke zu jeder Jahreszeit — im Norden und in den Bergen braucht man sie auch im Sommer.",
              "Warme Jacke, Mütze und Handschuhe für den Sonnenaufgang am Pico do Areeiro: Vor Sonnenaufgang sind es dort oft um null Grad.",
              "Feste geschlossene Schuhe für die Levadas: Die Wege können nass und rutschig sein.",
              "Sonnencreme: Die Sonne ist das ganze Jahr stark, besonders in der Höhe.",
            ],
          },
          {
            heading: "So passen Sie sich vor Ort an das Wetter an",
            paragraphs: [
              "Schauen Sie morgens die IPMA-Vorhersage nach Regionen und die Webcams auf Pässen und Gipfeln an — dort sieht man, ob der Pico do Areeiro in Wolken liegt. Regnet es im Norden, verbringen Sie den Tag im Süden oder Westen, und umgekehrt.",
              "Bei einer privaten Tour lässt sich die Route am selben Morgen ändern: Pavel prüft Wetter und Kameras und schlägt vor, in welche Richtung es geht, damit der Tag sonnig bleibt.",
            ],
          },
        ],
        cta: "Schreiben Sie Ihre Reisedaten — Pavel sagt Ihnen, welche Routen zur Jahreszeit passen, und ändert das Programm am Tag selbst, wenn das Wetter umschlägt.",
      },
      fr: {
        title: "Météo à Madère mois par mois : températures, mer, pluie et quoi emporter",
        seoTitle: "Météo à Madère par mois : température de l'air et de la mer",
        description:
          "Le temps à Madère chaque mois : températures de jour et de nuit, température de la mer, jours de pluie. Différences entre le sud, le nord et la montagne, Madère en hiver, meilleure période et quoi emporter.",
        lead: "Madère n'a pas de saisons marquées : à Funchal il fait environ 20 °C le jour en hiver et environ 26 °C en été. Mais l'île est montagneuse, et le même jour le temps peut être très différent sur la côte sud, la côte nord et les sommets. Voici les moyennes mensuelles de l'IPMA, le service météo portugais, et des conseils pratiques pour organiser vos journées.",
        sections: [
          {
            heading: "Le climat de Madère en bref",
            paragraphs: [
              "La température moyenne annuelle à Funchal est de 20 °C. Le mois le plus frais est février, le plus chaud août, avec seulement 7 degrés d'écart environ. Presque toute la pluie tombe d'octobre à mars, et de juin à août il ne pleut presque pas.",
              "L'endroit compte plus que la saison. La côte sud autour de Funchal est protégée des vents du nord par les montagnes : c'est la plus sèche et la plus chaude. Le nord est plus frais et plus humide, et à 1 500–1 800 mètres il peut faire froid même en été.",
            ],
          },
          {
            heading: "La météo à Funchal mois par mois",
            paragraphs: [
              "Températures de l'air et pluie : moyennes IPMA 1991–2020 ; température de la mer : moyennes sur de nombreuses années.",
            ],
            list: [
              "Janvier : 20 °C le jour, 14 °C la nuit, mer à environ 18 °C, pluie environ 6 jours par mois.",
              "Février : 20 °C le jour, 14 °C la nuit, mer à environ 18 °C, environ 6 jours de pluie.",
              "Mars : 21 °C le jour, 14 °C la nuit, mer à environ 18 °C, environ 6 jours de pluie.",
              "Avril : 21 °C le jour, 15 °C la nuit, mer à environ 18 °C, environ 5 jours de pluie.",
              "Mai : 22 °C le jour, 16 °C la nuit, mer à environ 19 °C, environ 3 jours de pluie.",
              "Juin : 24 °C le jour, 18 °C la nuit, mer à environ 21 °C, environ 1 jour de pluie.",
              "Juillet : 25 °C le jour, 20 °C la nuit, mer à environ 22 °C, presque pas de pluie.",
              "Août : 27 °C le jour, 21 °C la nuit, mer à environ 23 °C, presque pas de pluie.",
              "Septembre : 27 °C le jour, 20 °C la nuit, mer à environ 24 °C, environ 3 jours de pluie.",
              "Octobre : 25 °C le jour, 19 °C la nuit, mer à environ 23 °C, environ 7 jours de pluie.",
              "Novembre : 23 °C le jour, 17 °C la nuit, mer à environ 21 °C, environ 7 jours de pluie.",
              "Décembre : 21 °C le jour, 16 °C la nuit, mer à environ 20 °C, environ 9 jours de pluie — le mois le plus pluvieux.",
            ],
          },
          {
            heading: "Sud, nord et montagne : trois météos différentes",
            paragraphs: [
              "Au nord, à Santana ou Porto Moniz, il fait en général 3 à 4 degrés de moins qu'à Funchal et il pleut plus souvent. C'est aussi pour cela que le nord a les forêts les plus vertes et les cascades.",
              "En montagne, près du Pico do Areeiro, la nuit moyenne de février tourne autour de 2–3 °C, et en hiver il peut y avoir du givre et même de la neige. Les sommets dépassent souvent les nuages : gris en bas, soleil en haut. L'inverse arrive aussi — brouillard sur les cols alors que la côte est dégagée.",
              "Une prévision « pluie sur Madère » ne dit donc pas grand-chose : il y a presque toujours une partie sèche de l'île. Regardez la prévision par zone et choisissez l'itinéraire le jour même.",
            ],
          },
          {
            heading: "Madère en hiver",
            paragraphs: [
              "De décembre à février, Funchal a 20–21 °C le jour et environ 14–16 °C la nuit. Il pleut environ 6 à 9 jours par mois, en général des averses de quelques heures plutôt que plusieurs jours de mauvais temps. L'hiver, ce sont les illuminations de Noël dans tout Funchal, le feu d'artifice du Nouvel An et le carnaval.",
              "On peut se baigner dans l'océan en hiver si l'on aime l'eau fraîche : environ 18 °C. Les piscines naturelles et les bassins d'eau de mer sont les plus agréables.",
              "Les vents forts sont plus fréquents en hiver, et ces jours-là les avions ne peuvent parfois pas atterrir à l'aéroport de Madère et sont déroutés. Gardez de la marge le jour du départ et évitez les correspondances serrées.",
            ],
          },
          {
            heading: "Quand partir",
            paragraphs: [],
            list: [
              "Pour la randonnée et les levadas — d'avril à juin et de septembre à octobre : il fait chaud sans excès, et il pleut moins qu'en hiver.",
              "Pour la baignade — de juillet à octobre, quand la mer atteint 22–24 °C.",
              "Pour les fleurs — avril et mai, pendant la Fête de la Fleur.",
              "Pour moins de touristes — janvier (après les fêtes) et novembre.",
            ],
          },
          {
            heading: "Quoi emporter",
            paragraphs: [],
            list: [
              "Des vêtements en couches : il fait chaud le matin sur la côte, et une heure plus tard en montagne il peut faire 10 degrés de moins.",
              "Une veste imperméable légère en toute saison — elle sert au nord et en montagne même en été.",
              "Une veste chaude, un bonnet et des gants pour le lever du soleil au Pico do Areeiro : avant l'aube, il fait souvent autour de zéro.",
              "Des chaussures fermées à bonne semelle pour les levadas : les sentiers peuvent être mouillés et glissants.",
              "De la crème solaire : le soleil est fort toute l'année, surtout en altitude.",
            ],
          },
          {
            heading: "S'adapter à la météo sur place",
            paragraphs: [
              "Le matin, consultez la prévision IPMA par zone et les webcams des cols et des sommets — elles montrent si le Pico do Areeiro est dans les nuages. S'il pleut au nord, passez la journée au sud ou à l'ouest, et inversement.",
              "Lors d'une excursion privée, l'itinéraire peut changer le matin même : Pavel regarde la météo et les caméras et propose de quel côté de l'île partir pour que la journée reste ensoleillée.",
            ],
          },
        ],
        cta: "Envoyez vos dates de voyage — Pavel vous dira quels itinéraires conviennent à la météo de la saison et adaptera le programme le jour même si le temps change.",
      },
      uk: {
        title: "Погода на Мадейрі по місяцях: температура, вода, дощі й що взяти з собою",
        seoTitle: "Погода на Мадейрі по місяцях: температура повітря і води",
        description:
          "Яка погода на Мадейрі щомісяця: температура вдень і вночі, вода, дощові дні. Чим відрізняються південь, північ і гори, яка Мадейра взимку, коли краще їхати і що взяти з собою.",
        lead: "На Мадейрі немає різкої зміни сезонів: у Фуншалі взимку вдень близько 20 °C, влітку — близько 26 °C. Але острів гористий, і погода того самого дня сильно відрізняється на півдні, на півночі та на вершинах. Тут — середні дані по місяцях від португальської метеослужби IPMA і практичні поради, як планувати поїздки.",
        sections: [
          {
            heading: "Клімат Мадейри коротко",
            paragraphs: [
              "Середня температура у Фуншалі за рік — 20 °C. Найпрохолодніший місяць — лютий, найтепліший — серпень, різниця між ними лише близько 7 градусів. Майже всі дощі припадають на жовтень–березень, а з червня по серпень їх майже немає.",
              "Важливіше за сезон — де ви перебуваєте. Південне узбережжя з Фуншалом закрите горами від північних вітрів і найсухіше та найтепліше. Північ прохолодніша й вологіша, а на висоті 1500–1800 метрів навіть улітку буває холодно.",
            ],
          },
          {
            heading: "Погода у Фуншалі по місяцях",
            paragraphs: [
              "Температура повітря й опади — середні значення IPMA за 1991–2020 роки, температура води — середня за багаторічними спостереженнями.",
            ],
            list: [
              "Січень: удень 20 °C, уночі 14 °C, вода близько 18 °C, дощ приблизно 6 днів на місяць.",
              "Лютий: удень 20 °C, уночі 14 °C, вода близько 18 °C, дощ близько 6 днів.",
              "Березень: удень 21 °C, уночі 14 °C, вода близько 18 °C, дощ близько 6 днів.",
              "Квітень: удень 21 °C, уночі 15 °C, вода близько 18 °C, дощ близько 5 днів.",
              "Травень: удень 22 °C, уночі 16 °C, вода близько 19 °C, дощ близько 3 днів.",
              "Червень: удень 24 °C, уночі 18 °C, вода близько 21 °C, дощ близько 1 дня.",
              "Липень: удень 25 °C, уночі 20 °C, вода близько 22 °C, дощів майже немає.",
              "Серпень: удень 27 °C, уночі 21 °C, вода близько 23 °C, дощів майже немає.",
              "Вересень: удень 27 °C, уночі 20 °C, вода близько 24 °C, дощ близько 3 днів.",
              "Жовтень: удень 25 °C, уночі 19 °C, вода близько 23 °C, дощ близько 7 днів.",
              "Листопад: удень 23 °C, уночі 17 °C, вода близько 21 °C, дощ близько 7 днів.",
              "Грудень: удень 21 °C, уночі 16 °C, вода близько 20 °C, дощ близько 9 днів — найдощовіший місяць.",
            ],
          },
          {
            heading: "Південь, північ і гори: три різні погоди",
            paragraphs: [
              "На півночі, у Сантані чи Порту-Моніші, зазвичай на 3–4 градуси прохолодніше, ніж у Фуншалі, і дощі йдуть частіше. Зате там найзеленіші ліси та водоспади.",
              "У горах біля Піку-ду-Арейру середня нічна температура в лютому — близько 2–3 °C, узимку буває іній і навіть сніг. Часто вершини піднімаються над хмарами: унизу похмуро, а нагорі сонце. Буває й навпаки — на перевалах туман, хоча на узбережжі ясно.",
              "Тому прогноз «дощ на Мадейрі» мало що означає: майже завжди на острові є місце, де сухо. Важливо дивитися погоду по районах і обирати маршрут під неї в день поїздки.",
            ],
          },
          {
            heading: "Мадейра взимку",
            paragraphs: [
              "З грудня по лютий у Фуншалі вдень 20–21 °C, уночі близько 14–16 °C. Дощ іде приблизно 6–9 днів на місяць, зазвичай це зливи на кілька годин, а не затяжна негода. Узимку — Різдво з вогнями по всьому Фуншалу, новорічний феєрверк і карнавал.",
              "Купатися в океані взимку можна, якщо ви звикли до прохолодної води: близько 18 °C. Найзручніше — у природних і міських басейнах із морською водою.",
              "Узимку частіше дмуть сильні вітри, і в такі дні літаки в аеропорту Мадейри іноді не можуть сісти й ідуть на запасний аеродром. Залишайте запас у день вильоту й не плануйте пересадки впритул.",
            ],
          },
          {
            heading: "Коли краще їхати",
            paragraphs: [],
            list: [
              "Для піших маршрутів і левад — квітень–червень і вересень–жовтень: тепло, але не спекотно, і дощів менше, ніж узимку.",
              "Для купання — з липня по жовтень, коли вода прогрівається до 22–24 °C.",
              "Для квітів — квітень і травень, у цей час проходить Свято квітів.",
              "Щоб було менше туристів — січень (після свят) і листопад.",
            ],
          },
          {
            heading: "Що взяти з собою",
            paragraphs: [],
            list: [
              "Одяг шарами: зранку на узбережжі тепло, а за годину в горах може бути на 10 градусів холодніше.",
              "Легку непромокальну куртку в будь-який сезон — на півночі та в горах вона знадобиться навіть улітку.",
              "Теплу куртку, шапку й рукавички, якщо їдете зустрічати світанок на Піку-ду-Арейру: до сходу сонця там буває близько нуля.",
              "Закрите взуття з доброю підошвою для левад: стежки бувають мокрими й слизькими.",
              "Сонцезахисний крем: сонце сильне цілий рік, особливо на висоті.",
            ],
          },
          {
            heading: "Як підлаштуватися під погоду на місці",
            paragraphs: [
              "Зранку дивіться прогноз IPMA по районах і вебкамери на перевалах та вершинах — по них видно, чи є хмари біля Піку-ду-Арейру. Якщо на півночі дощ, день краще провести на півдні чи заході, і навпаки.",
              "На приватній екскурсії маршрут можна змінити того ж ранку: Павло дивиться погоду й камери і пропонує, у який бік їхати, щоб день пройшов під сонцем.",
            ],
          },
        ],
        cta: "Напишіть дати поїздки — Павло підкаже, які маршрути найкраще підходять під погоду в цю пору року, і змінить програму в день поїздки, якщо погода зміниться.",
      },
      be: {
        title: "Надвор’е на Мадэйры па месяцах: тэмпература, вада, дажджы і што ўзяць з сабой",
        seoTitle: "Надвор’е на Мадэйры па месяцах: тэмпература паветра і вады",
        description:
          "Якое надвор’е на Мадэйры ў кожным месяцы: тэмпература ўдзень і ўначы, вада, дажджлівыя дні. Чым адрозніваюцца поўдзень, поўнач і горы, якая Мадэйра зімой, калі лепш ехаць і што ўзяць з сабой.",
        lead: "На Мадэйры няма рэзкай змены сезонаў: у Фуншале зімой удзень каля 20 °C, летам — каля 26 °C. Але востраў горысты, і надвор’е ў адзін і той жа дзень моцна адрозніваецца на поўдні, на поўначы і на вяршынях. Тут — сярэднія даныя па месяцах ад партугальскай метэаслужбы IPMA і практычныя парады, як планаваць паездкі.",
        sections: [
          {
            heading: "Клімат Мадэйры коратка",
            paragraphs: [
              "Сярэдняя тэмпература ў Фуншале за год — 20 °C. Самы халаднаваты месяц — люты, самы цёплы — жнівень, розніца паміж імі ўсяго каля 7 градусаў. Амаль усе дажджы прыпадаюць на кастрычнік–сакавік, а з чэрвеня па жнівень іх амаль няма.",
              "Важней за сезон — дзе вы знаходзіцеся. Паўднёвы бераг з Фуншалам закрыты гарамі ад паўночных вятроў і самы сухі і цёплы. Поўнач халаднейшая і вільготнейшая, а на вышыні 1500–1800 метраў нават летам бывае холадна.",
            ],
          },
          {
            heading: "Надвор’е ў Фуншале па месяцах",
            paragraphs: [
              "Тэмпература паветра і ападкі — сярэднія значэнні IPMA за 1991–2020 гады, тэмпература вады — сярэдняя па шматгадовых назіраннях.",
            ],
            list: [
              "Студзень: удзень 20 °C, уначы 14 °C, вада каля 18 °C, дождж прыкладна 6 дзён у месяц.",
              "Люты: удзень 20 °C, уначы 14 °C, вада каля 18 °C, дождж каля 6 дзён.",
              "Сакавік: удзень 21 °C, уначы 14 °C, вада каля 18 °C, дождж каля 6 дзён.",
              "Красавік: удзень 21 °C, уначы 15 °C, вада каля 18 °C, дождж каля 5 дзён.",
              "Травень: удзень 22 °C, уначы 16 °C, вада каля 19 °C, дождж каля 3 дзён.",
              "Чэрвень: удзень 24 °C, уначы 18 °C, вада каля 21 °C, дождж каля 1 дня.",
              "Ліпень: удзень 25 °C, уначы 20 °C, вада каля 22 °C, дажджоў амаль няма.",
              "Жнівень: удзень 27 °C, уначы 21 °C, вада каля 23 °C, дажджоў амаль няма.",
              "Верасень: удзень 27 °C, уначы 20 °C, вада каля 24 °C, дождж каля 3 дзён.",
              "Кастрычнік: удзень 25 °C, уначы 19 °C, вада каля 23 °C, дождж каля 7 дзён.",
              "Лістапад: удзень 23 °C, уначы 17 °C, вада каля 21 °C, дождж каля 7 дзён.",
              "Снежань: удзень 21 °C, уначы 16 °C, вада каля 20 °C, дождж каля 9 дзён — самы дажджлівы месяц.",
            ],
          },
          {
            heading: "Поўдзень, поўнач і горы: тры розныя надвор’і",
            paragraphs: [
              "На поўначы, у Сантане ці Порту-Монішы, звычайна на 3–4 градусы халадней, чым у Фуншале, і дажджы ідуць часцей. Затое там самыя зялёныя лясы і вадаспады.",
              "У гарах каля Піку-ду-Арэйру сярэдняя начная тэмпература ў лютым — каля 2–3 °C, зімой бывае іней і нават снег. Часта вяршыні ўздымаюцца над аблокамі: унізе пахмурна, а наверсе сонца. Бывае і наадварот — на перавалах туман, хоць на ўзбярэжжы ясна.",
              "Таму прагноз «дождж на Мадэйры» мала што значыць: амаль заўсёды на востраве ёсць месца, дзе суха. Важна глядзець надвор’е па раёнах і выбіраць маршрут пад яго ў дзень паездкі.",
            ],
          },
          {
            heading: "Мадэйра зімой",
            paragraphs: [
              "Са снежня па люты ў Фуншале ўдзень 20–21 °C, уначы каля 14–16 °C. Дождж ідзе прыкладна 6–9 дзён у месяц, звычайна гэта ліўні на некалькі гадзін, а не зацяжная непагадзь. Зімой — Каляды з агнямі па ўсім Фуншале, навагодні феерверк і карнавал.",
              "Купацца ў акіяне зімой можна, калі вы прывыклі да халаднаватай вады: каля 18 °C. Найзручней — у прыродных і гарадскіх басейнах з марской вадой.",
              "Зімой часцей дзьмуць моцныя вятры, і ў такія дні самалёты ў аэрапорце Мадэйры часам не могуць сесці і ідуць на запасны аэрадром. Пакідайце запас у дзень вылету і не планавайце перасадкі ўпрытык.",
            ],
          },
          {
            heading: "Калі лепш ехаць",
            paragraphs: [],
            list: [
              "Для пешых маршрутаў і левад — красавік–чэрвень і верасень–кастрычнік: цёпла, але не горача, і дажджоў менш, чым зімой.",
              "Для купання — з ліпеня па кастрычнік, калі вада праграваецца да 22–24 °C.",
              "Для кветак — красавік і травень, у гэты час праходзіць Свята кветак.",
              "Каб было менш турыстаў — студзень (пасля святаў) і лістапад.",
            ],
          },
          {
            heading: "Што ўзяць з сабой",
            paragraphs: [],
            list: [
              "Вопратку слаямі: раніцай на ўзбярэжжы цёпла, а праз гадзіну ў гарах можа быць на 10 градусаў халадней.",
              "Лёгкую непрамакальную куртку ў любы сезон — на поўначы і ў гарах яна спатрэбіцца нават летам.",
              "Цёплую куртку, шапку і пальчаткі, калі едзеце сустракаць світанак на Піку-ду-Арэйру: да ўсходу там бывае каля нуля.",
              "Закрыты абутак з добрай падэшвай для левад: сцежкі бываюць мокрымі і слізкімі.",
              "Сонцаахоўны крэм: сонца моцнае круглы год, асабліва на вышыні.",
            ],
          },
          {
            heading: "Як падладзіцца пад надвор’е на месцы",
            paragraphs: [
              "Раніцай глядзіце прагноз IPMA па раёнах і вэб-камеры на перавалах і вяршынях — па іх відаць, ці ёсць аблокі каля Піку-ду-Арэйру. Калі на поўначы дождж, дзень лепш правесці на поўдні ці захадзе, і наадварот.",
              "На прыватнай экскурсіі маршрут можна змяніць той жа раніцай: Павел глядзіць надвор’е і камеры і прапануе, у які бок ехаць, каб дзень прайшоў пад сонцам.",
            ],
          },
        ],
        cta: "Напішыце даты паездкі — Павел падкажа, якія маршруты лепш пасуюць пад надвор’е ў гэтую пару года, і зменіць праграму ў дзень паездкі, калі надвор’е зменіцца.",
      },
    },
  },
  {
    slug: "madeira-levada-walks-guide",
    updated: "2026-12-21",
    imageId: "levada",
    relatedTours: ["balcoes", "levada-25-fontes", "caldeirao-verde", "east-north"],
    sources: [
      {
        label: "UNESCO World Heritage Centre — Levadas of Madeira Island (Tentative List)",
        url: "https://whc.unesco.org/fr/listesindicatives/6230/",
      },
      {
        label: "Visit Portugal — Madeira's levadas",
        url: "https://www.visitportugal.com/en/content/madeira-levadas",
      },
      {
        label: "IFCN — Institute of Forests and Nature Conservation: trail status",
        url: "https://ifcn.madeira.gov.pt/",
      },
      {
        label: "SIMplifica — trail access booking",
        url: "https://simplifica.madeira.gov.pt/",
      },
      {
        label: "JM Madeira — Portaria n.º 662/2026, trail fees from April 2027",
        url: "https://www.jm-madeira.pt/not%C3%ADcias/regi-o/30010174/novas-taxas-dos-percursos-pedestres-ja-foram-publicadas.html",
      },
    ],
    copy: {
      ru: {
        title: "Левады Мадейры: что это, лучшие маршруты, сборы и как выбрать прогулку",
        seoTitle: "Левады Мадейры: лучшие маршруты и советы",
        description:
          "Что такое левады Мадейры, какие маршруты самые популярные — Балкойнш, 25 источников, Калдейран-Верде, Левада-ду-Рей, — какой уровень сложности выбрать, как оплатить вход и вернуться к машине.",
        lead: "Левады — узкие каналы, которые веками несут воду с влажного севера Мадейры на сухой юг. Вдоль них идут служебные тропинки, и сегодня это главные пешие маршруты острова: через лавровый лес, к водопадам, по краю ущелий. Разберём, что выбрать, сколько это стоит и как не попасть на закрытую или слишком сложную тропу.",
        sections: [
          {
            heading: "Что такое левада",
            paragraphs: [
              "Первые левады начали строить вскоре после заселения острова в XV веке — вода нужна была для полей сахарного тростника на юге. Каналы вырублены в скалах, проходят через тоннели и тянутся на сотни километров: по разным оценкам, их общая длина — от 2 до 3 тысяч километров. Левады до сих пор работают — дают воду для полей, питьевую воду и электроэнергию. Система левад внесена в предварительный список Всемирного наследия ЮНЕСКО.",
              "Вдоль канала идёт тропинка для смотрителей, по которой и гуляют туристы. Большинство маршрутов почти без перепада высоты — левада течёт с небольшим уклоном, — но местами тропа узкая и идёт над обрывом.",
            ],
          },
          {
            heading: "Левада, вереда и код PR",
            paragraphs: [
              "Вереда — это горная тропа, а не канал: по такой идут, например, на Пику-Руйву. Официальные пешие маршруты острова обозначены кодом PR (например, PR6 или PR11). Их обслуживает природоохранный институт IFCN, и на его сайте видно, какие тропы сейчас открыты, а какие закрыты после ливней или обвалов.",
              "Ходить по закрытой тропе запрещено и опасно. Проверяйте статус маршрута накануне и в день прогулки.",
            ],
          },
          {
            heading: "Самые популярные левады",
            paragraphs: [
              "Расстояния указаны по официальным данным, у линейных маршрутов — в одну сторону, поэтому обратный путь нужно добавить.",
            ],
            list: [
              "Балкойнш (PR11), Рибейру-Фриу: 1,5 км в одну сторону, лёгкий. Лес и смотровая площадка с видом на центральные горы — подходит детям.",
              "25 источников и водопад Риску (PR6 и PR6.1), Рабасал: 4,3 км и 3 км в одну сторону, средний. Озерцо с десятками ручьёв по скале. На маршруте действует одностороннее движение, схему нужно смотреть заранее.",
              "Калдейран-Верде (PR9), Кеймадаш у Сантаны: 8,7 км в одну сторону, сложный. Тоннели, мокрые участки и водопад высотой около 100 метров в конце — нужен фонарик.",
              "Левада-ду-Рей (PR18), Сан-Жорже: 5,3 км в одну сторону, средний. Тихий лавровый лес на севере, людей меньше, чем на популярных тропах.",
              "Левада-ду-Фураду (PR10), Рибейру-Фриу — Портела: 11 км, средний-сложный. Длинная лесная прогулка, нужен транспорт с другого конца.",
              "Левада-да-Азенья (PR23), Канису: 1,3 км, лёгкий. Короткая прогулка недалеко от Фуншала.",
            ],
          },
          {
            heading: "Как выбрать маршрут по силам",
            paragraphs: [
              "Если вы гуляете с детьми или редко ходите пешком, начните с Балкойнш или коротких маршрутов Рабасала. Для 25 источников нужно часа три-четыре на ногах и спуск-подъём от парковки. Калдейран-Верде — целый день, тоннели и участки над обрывом, туда стоит идти, если вы уверенно ходите по тропам и не боитесь высоты.",
              "Смотрите не только на километры: короткая тропа может быть крутой, а длинная левада — ровной. Если сомневаетесь, напишите Павлу свой опыт и возраст участников — он подберёт маршрут.",
            ],
          },
          {
            heading: "Вход на тропы: сборы и бронирование",
            paragraphs: [
              "За вход на маршруты PR взимается сбор, его оплачивают заранее онлайн на портале SIMplifica. В 2026 году — 4,50 € с человека. С 1 апреля 2027 года — 7,50 €, 15 € или 18 € в зависимости от маршрута. Жители Мадейры не платят. Подробно о ценах и оплате — в отдельной статье о сборах на тропах.",
            ],
          },
          {
            heading: "Безопасность на левадах",
            paragraphs: [],
            list: [
              "Проверяйте статус тропы на сайте IFCN и прогноз погоды по району — после сильных дождей маршруты закрывают.",
              "Выходите утром: к обеду в горах чаще собираются облака, а парковки у популярных маршрутов заполняются.",
              "Берите воду, перекус, фонарик для тоннелей и непромокаемую куртку.",
              "Не сходите с тропы и не заходите за ограждения ради фото.",
              "В экстренной ситуации звоните 112 и сообщите код маршрута.",
            ],
          },
          {
            heading: "Как добраться и вернуться",
            paragraphs: [
              "Многие левады линейные: начинаются в одном месте, а заканчиваются в другом. Автобусы к началу троп ходят редко, такси в горах найти трудно. Обычно выбирают маршрут туда и обратно или договариваются, чтобы машина ждала у выхода с тропы.",
              "На экскурсии с Павлом машина привозит к началу маршрута и забирает там, где вы закончили, а сам маршрут он выбирает в день прогулки — там, где сухо и тропа открыта.",
            ],
          },
        ],
        cta: "Хотите пройти леваду без забот о дороге и погоде? Напишите, сколько вас и какой у вас опыт, — Павел предложит маршрут и время.",
      },
      en: {
        title: "Madeira levada walks: what they are, the best routes, fees and how to choose",
        seoTitle: "Madeira Levada Walks: Best Routes and Tips",
        description:
          "What Madeira's levadas are, the most popular routes — Balcões, 25 Fontes, Caldeirão Verde, Levada do Rei — how to pick the right level, how to pay the trail fee and get back to the car.",
        lead: "Levadas are narrow channels that have carried water from Madeira's wet north to its dry south for centuries. Maintenance paths run alongside them, and today they are the island's main walking routes: through laurel forest, to waterfalls, along the edge of gorges. Here is what to choose, what it costs and how to avoid a closed or overly hard trail.",
        sections: [
          {
            heading: "What a levada is",
            paragraphs: [
              "The first levadas were built soon after the island was settled in the 15th century, to water the sugarcane fields in the south. The channels are cut into rock, run through tunnels and stretch for hundreds of kilometres: estimates of their total length range from 2,000 to 3,000 km. They still work today, supplying water for farming, drinking water and electricity. The levada system is on UNESCO's World Heritage Tentative List.",
              "A path for the channel keepers runs alongside, and that is what walkers use. Most routes are almost level — the water flows on a gentle gradient — but in places the path is narrow and runs above a drop.",
            ],
          },
          {
            heading: "Levada, vereda and PR codes",
            paragraphs: [
              "A vereda is a mountain footpath rather than a channel — the route up Pico Ruivo is one. The island's official walking routes carry a PR code (for example PR6 or PR11). They are maintained by IFCN, the nature conservation institute, whose website shows which trails are open and which are closed after heavy rain or rockfalls.",
              "Walking a closed trail is forbidden and dangerous. Check the status the day before and on the day.",
            ],
          },
          {
            heading: "The most popular levadas",
            paragraphs: [
              "Distances are official figures; for linear routes they are one way, so add the return.",
            ],
            list: [
              "Balcões (PR11), Ribeiro Frio: 1.5 km one way, easy. Forest and a viewpoint over the central mountains — good for children.",
              "25 Fontes and Risco waterfall (PR6 and PR6.1), Rabaçal: 4.3 km and 3 km one way, moderate. A pool fed by dozens of streams down the rock. A one-way walking scheme applies; check it in advance.",
              "Caldeirão Verde (PR9), Queimadas near Santana: 8.7 km one way, demanding. Tunnels, wet sections and a waterfall about 100 metres high at the end — bring a torch.",
              "Levada do Rei (PR18), São Jorge: 5.3 km one way, moderate. Quiet laurel forest in the north, fewer people than on the famous trails.",
              "Levada do Furado (PR10), Ribeiro Frio to Portela: 11 km, moderate to demanding. A long forest walk; you need transport from the far end.",
              "Levada da Azenha (PR23), Caniço: 1.3 km, easy. A short walk not far from Funchal.",
            ],
          },
          {
            heading: "How to choose a route you can manage",
            paragraphs: [
              "If you are walking with children or rarely hike, start with Balcões or the short Rabaçal routes. 25 Fontes takes three to four hours on your feet, with a descent and climb from the car park. Caldeirão Verde is a full day with tunnels and exposed sections — go if you are steady on trails and comfortable with heights.",
              "Look beyond the kilometres: a short trail can be steep and a long levada can be flat. If in doubt, tell Pavel your experience and the ages of your group, and he will suggest a route.",
            ],
          },
          {
            heading: "Trail access: fees and booking",
            paragraphs: [
              "PR routes carry an access fee, paid online in advance on the SIMplifica portal. In 2026 it is €4.50 per person. From 1 April 2027 it is €7.50, €15 or €18 depending on the route. Madeira residents do not pay. Details on prices and payment are in our separate article on trail fees.",
            ],
          },
          {
            heading: "Staying safe on the levadas",
            paragraphs: [],
            list: [
              "Check the trail status on the IFCN website and the forecast for the area — routes close after heavy rain.",
              "Start in the morning: clouds often build in the mountains by midday, and car parks at popular trails fill up.",
              "Bring water, a snack, a torch for tunnels and a waterproof jacket.",
              "Stay on the path and do not climb over barriers for photos.",
              "In an emergency call 112 and give the trail code.",
            ],
          },
          {
            heading: "Getting there and back",
            paragraphs: [
              "Many levadas are linear: they start in one place and end in another. Buses to trailheads are rare and taxis are hard to find in the mountains. People usually walk out and back or arrange for a car to wait at the end of the trail.",
              "On a tour with Pavel the car drops you at the start and picks you up where you finish, and he picks the route on the day — where it is dry and the trail is open.",
            ],
          },
        ],
        cta: "Want to walk a levada without worrying about transport and weather? Tell us how many you are and your experience — Pavel will suggest a route and a time.",
      },
      de: {
        title:
          "Levada-Wanderungen auf Madeira: was sie sind, die besten Routen, Gebühren und Auswahl",
        seoTitle: "Levada-Wanderungen Madeira: beste Routen und Tipps",
        description:
          "Was die Levadas auf Madeira sind, die beliebtesten Routen — Balcões, 25 Fontes, Caldeirão Verde, Levada do Rei —, welcher Schwierigkeitsgrad passt, wie man die Wegegebühr zahlt und zum Auto zurückkommt.",
        lead: "Levadas sind schmale Kanäle, die seit Jahrhunderten Wasser vom feuchten Norden Madeiras in den trockenen Süden leiten. Daneben verlaufen Wartungspfade, und heute sind sie die wichtigsten Wanderwege der Insel: durch Lorbeerwald, zu Wasserfällen, entlang von Schluchten. Hier erfahren Sie, was Sie wählen sollten, was es kostet und wie Sie gesperrte oder zu schwere Wege vermeiden.",
        sections: [
          {
            heading: "Was eine Levada ist",
            paragraphs: [
              "Die ersten Levadas entstanden bald nach der Besiedlung der Insel im 15. Jahrhundert, um die Zuckerrohrfelder im Süden zu bewässern. Die Kanäle sind in den Fels gehauen, führen durch Tunnel und ziehen sich über Hunderte Kilometer: Schätzungen zur Gesamtlänge reichen von 2.000 bis 3.000 km. Sie sind bis heute in Betrieb und liefern Wasser für die Landwirtschaft, Trinkwasser und Strom. Das Levada-System steht auf der Tentativliste des UNESCO-Welterbes.",
              "Daneben verläuft ein Pfad für die Kanalwärter, den Wanderer nutzen. Die meisten Routen sind fast eben — das Wasser fließt mit geringem Gefälle —, doch stellenweise ist der Pfad schmal und führt über Abgründe.",
            ],
          },
          {
            heading: "Levada, Vereda und PR-Codes",
            paragraphs: [
              "Eine Vereda ist ein Bergpfad statt eines Kanals — etwa der Weg auf den Pico Ruivo. Die offiziellen Wanderwege der Insel tragen einen PR-Code (zum Beispiel PR6 oder PR11). Sie werden vom Naturschutzinstitut IFCN betreut; auf dessen Website steht, welche Wege offen und welche nach Starkregen oder Steinschlag gesperrt sind.",
              "Gesperrte Wege zu begehen ist verboten und gefährlich. Prüfen Sie den Status am Vortag und am Tag selbst.",
            ],
          },
          {
            heading: "Die beliebtesten Levadas",
            paragraphs: [
              "Die Entfernungen sind offizielle Angaben; bei Streckenwanderungen gelten sie für eine Richtung, der Rückweg kommt hinzu.",
            ],
            list: [
              "Balcões (PR11), Ribeiro Frio: 1,5 km pro Richtung, leicht. Wald und ein Aussichtspunkt auf das Zentralgebirge — gut für Kinder.",
              "25 Fontes und Risco-Wasserfall (PR6 und PR6.1), Rabaçal: 4,3 km und 3 km pro Richtung, mittel. Ein Becken, gespeist von Dutzenden Rinnsalen am Fels. Es gilt eine Einbahnregelung; prüfen Sie sie vorab.",
              "Caldeirão Verde (PR9), Queimadas bei Santana: 8,7 km pro Richtung, anspruchsvoll. Tunnel, nasse Abschnitte und am Ende ein etwa 100 Meter hoher Wasserfall — Taschenlampe mitnehmen.",
              "Levada do Rei (PR18), São Jorge: 5,3 km pro Richtung, mittel. Stiller Lorbeerwald im Norden, weniger Menschen als auf den bekannten Wegen.",
              "Levada do Furado (PR10), Ribeiro Frio bis Portela: 11 km, mittel bis anspruchsvoll. Lange Waldwanderung; Transport vom anderen Ende nötig.",
              "Levada da Azenha (PR23), Caniço: 1,3 km, leicht. Kurzer Spaziergang nicht weit von Funchal.",
            ],
          },
          {
            heading: "Eine passende Route wählen",
            paragraphs: [
              "Wenn Sie mit Kindern wandern oder selten wandern, beginnen Sie mit Balcões oder den kurzen Routen in Rabaçal. Für 25 Fontes braucht man drei bis vier Stunden, mit Ab- und Aufstieg vom Parkplatz. Caldeirão Verde ist ein ganzer Tag mit Tunneln und ausgesetzten Stellen — nur wenn Sie trittsicher und schwindelfrei sind.",
              "Achten Sie nicht nur auf Kilometer: Ein kurzer Weg kann steil und eine lange Levada eben sein. Im Zweifel schreiben Sie Pavel Ihre Erfahrung und das Alter der Gruppe — er schlägt eine Route vor.",
            ],
          },
          {
            heading: "Zugang zu den Wegen: Gebühren und Buchung",
            paragraphs: [
              "Für PR-Routen fällt eine Zugangsgebühr an, die vorab online auf dem Portal SIMplifica bezahlt wird. 2026 sind es 4,50 € pro Person. Ab dem 1. April 2027 sind es je nach Route 7,50 €, 15 € oder 18 €. Einwohner Madeiras zahlen nichts. Details zu Preisen und Bezahlung finden Sie in unserem eigenen Artikel über die Wandergebühren.",
            ],
          },
          {
            heading: "Sicher auf den Levadas",
            paragraphs: [],
            list: [
              "Prüfen Sie den Wegstatus auf der IFCN-Website und die Vorhersage für die Region — nach Starkregen werden Routen gesperrt.",
              "Starten Sie morgens: Mittags ziehen in den Bergen oft Wolken auf, und Parkplätze an beliebten Wegen sind voll.",
              "Nehmen Sie Wasser, einen Snack, eine Taschenlampe für Tunnel und eine Regenjacke mit.",
              "Bleiben Sie auf dem Weg und klettern Sie nicht für Fotos über Absperrungen.",
              "Im Notfall 112 anrufen und den Wegcode nennen.",
            ],
          },
          {
            heading: "Hin- und Rückweg",
            paragraphs: [
              "Viele Levadas sind Streckenwanderungen: Sie beginnen an einem Ort und enden an einem anderen. Busse zu den Startpunkten fahren selten, Taxis sind in den Bergen schwer zu finden. Meist geht man hin und zurück oder lässt ein Auto am Ende warten.",
              "Bei einer Tour mit Pavel bringt Sie das Auto zum Start und holt Sie dort ab, wo Sie ankommen; die Route wählt er am Tag selbst — dort, wo es trocken und der Weg offen ist.",
            ],
          },
        ],
        cta: "Möchten Sie eine Levada gehen, ohne sich um Transport und Wetter zu kümmern? Schreiben Sie, wie viele Sie sind und welche Erfahrung Sie haben — Pavel schlägt Route und Zeit vor.",
      },
      fr: {
        title:
          "Les levadas de Madère : ce que c'est, les meilleurs itinéraires, les droits d'accès et comment choisir",
        seoTitle: "Levadas de Madère : meilleures randonnées et conseils",
        description:
          "Ce que sont les levadas de Madère, les itinéraires les plus populaires — Balcões, 25 Fontes, Caldeirão Verde, Levada do Rei —, quel niveau choisir, comment payer l'accès et revenir à la voiture.",
        lead: "Les levadas sont d'étroits canaux qui acheminent depuis des siècles l'eau du nord humide de Madère vers le sud sec. Des sentiers d'entretien les longent, et ce sont aujourd'hui les principales randonnées de l'île : à travers la forêt de lauriers, vers des cascades, au bord des gorges. Voici quoi choisir, combien cela coûte et comment éviter un sentier fermé ou trop difficile.",
        sections: [
          {
            heading: "Qu'est-ce qu'une levada",
            paragraphs: [
              "Les premières levadas ont été construites peu après le peuplement de l'île au XVe siècle, pour irriguer les champs de canne à sucre du sud. Les canaux sont taillés dans la roche, traversent des tunnels et s'étendent sur des centaines de kilomètres : selon les estimations, leur longueur totale va de 2 000 à 3 000 km. Ils fonctionnent toujours et fournissent de l'eau pour l'agriculture, l'eau potable et l'électricité. Le réseau des levadas figure sur la liste indicative du patrimoine mondial de l'UNESCO.",
              "Un sentier pour les gardiens du canal le longe : c'est celui qu'empruntent les randonneurs. La plupart des itinéraires sont presque plats — l'eau suit une faible pente —, mais par endroits le sentier est étroit et longe un à-pic.",
            ],
          },
          {
            heading: "Levada, vereda et codes PR",
            paragraphs: [
              "Une vereda est un sentier de montagne et non un canal — la montée au Pico Ruivo en est une. Les itinéraires officiels de l'île portent un code PR (par exemple PR6 ou PR11). Ils sont entretenus par l'IFCN, l'institut de conservation de la nature, dont le site indique quels sentiers sont ouverts et lesquels sont fermés après de fortes pluies ou des éboulements.",
              "Emprunter un sentier fermé est interdit et dangereux. Vérifiez son statut la veille et le jour même.",
            ],
          },
          {
            heading: "Les levadas les plus populaires",
            paragraphs: [
              "Distances officielles ; pour les itinéraires linéaires, elles sont données pour un aller, ajoutez le retour.",
            ],
            list: [
              "Balcões (PR11), Ribeiro Frio : 1,5 km aller, facile. Forêt et belvédère sur les montagnes centrales — idéal avec des enfants.",
              "25 Fontes et cascade du Risco (PR6 et PR6.1), Rabaçal : 4,3 km et 3 km aller, moyen. Un bassin alimenté par des dizaines de filets d'eau sur la roche. Un sens de circulation unique s'applique : vérifiez-le à l'avance.",
              "Caldeirão Verde (PR9), Queimadas près de Santana : 8,7 km aller, difficile. Tunnels, passages humides et une cascade d'environ 100 mètres au bout — prenez une lampe.",
              "Levada do Rei (PR18), São Jorge : 5,3 km aller, moyen. Forêt de lauriers paisible au nord, moins fréquentée que les sentiers célèbres.",
              "Levada do Furado (PR10), de Ribeiro Frio à Portela : 11 km, moyen à difficile. Longue marche en forêt ; il faut un transport depuis l'autre extrémité.",
              "Levada da Azenha (PR23), Caniço : 1,3 km, facile. Courte balade non loin de Funchal.",
            ],
          },
          {
            heading: "Choisir un itinéraire à sa mesure",
            paragraphs: [
              "Si vous marchez avec des enfants ou randonnez rarement, commencez par Balcões ou les courts itinéraires de Rabaçal. Les 25 Fontes demandent trois à quatre heures de marche, avec une descente et une remontée depuis le parking. Le Caldeirão Verde est une journée entière avec tunnels et passages exposés — à faire si vous avez le pied sûr et pas le vertige.",
              "Ne regardez pas que les kilomètres : un sentier court peut être raide et une longue levada plate. En cas de doute, indiquez à Pavel votre expérience et l'âge des participants : il vous proposera un itinéraire.",
            ],
          },
          {
            heading: "Accès aux sentiers : droits et réservation",
            paragraphs: [
              "Les itinéraires PR sont soumis à un droit d'accès, payé à l'avance en ligne sur le portail SIMplifica. En 2026, il est de 4,50 € par personne. À partir du 1er avril 2027, il sera de 7,50 €, 15 € ou 18 € selon l'itinéraire. Les résidents de Madère ne paient pas. Tous les détails sur les prix et le paiement figurent dans notre article dédié aux droits d'accès.",
            ],
          },
          {
            heading: "Sécurité sur les levadas",
            paragraphs: [],
            list: [
              "Vérifiez le statut du sentier sur le site de l'IFCN et la météo de la zone — les itinéraires ferment après de fortes pluies.",
              "Partez le matin : en montagne, les nuages montent souvent vers midi, et les parkings des sentiers populaires se remplissent.",
              "Prenez de l'eau, un en-cas, une lampe pour les tunnels et une veste imperméable.",
              "Restez sur le sentier et ne franchissez pas les barrières pour une photo.",
              "En cas d'urgence, appelez le 112 et indiquez le code du sentier.",
            ],
          },
          {
            heading: "Aller et revenir",
            paragraphs: [
              "Beaucoup de levadas sont linéaires : elles commencent à un endroit et finissent à un autre. Les bus vers les départs sont rares et les taxis difficiles à trouver en montagne. On fait donc souvent un aller-retour ou l'on prévoit une voiture à l'arrivée.",
              "Lors d'une excursion avec Pavel, la voiture vous dépose au départ et vous reprend à l'arrivée, et il choisit l'itinéraire le jour même — là où il fait sec et où le sentier est ouvert.",
            ],
          },
        ],
        cta: "Envie de marcher le long d'une levada sans vous soucier du transport ni de la météo ? Dites-nous combien vous êtes et votre expérience — Pavel vous proposera un itinéraire et un horaire.",
      },
      uk: {
        title: "Левади Мадейри: що це, найкращі маршрути, збори і як обрати прогулянку",
        seoTitle: "Левади Мадейри: найкращі маршрути й поради",
        description:
          "Що таке левади Мадейри, які маршрути найпопулярніші — Балкойнш, 25 джерел, Калдейран-Верде, Левада-ду-Рей, — який рівень складності обрати, як оплатити вхід і повернутися до машини.",
        lead: "Левади — вузькі канали, які століттями несуть воду з вологої півночі Мадейри на сухий південь. Уздовж них ідуть службові стежки, і сьогодні це головні піші маршрути острова: крізь лавровий ліс, до водоспадів, краєм ущелин. Розберемо, що обрати, скільки це коштує і як не потрапити на закриту чи надто складну стежку.",
        sections: [
          {
            heading: "Що таке левада",
            paragraphs: [
              "Перші левади почали будувати невдовзі після заселення острова в XV столітті — вода була потрібна для полів цукрової тростини на півдні. Канали вирубані у скелях, проходять крізь тунелі й тягнуться на сотні кілометрів: за різними оцінками, їхня загальна довжина — від 2 до 3 тисяч кілометрів. Левади досі працюють — дають воду для полів, питну воду й електроенергію. Систему левад внесено до попереднього списку Світової спадщини ЮНЕСКО.",
              "Уздовж каналу йде стежка для доглядачів, якою й гуляють туристи. Більшість маршрутів майже без перепаду висоти — левада тече з невеликим ухилом, — але подекуди стежка вузька й іде над урвищем.",
            ],
          },
          {
            heading: "Левада, вереда і код PR",
            paragraphs: [
              "Вереда — це гірська стежка, а не канал: такою йдуть, наприклад, на Піку-Руйву. Офіційні піші маршрути острова позначені кодом PR (наприклад, PR6 чи PR11). Їх обслуговує природоохоронний інститут IFCN, і на його сайті видно, які стежки зараз відкриті, а які закриті після злив чи обвалів.",
              "Ходити закритою стежкою заборонено й небезпечно. Перевіряйте статус маршруту напередодні й у день прогулянки.",
            ],
          },
          {
            heading: "Найпопулярніші левади",
            paragraphs: [
              "Відстані вказано за офіційними даними, для лінійних маршрутів — в один бік, тож зворотний шлях треба додати.",
            ],
            list: [
              "Балкойнш (PR11), Рібейру-Фріу: 1,5 км в один бік, легкий. Ліс і оглядовий майданчик із видом на центральні гори — підходить дітям.",
              "25 джерел і водоспад Ріску (PR6 і PR6.1), Рабасал: 4,3 км і 3 км в один бік, середній. Озерце з десятками струмків по скелі. На маршруті діє односторонній рух, схему треба дивитися заздалегідь.",
              "Калдейран-Верде (PR9), Кеймадаш біля Сантани: 8,7 км в один бік, складний. Тунелі, мокрі ділянки й водоспад заввишки близько 100 метрів наприкінці — потрібен ліхтарик.",
              "Левада-ду-Рей (PR18), Сан-Жорже: 5,3 км в один бік, середній. Тихий лавровий ліс на півночі, людей менше, ніж на популярних стежках.",
              "Левада-ду-Фураду (PR10), Рібейру-Фріу — Портела: 11 км, середній-складний. Довга лісова прогулянка, потрібен транспорт з іншого кінця.",
              "Левада-да-Азенья (PR23), Канісу: 1,3 км, легкий. Коротка прогулянка неподалік від Фуншала.",
            ],
          },
          {
            heading: "Як обрати маршрут до снаги",
            paragraphs: [
              "Якщо ви гуляєте з дітьми або рідко ходите пішки, почніть із Балкойнш або коротких маршрутів Рабасала. Для 25 джерел потрібно години три-чотири на ногах і спуск-підйом від парковки. Калдейран-Верде — цілий день, тунелі й ділянки над урвищем, туди варто йти, якщо ви впевнено ходите стежками й не боїтеся висоти.",
              "Дивіться не лише на кілометри: коротка стежка може бути крутою, а довга левада — рівною. Якщо сумніваєтеся, напишіть Павлу свій досвід і вік учасників — він підбере маршрут.",
            ],
          },
          {
            heading: "Вхід на стежки: збори та бронювання",
            paragraphs: [
              "За вхід на маршрути PR стягується збір, його оплачують заздалегідь онлайн на порталі SIMplifica. У 2026 році — 4,50 € з особи. З 1 квітня 2027 року — 7,50 €, 15 € або 18 € залежно від маршруту. Мешканці Мадейри не платять. Докладно про ціни й оплату — в окремій статті про збори на стежках.",
            ],
          },
          {
            heading: "Безпека на левадах",
            paragraphs: [],
            list: [
              "Перевіряйте статус стежки на сайті IFCN і прогноз погоди по району — після сильних дощів маршрути закривають.",
              "Виходьте зранку: до обіду в горах частіше збираються хмари, а парковки біля популярних маршрутів заповнюються.",
              "Беріть воду, перекус, ліхтарик для тунелів і непромокальну куртку.",
              "Не сходьте зі стежки й не заходьте за огорожі заради фото.",
              "У надзвичайній ситуації телефонуйте 112 і повідомте код маршруту.",
            ],
          },
          {
            heading: "Як дістатися й повернутися",
            paragraphs: [
              "Багато левад лінійні: починаються в одному місці, а закінчуються в іншому. Автобуси до початку стежок ходять рідко, таксі в горах знайти важко. Зазвичай обирають маршрут туди й назад або домовляються, щоб машина чекала на виході зі стежки.",
              "На екскурсії з Павлом машина привозить до початку маршруту й забирає там, де ви закінчили, а сам маршрут він обирає в день прогулянки — там, де сухо і стежка відкрита.",
            ],
          },
        ],
        cta: "Хочете пройти леваду без клопоту з дорогою та погодою? Напишіть, скільки вас і який у вас досвід, — Павло запропонує маршрут і час.",
      },
      be: {
        title: "Левады Мадэйры: што гэта, лепшыя маршруты, зборы і як выбраць прагулку",
        seoTitle: "Левады Мадэйры: лепшыя маршруты і парады",
        description:
          "Што такое левады Мадэйры, якія маршруты самыя папулярныя — Балкойнш, 25 крыніц, Калдэйран-Вердэ, Левада-ду-Рэй, — які ўзровень складанасці выбраць, як аплаціць уваход і вярнуцца да машыны.",
        lead: "Левады — вузкія каналы, якія стагоддзямі нясуць ваду з вільготнай поўначы Мадэйры на сухі поўдзень. Уздоўж іх ідуць службовыя сцежкі, і сёння гэта галоўныя пешыя маршруты вострава: праз лаўровы лес, да вадаспадаў, па краі цяснін. Разбяромся, што выбраць, колькі гэта каштуе і як не трапіць на зачыненую ці занадта складаную сцежку.",
        sections: [
          {
            heading: "Што такое левада",
            paragraphs: [
              "Першыя левады пачалі будаваць неўзабаве пасля засялення вострава ў XV стагоддзі — вада была патрэбная для палёў цукровага трыснягу на поўдні. Каналы высечаныя ў скалах, праходзяць праз тунэлі і цягнуцца на сотні кіламетраў: па розных ацэнках, іх агульная даўжыня — ад 2 да 3 тысяч кіламетраў. Левады дагэтуль працуюць — даюць ваду для палёў, пітную ваду і электраэнергію. Сістэма левад унесена ў папярэдні спіс Сусветнай спадчыны ЮНЕСКА.",
              "Уздоўж канала ідзе сцежка для даглядчыкаў, па якой і гуляюць турысты. Большасць маршрутаў амаль без перападу вышыні — левада цячэ з невялікім ухілам, — але месцамі сцежка вузкая і ідзе над абрывам.",
            ],
          },
          {
            heading: "Левада, верэда і код PR",
            paragraphs: [
              "Верэда — гэта горная сцежка, а не канал: па такой ідуць, напрыклад, на Піку-Руйву. Афіцыйныя пешыя маршруты вострава пазначаныя кодам PR (напрыклад, PR6 ці PR11). Іх абслугоўвае прыродаахоўны інстытут IFCN, і на яго сайце відаць, якія сцежкі зараз адкрытыя, а якія зачыненыя пасля залеваў ці абвалаў.",
              "Хадзіць па зачыненай сцежцы забаронена і небяспечна. Правярайце статус маршруту напярэдадні і ў дзень прагулкі.",
            ],
          },
          {
            heading: "Самыя папулярныя левады",
            paragraphs: [
              "Адлегласці пазначаныя паводле афіцыйных даных, у лінейных маршрутаў — у адзін бок, таму зваротны шлях трэба дадаць.",
            ],
            list: [
              "Балкойнш (PR11), Рыбейру-Фрыу: 1,5 км у адзін бок, лёгкі. Лес і аглядная пляцоўка з відам на цэнтральныя горы — падыходзіць дзецям.",
              "25 крыніц і вадаспад Рыску (PR6 і PR6.1), Рабасал: 4,3 км і 3 км у адзін бок, сярэдні. Азярцо з дзясяткамі ручаёў па скале. На маршруце дзейнічае аднабаковы рух, схему трэба глядзець загадзя.",
              "Калдэйран-Вердэ (PR9), Кеймадаш каля Сантаны: 8,7 км у адзін бок, складаны. Тунэлі, мокрыя ўчасткі і вадаспад вышынёй каля 100 метраў у канцы — патрэбны ліхтарык.",
              "Левада-ду-Рэй (PR18), Сан-Жоржы: 5,3 км у адзін бок, сярэдні. Ціхі лаўровы лес на поўначы, людзей менш, чым на папулярных сцежках.",
              "Левада-ду-Фураду (PR10), Рыбейру-Фрыу — Портэла: 11 км, сярэдні-складаны. Доўгая лясная прагулка, патрэбны транспарт з другога канца.",
              "Левада-да-Азэнья (PR23), Канісу: 1,3 км, лёгкі. Кароткая прагулка непадалёк ад Фуншала.",
            ],
          },
          {
            heading: "Як выбраць маршрут па сілах",
            paragraphs: [
              "Калі вы гуляеце з дзецьмі або рэдка ходзіце пешшу, пачніце з Балкойнш або кароткіх маршрутаў Рабасала. Для 25 крыніц трэба гадзіны тры-чатыры на нагах і спуск-уздым ад паркоўкі. Калдэйран-Вердэ — цэлы дзень, тунэлі і ўчасткі над абрывам, туды варта ісці, калі вы ўпэўнена ходзіце па сцежках і не баіцеся вышыні.",
              "Глядзіце не толькі на кіламетры: кароткая сцежка можа быць крутой, а доўгая левада — роўнай. Калі сумняваецеся, напішыце Паўлу свой досвед і ўзрост удзельнікаў — ён падбярэ маршрут.",
            ],
          },
          {
            heading: "Уваход на сцежкі: зборы і браніраванне",
            paragraphs: [
              "За ўваход на маршруты PR спаганяецца збор, яго аплачваюць загадзя анлайн на партале SIMplifica. У 2026 годзе — 4,50 € з чалавека. З 1 красавіка 2027 года — 7,50 €, 15 € або 18 € у залежнасці ад маршруту. Жыхары Мадэйры не плацяць. Падрабязна пра цэны і аплату — у асобным артыкуле пра зборы на сцежках.",
            ],
          },
          {
            heading: "Бяспека на левадах",
            paragraphs: [],
            list: [
              "Правярайце статус сцежкі на сайце IFCN і прагноз надвор’я па раёне — пасля моцных дажджоў маршруты зачыняюць.",
              "Выходзьце раніцай: да абеду ў гарах часцей збіраюцца аблокі, а паркоўкі каля папулярных маршрутаў запаўняюцца.",
              "Бярыце ваду, перакус, ліхтарык для тунэляў і непрамакальную куртку.",
              "Не сыходзьце са сцежкі і не заходзьце за агароджы дзеля фота.",
              "У экстранай сітуацыі тэлефануйце 112 і паведаміце код маршруту.",
            ],
          },
          {
            heading: "Як дабрацца і вярнуцца",
            paragraphs: [
              "Шмат левад лінейныя: пачынаюцца ў адным месцы, а заканчваюцца ў іншым. Аўтобусы да пачатку сцежак ходзяць рэдка, таксі ў гарах знайсці цяжка. Звычайна выбіраюць маршрут туды і назад або дамаўляюцца, каб машына чакала на выхадзе са сцежкі.",
              "На экскурсіі з Паўлам машына прывозіць да пачатку маршруту і забірае там, дзе вы скончылі, а сам маршрут ён выбірае ў дзень прагулкі — там, дзе суха і сцежка адкрытая.",
            ],
          },
        ],
        cta: "Хочаце прайсці леваду без клопату пра дарогу і надвор’е? Напішыце, колькі вас і які ў вас досвед, — Павел прапануе маршрут і час.",
      },
    },
  },
  {
    slug: "madeira-wine-rum-poncha",
    updated: "2026-12-21",
    imageId: "blandys-wine-lodge",
    relatedTours: ["wine", "rum-surf", "food", "east-north"],
    sources: [
      {
        label: "Visit Madeira — Madeira wine",
        url: "https://www.visitmadeira.com/pt/o-que-fazer/apreciadores-de-gastronomia-e-vinho/vinho-madeira",
      },
      {
        label: "JORAM — Madeira DO rules: age indications and grape varieties (2015)",
        url: "https://joram.madeira.gov.pt/joram/1serie/Ano%20de%202015/ISerie-028-2015-02-13sup2.pdf",
      },
      {
        label: "Universidade da Madeira — Madeira wine today: grapes and styles",
        url: "https://vinhomadeira.web.uma.pt/en/?p=129",
      },
      {
        label: "Visit Madeira — Rum da Madeira",
        url: "https://visitmadeira.com/pt/o-que-fazer/apreciadores-de-gastronomia-e-vinho/rum-da-madeira/",
      },
      {
        label: "DNOTICIAS — Engenhos do Norte, Porto da Cruz, founded 1927",
        url: "https://www.dnoticias.pt/2019/3/30/189314-rum-da-engenhos-do-norte-matura-em-profundidade-no-mar-da-madeira/",
      },
      {
        label: "Visit Madeira — Poncha",
        url: "https://www.visitmadeira.com/en/what-to-do/food-and-wine-enthusiasts/traditional-madeira-food/poncha/",
      },
      {
        label: "DNOTICIAS — Taberna da Poncha, Serra de Água",
        url: "https://www.dnoticias.pt/2019/9/5/68401-taberna-da-poncha-um-marco-na-freguesia-da-serra-dagua/",
      },
    ],
    copy: {
      ru: {
        title: "Мадера, ром и пунша: что пить на Мадейре и где попробовать",
        seoTitle: "Вино мадера, ром и пунша: что попробовать на Мадейре",
        description:
          "Чем мадера отличается от обычного вина, какие бывают сорта и как читать этикетку, что такое ром Мадейры и пунша, где их пробовать в Фуншале, Порту-да-Круш и Серра-де-Агуа.",
        lead: "На Мадейре три напитка, ради которых стоит выделить время: крепкое вино мадера, ром из сока сахарного тростника и пунша — местный коктейль с мёдом и лимоном. Рассказываем, чем они отличаются, как выбрать бутылку домой и где попробовать каждый.",
        sections: [
          {
            heading: "Мадера: чем она отличается от обычного вина",
            paragraphs: [
              "Мадера — креплёное вино крепостью от 17 до 22 градусов. В молодое вино добавляют виноградный спирт, а потом долго выдерживают в тепле. Это и делает его особенным: у мадеры ноты карамели, сухофруктов и орехов, а открытая бутылка хранится месяцами.",
              "Выдерживают двумя способами. Кантейру (canteiro) — бочки годами стоят под крышей винных погребов, где летом жарко. Эштуфажень (estufagem) — вино несколько месяцев прогревают в баках, так получают более простые и доступные мадеры. Лучшие вина выдерживают способом кантейру десятилетиями.",
            ],
          },
          {
            heading: "Сорта мадеры: от сухой к сладкой",
            paragraphs: [
              "На этикетке часто указан сорт винограда — по нему можно понять, насколько вино сладкое.",
            ],
            list: [
              "Серсиал (Sercial) — сухая, с высокой кислотностью; хороша как аперитив.",
              "Вердельо (Verdelho) — полусухая, подходит к закускам и супам.",
              "Боал (Boal или Bual) — полусладкая, к сырам и десертам.",
              "Мальвазия (Malvasia, по-английски Malmsey) — сладкая, к десертам и кофе.",
              "Тинта-Негра (Tinta Negra) — самый распространённый сорт на острове, из него делают мадеру любой сладости; на этикетке тогда пишут «сухая», «полусладкая» и так далее.",
            ],
          },
          {
            heading: "Как читать этикетку",
            paragraphs: [],
            list: [
              "Возраст 5, 10, 15, 20 лет и больше — средний возраст вин в купаже. Чем старше, тем сложнее вкус и выше цена.",
              "Colheita — вино урожая одного года.",
              "Frasqueira — винтажная мадера одного сорта и одного года, не меньше 20 лет в бочке. Это вершина мадеры.",
              "Если на бутылке указан один из классических сортов, вино сделано только из него.",
            ],
          },
          {
            heading: "Где попробовать мадеру",
            paragraphs: [
              "В центре Фуншала работают винные погреба старых домов, например Blandy's Wine Lodge на Avenida Arriaga: там проводят экскурсии по погребам и дегустации, в том числе старых вин. Дегустационные бары есть и у других производителей в старом городе.",
              "Виноградники на террасах видно по дороге в Камару-ди-Лобуш и Эштрейту-ди-Камара-ди-Лобуш, а на севере — у Сан-Висенти. В конце августа — начале сентября проходит Праздник вина со сбором винограда и дегустациями.",
            ],
          },
          {
            heading: "Ром Мадейры",
            paragraphs: [
              "Ром Мадейры — это ром агриколь: его делают только из свежего сока сахарного тростника, а не из патоки, как большинство ромов в мире. Название «Rum da Madeira» защищено географическим указанием, крепость — не меньше 37,5 градуса.",
              "Самый известный производитель — Engenhos do Norte в Порту-да-Круш на северо-востоке. Завод работает с 1927 года, и это единственная винокурня на острове с паровыми машинами. Тростник давят весной, во время сбора урожая, а в магазине при заводе можно попробовать ром, пуншу и мёд из тростника (mel de cana).",
            ],
          },
          {
            heading: "Пунша",
            paragraphs: [
              "Пунша — главный местный коктейль. Классика — тростниковая водка (aguardente de cana), мёд и лимонный сок. Вариант «по-рыбацки» (à pescador) делают с сахаром и лимоном, «региональный» — с апельсином. Всё взбивают деревянной палочкой-мешалкой — это обязательная часть рецепта. Сейчас есть пунша с маракуйей, мандарином и другими фруктами.",
              "Самое известное место — Taberna da Poncha в Серра-де-Агуа, по дороге на север: здесь наливают пуншу больше 60 лет, к ней дают арахис, а скорлупу бросают на пол. Пуншу также делают в барах Камара-ди-Лобуш и на рынке Лаврадориш в Фуншале.",
              "Пунша сладкая, и алкоголь почти не чувствуется, но она крепкая — одного-двух стаканчиков достаточно.",
            ],
          },
          {
            heading: "Как попробовать всё за один день",
            paragraphs: [
              "Если вы за рулём, дегустации придётся пропустить: в Португалии допустимо не больше 0,5 промилле. На экскурсии с Павлом за рулём он, поэтому можно спокойно попробовать пуншу в Серра-де-Агуа, ром в Порту-да-Круш и мадеру в Фуншале в один день.",
            ],
          },
        ],
        cta: "Хотите вкусный день на Мадейре — с пуншей, ромом и мадерой? Напишите, что вам интересно, — Павел составит маршрут.",
      },
      en: {
        title: "Madeira wine, rum and poncha: what to drink on Madeira and where to try it",
        seoTitle: "Madeira Wine, Rum and Poncha: What to Try and Where",
        description:
          "How Madeira wine differs from ordinary wine, its grape styles and how to read the label, what Madeira rum and poncha are, and where to try them in Funchal, Porto da Cruz and Serra de Água.",
        lead: "Madeira has three drinks worth making time for: fortified Madeira wine, rum made from fresh sugarcane juice, and poncha — the local cocktail with honey and lemon. Here is how they differ, how to choose a bottle to take home and where to try each one.",
        sections: [
          {
            heading: "Madeira wine: how it differs from ordinary wine",
            paragraphs: [
              "Madeira is a fortified wine of 17 to 22% alcohol. Grape spirit is added to young wine, which is then aged in warmth for a long time. That is what makes it special: notes of caramel, dried fruit and nuts, and an open bottle keeps for months.",
              "There are two ways of ageing it. Canteiro: casks spend years under the roofs of wine lodges, where it is hot in summer. Estufagem: the wine is heated in tanks for a few months, giving simpler, more affordable Madeiras. The finest wines are aged by the canteiro method for decades.",
            ],
          },
          {
            heading: "Madeira styles: from dry to sweet",
            paragraphs: ["The label often names the grape, which tells you how sweet the wine is."],
            list: [
              "Sercial — dry, with high acidity; good as an aperitif.",
              "Verdelho — medium dry, good with starters and soups.",
              "Boal (or Bual) — medium sweet, with cheese and desserts.",
              "Malvasia (Malmsey in English) — sweet, with desserts and coffee.",
              "Tinta Negra — the most widely planted grape on the island, used for Madeira of any sweetness; the label then says 'dry', 'medium sweet' and so on.",
            ],
          },
          {
            heading: "How to read the label",
            paragraphs: [],
            list: [
              "5, 10, 15, 20 years and older — the average age of the wines in the blend. The older, the more complex and the more expensive.",
              "Colheita — wine from a single harvest year.",
              "Frasqueira — vintage Madeira from one grape and one year, at least 20 years in cask. The top of the range.",
              "If one of the classic grapes is named on the bottle, the wine is made only from that grape.",
            ],
          },
          {
            heading: "Where to try Madeira wine",
            paragraphs: [
              "Central Funchal has the lodges of the old houses, such as Blandy's Wine Lodge on Avenida Arriaga, with cellar tours and tastings that include old wines. Other producers also have tasting rooms in the old town.",
              "You can see terraced vineyards on the way to Câmara de Lobos and Estreito de Câmara de Lobos, and in the north around São Vicente. At the end of August and in early September the Wine Festival brings grape picking and tastings.",
            ],
          },
          {
            heading: "Madeira rum",
            paragraphs: [
              "Madeira rum is rhum agricole: it is made only from fresh sugarcane juice, not from molasses like most of the world's rum. The name 'Rum da Madeira' is a protected geographical indication, with at least 37.5% alcohol.",
              "The best-known producer is Engenhos do Norte in Porto da Cruz, in the north-east. The mill has been running since 1927 and is the only distillery on the island with steam machinery. The cane is crushed in spring at harvest time, and the shop at the mill sells rum, poncha and sugarcane honey (mel de cana) to taste.",
            ],
          },
          {
            heading: "Poncha",
            paragraphs: [
              "Poncha is the island's signature cocktail. The classic version is sugarcane spirit (aguardente de cana), honey and lemon juice. The 'fisherman's' version (à pescador) uses sugar and lemon, the 'regional' one adds orange. Everything is whisked with a wooden stick — an essential part of the recipe. Today you will also find poncha with passion fruit, tangerine and other fruit.",
              "The most famous spot is Taberna da Poncha in Serra de Água, on the road north: it has served poncha for more than 60 years, with peanuts whose shells go on the floor. Poncha is also made in the bars of Câmara de Lobos and at the Mercado dos Lavradores in Funchal.",
              "Poncha is sweet and you hardly taste the alcohol, but it is strong — one or two small glasses are enough.",
            ],
          },
          {
            heading: "How to try them all in one day",
            paragraphs: [
              "If you are driving, you will have to skip the tastings: the limit in Portugal is 0.5 g/l. On a tour with Pavel he does the driving, so you can try poncha in Serra de Água, rum in Porto da Cruz and Madeira wine in Funchal on the same day.",
            ],
          },
        ],
        cta: "Fancy a day of poncha, rum and Madeira wine? Tell us what interests you — Pavel will plan the route.",
      },
      de: {
        title: "Madeirawein, Rum und Poncha: was man auf Madeira trinkt und wo man es probiert",
        seoTitle: "Madeirawein, Rum und Poncha: was probieren und wo",
        description:
          "Wie sich Madeirawein von normalem Wein unterscheidet, welche Rebsorten und Stile es gibt und wie man das Etikett liest, was Madeira-Rum und Poncha sind und wo man sie in Funchal, Porto da Cruz und Serra de Água probiert.",
        lead: "Madeira hat drei Getränke, für die man sich Zeit nehmen sollte: den gespriteten Madeirawein, Rum aus frischem Zuckerrohrsaft und Poncha — den einheimischen Cocktail mit Honig und Zitrone. Hier erfahren Sie, wie sie sich unterscheiden, wie man eine Flasche für zu Hause auswählt und wo man sie probiert.",
        sections: [
          {
            heading: "Madeirawein: was ihn von normalem Wein unterscheidet",
            paragraphs: [
              "Madeira ist ein gespriteter Wein mit 17 bis 22 % Alkohol. Dem jungen Wein wird Weinbrand zugesetzt, danach reift er lange in der Wärme. Das macht ihn besonders: Noten von Karamell, Trockenfrüchten und Nüssen, und eine geöffnete Flasche hält sich monatelang.",
              "Es gibt zwei Reifeverfahren. Canteiro: Die Fässer lagern jahrelang unter den Dächern der Weinkellereien, wo es im Sommer heiß ist. Estufagem: Der Wein wird einige Monate in Tanks erwärmt — so entstehen einfachere, günstigere Madeiras. Die besten Weine reifen im Canteiro-Verfahren über Jahrzehnte.",
            ],
          },
          {
            heading: "Madeira-Stile: von trocken bis süß",
            paragraphs: ["Auf dem Etikett steht oft die Rebsorte — daran erkennt man die Süße."],
            list: [
              "Sercial — trocken, mit hoher Säure; gut als Aperitif.",
              "Verdelho — halbtrocken, passt zu Vorspeisen und Suppen.",
              "Boal (oder Bual) — halbsüß, zu Käse und Desserts.",
              "Malvasia (englisch Malmsey) — süß, zu Desserts und Kaffee.",
              "Tinta Negra — die meistangebaute Sorte der Insel, für Madeira jeder Süße; auf dem Etikett steht dann „trocken“, „halbsüß“ und so weiter.",
            ],
          },
          {
            heading: "So liest man das Etikett",
            paragraphs: [],
            list: [
              "5, 10, 15, 20 Jahre und älter — das Durchschnittsalter der Weine im Verschnitt. Je älter, desto komplexer und teurer.",
              "Colheita — Wein aus einem einzigen Erntejahr.",
              "Frasqueira — Jahrgangs-Madeira aus einer Rebsorte und einem Jahr, mindestens 20 Jahre im Fass. Die Spitze des Madeiras.",
              "Steht eine der klassischen Rebsorten auf der Flasche, ist der Wein nur aus ihr gemacht.",
            ],
          },
          {
            heading: "Wo man Madeirawein probiert",
            paragraphs: [
              "Im Zentrum von Funchal liegen die Kellereien der alten Häuser, etwa Blandy's Wine Lodge an der Avenida Arriaga, mit Kellerführungen und Verkostungen, auch alter Weine. Auch andere Erzeuger haben Probierstuben in der Altstadt.",
              "Terrassenweinberge sieht man auf dem Weg nach Câmara de Lobos und Estreito de Câmara de Lobos, im Norden bei São Vicente. Ende August und Anfang September gibt es beim Weinfest Weinlese und Verkostungen.",
            ],
          },
          {
            heading: "Madeira-Rum",
            paragraphs: [
              "Madeira-Rum ist Rhum agricole: Er wird nur aus frischem Zuckerrohrsaft hergestellt, nicht aus Melasse wie die meisten Rums der Welt. Der Name „Rum da Madeira“ ist eine geschützte geografische Angabe, mit mindestens 37,5 % Alkohol.",
              "Der bekannteste Erzeuger ist Engenhos do Norte in Porto da Cruz im Nordosten. Die Fabrik arbeitet seit 1927 und ist die einzige Brennerei der Insel mit Dampfmaschinen. Das Rohr wird im Frühjahr zur Erntezeit gepresst; im Laden an der Fabrik kann man Rum, Poncha und Zuckerrohrhonig (mel de cana) probieren.",
            ],
          },
          {
            heading: "Poncha",
            paragraphs: [
              "Poncha ist der Cocktail der Insel. Klassisch: Zuckerrohrschnaps (aguardente de cana), Honig und Zitronensaft. Die „Fischer“-Variante (à pescador) wird mit Zucker und Zitrone gemacht, die „regionale“ mit Orange. Alles wird mit einem Holzstab verquirlt — ein fester Teil des Rezepts. Heute gibt es Poncha auch mit Maracuja, Mandarine und anderen Früchten.",
              "Der bekannteste Ort ist die Taberna da Poncha in Serra de Água, an der Straße nach Norden: Seit über 60 Jahren gibt es hier Poncha, dazu Erdnüsse, deren Schalen auf den Boden fallen. Poncha gibt es auch in den Bars von Câmara de Lobos und in der Markthalle Mercado dos Lavradores in Funchal.",
              "Poncha ist süß und man schmeckt den Alkohol kaum, aber sie ist stark — ein oder zwei Gläschen genügen.",
            ],
          },
          {
            heading: "Alles an einem Tag probieren",
            paragraphs: [
              "Wer selbst fährt, muss auf Verkostungen verzichten: In Portugal liegt die Grenze bei 0,5 Promille. Bei einer Tour mit Pavel fährt er, sodass Sie an einem Tag Poncha in Serra de Água, Rum in Porto da Cruz und Madeirawein in Funchal probieren können.",
            ],
          },
        ],
        cta: "Lust auf einen Tag mit Poncha, Rum und Madeirawein? Schreiben Sie, was Sie interessiert — Pavel plant die Route.",
      },
      fr: {
        title: "Vin de Madère, rhum et poncha : que boire à Madère et où goûter",
        seoTitle: "Vin de Madère, rhum et poncha : que goûter et où",
        description:
          "Ce qui distingue le vin de Madère d'un vin ordinaire, ses cépages et styles et comment lire l'étiquette, ce que sont le rhum de Madère et la poncha, et où les goûter à Funchal, Porto da Cruz et Serra de Água.",
        lead: "Madère a trois boissons qui méritent qu'on leur consacre du temps : le vin de Madère, un vin muté, le rhum issu du jus frais de canne à sucre et la poncha, le cocktail local au miel et au citron. Voici ce qui les distingue, comment choisir une bouteille à rapporter et où goûter chacune.",
        sections: [
          {
            heading: "Le vin de Madère : ce qui le distingue",
            paragraphs: [
              "Le madère est un vin muté titrant 17 à 22 %. On ajoute de l'eau-de-vie de raisin au vin jeune, puis on le laisse longuement vieillir au chaud. C'est ce qui le rend unique : des notes de caramel, de fruits secs et de noix, et une bouteille ouverte se garde des mois.",
              "Il existe deux méthodes de vieillissement. Le canteiro : les fûts passent des années sous les toits des chais, où il fait chaud l'été. L'estufagem : le vin est chauffé quelques mois en cuve, ce qui donne des madères plus simples et plus abordables. Les meilleurs vins vieillissent en canteiro pendant des décennies.",
            ],
          },
          {
            heading: "Les styles de madère : du sec au doux",
            paragraphs: [
              "L'étiquette indique souvent le cépage, qui renseigne sur le degré de douceur.",
            ],
            list: [
              "Sercial — sec, avec une acidité élevée ; parfait en apéritif.",
              "Verdelho — demi-sec, avec les entrées et les soupes.",
              "Boal (ou Bual) — demi-doux, avec les fromages et les desserts.",
              "Malvasia (Malmsey en anglais) — doux, avec les desserts et le café.",
              "Tinta Negra — le cépage le plus planté de l'île, utilisé pour des madères de toute douceur ; l'étiquette indique alors « sec », « demi-doux », etc.",
            ],
          },
          {
            heading: "Lire l'étiquette",
            paragraphs: [],
            list: [
              "5, 10, 15, 20 ans et plus — l'âge moyen des vins de l'assemblage. Plus il est vieux, plus il est complexe et cher.",
              "Colheita — vin d'une seule année de récolte.",
              "Frasqueira — madère millésimé d'un seul cépage et d'une seule année, au moins 20 ans en fût. Le sommet du madère.",
              "Si l'un des cépages classiques figure sur la bouteille, le vin est fait uniquement de ce cépage.",
            ],
          },
          {
            heading: "Où goûter le madère",
            paragraphs: [
              "Le centre de Funchal abrite les chais des vieilles maisons, comme Blandy's Wine Lodge sur l'Avenida Arriaga, avec visites des caves et dégustations, y compris de vins anciens. D'autres producteurs ont aussi des salles de dégustation dans la vieille ville.",
              "On voit des vignes en terrasses en allant à Câmara de Lobos et Estreito de Câmara de Lobos, et au nord autour de São Vicente. Fin août et début septembre, la Fête du vin propose vendanges et dégustations.",
            ],
          },
          {
            heading: "Le rhum de Madère",
            paragraphs: [
              "Le rhum de Madère est un rhum agricole : il est fait uniquement de jus frais de canne à sucre, et non de mélasse comme la plupart des rhums du monde. Le nom « Rum da Madeira » est une indication géographique protégée, avec au moins 37,5 % d'alcool.",
              "Le producteur le plus connu est Engenhos do Norte à Porto da Cruz, au nord-est. L'usine fonctionne depuis 1927 et c'est la seule distillerie de l'île équipée de machines à vapeur. La canne est pressée au printemps, à la récolte, et la boutique de l'usine permet de goûter rhum, poncha et miel de canne (mel de cana).",
            ],
          },
          {
            heading: "La poncha",
            paragraphs: [
              "La poncha est le cocktail emblématique de l'île. La version classique : eau-de-vie de canne (aguardente de cana), miel et jus de citron. La version « du pêcheur » (à pescador) se fait avec du sucre et du citron, la « régionale » avec de l'orange. Le tout est fouetté avec un bâton en bois — partie indispensable de la recette. On trouve aujourd'hui aussi de la poncha au fruit de la passion, à la mandarine et à d'autres fruits.",
              "L'adresse la plus célèbre est la Taberna da Poncha à Serra de Água, sur la route du nord : on y sert la poncha depuis plus de 60 ans, avec des cacahuètes dont les coques finissent par terre. On en boit aussi dans les bars de Câmara de Lobos et au Mercado dos Lavradores à Funchal.",
              "La poncha est sucrée et l'alcool se sent à peine, mais elle est forte : un ou deux petits verres suffisent.",
            ],
          },
          {
            heading: "Tout goûter en une journée",
            paragraphs: [
              "Si vous conduisez, il faudra renoncer aux dégustations : la limite au Portugal est de 0,5 g/l. Lors d'une excursion avec Pavel, c'est lui qui conduit : vous pouvez goûter la poncha à Serra de Água, le rhum à Porto da Cruz et le madère à Funchal le même jour.",
            ],
          },
        ],
        cta: "Envie d'une journée poncha, rhum et madère ? Dites-nous ce qui vous intéresse — Pavel préparera l'itinéraire.",
      },
      uk: {
        title: "Мадера, ром і пунша: що пити на Мадейрі та де скуштувати",
        seoTitle: "Вино мадера, ром і пунша: що скуштувати на Мадейрі",
        description:
          "Чим мадера відрізняється від звичайного вина, які бувають сорти й як читати етикетку, що таке ром Мадейри й пунша, де їх куштувати у Фуншалі, Порту-да-Круш і Серра-де-Агуа.",
        lead: "На Мадейрі є три напої, заради яких варто виділити час: міцне вино мадера, ром із соку цукрової тростини і пунша — місцевий коктейль із медом і лимоном. Розповідаємо, чим вони відрізняються, як обрати пляшку додому і де скуштувати кожен.",
        sections: [
          {
            heading: "Мадера: чим вона відрізняється від звичайного вина",
            paragraphs: [
              "Мадера — кріплене вино міцністю від 17 до 22 градусів. До молодого вина додають виноградний спирт, а потім довго витримують у теплі. Саме це робить його особливим: у мадери ноти карамелі, сухофруктів і горіхів, а відкрита пляшка зберігається місяцями.",
              "Витримують двома способами. Кантейру (canteiro) — бочки роками стоять під дахом винних льохів, де влітку спекотно. Ештуфажень (estufagem) — вино кілька місяців прогрівають у баках, так отримують простіші й доступніші мадери. Найкращі вина витримують способом кантейру десятиліттями.",
            ],
          },
          {
            heading: "Сорти мадери: від сухої до солодкої",
            paragraphs: [
              "На етикетці часто вказано сорт винограду — за ним можна зрозуміти, наскільки вино солодке.",
            ],
            list: [
              "Серсіал (Sercial) — суха, з високою кислотністю; добра як аперитив.",
              "Вердельо (Verdelho) — напівсуха, пасує до закусок і супів.",
              "Боал (Boal або Bual) — напівсолодка, до сирів і десертів.",
              "Мальвазія (Malvasia, англійською Malmsey) — солодка, до десертів і кави.",
              "Тінта-Негра (Tinta Negra) — найпоширеніший сорт на острові, з нього роблять мадеру будь-якої солодкості; на етикетці тоді пишуть «суха», «напівсолодка» тощо.",
            ],
          },
          {
            heading: "Як читати етикетку",
            paragraphs: [],
            list: [
              "Вік 5, 10, 15, 20 років і більше — середній вік вин у купажі. Що старше, то складніший смак і вища ціна.",
              "Colheita — вино врожаю одного року.",
              "Frasqueira — вінтажна мадера одного сорту й одного року, щонайменше 20 років у бочці. Це вершина мадери.",
              "Якщо на пляшці вказано один із класичних сортів, вино зроблене тільки з нього.",
            ],
          },
          {
            heading: "Де скуштувати мадеру",
            paragraphs: [
              "У центрі Фуншала працюють винні льохи старих домів, наприклад Blandy's Wine Lodge на Avenida Arriaga: там проводять екскурсії льохами й дегустації, зокрема старих вин. Дегустаційні бари є й в інших виробників у старому місті.",
              "Виноградники на терасах видно дорогою до Камари-ді-Лобуш та Ештрейту-ді-Камара-ді-Лобуш, а на півночі — біля Сан-Вісенті. Наприкінці серпня — на початку вересня проходить Свято вина зі збором винограду й дегустаціями.",
            ],
          },
          {
            heading: "Ром Мадейри",
            paragraphs: [
              "Ром Мадейри — це ром агріколь: його роблять тільки зі свіжого соку цукрової тростини, а не з патоки, як більшість ромів у світі. Назва «Rum da Madeira» захищена географічним зазначенням, міцність — не менше 37,5 градуса.",
              "Найвідоміший виробник — Engenhos do Norte у Порту-да-Круш на північному сході. Завод працює з 1927 року, і це єдина винокурня на острові з паровими машинами. Тростину давлять навесні, під час збору врожаю, а в магазині при заводі можна скуштувати ром, пуншу й мед із тростини (mel de cana).",
            ],
          },
          {
            heading: "Пунша",
            paragraphs: [
              "Пунша — головний місцевий коктейль. Класика — тростинна горілка (aguardente de cana), мед і лимонний сік. Варіант «по-рибальськи» (à pescador) роблять із цукром і лимоном, «регіональний» — з апельсином. Усе збивають дерев’яною паличкою-мішалкою — це обов’язкова частина рецепта. Зараз є пунша з маракуєю, мандарином та іншими фруктами.",
              "Найвідоміше місце — Taberna da Poncha у Серра-де-Агуа, дорогою на північ: тут наливають пуншу понад 60 років, до неї дають арахіс, а шкаралупу кидають на підлогу. Пуншу також роблять у барах Камара-ді-Лобуш і на ринку Лаврадоріш у Фуншалі.",
              "Пунша солодка, і алкоголь майже не відчувається, але вона міцна — однієї-двох склянок достатньо.",
            ],
          },
          {
            heading: "Як скуштувати все за один день",
            paragraphs: [
              "Якщо ви за кермом, дегустації доведеться пропустити: у Португалії допустимо не більше 0,5 проміле. На екскурсії з Павлом за кермом він, тож можна спокійно скуштувати пуншу в Серра-де-Агуа, ром у Порту-да-Круш і мадеру у Фуншалі за один день.",
            ],
          },
        ],
        cta: "Хочете смачний день на Мадейрі — з пуншею, ромом і мадерою? Напишіть, що вам цікаво, — Павло складе маршрут.",
      },
      be: {
        title: "Мадэра, ром і пунша: што піць на Мадэйры і дзе пакаштаваць",
        seoTitle: "Віно мадэра, ром і пунша: што пакаштаваць на Мадэйры",
        description:
          "Чым мадэра адрозніваецца ад звычайнага віна, якія бываюць гатункі і як чытаць этыкетку, што такое ром Мадэйры і пунша, дзе іх каштаваць у Фуншале, Порту-да-Круш і Сера-дэ-Агуа.",
        lead: "На Мадэйры тры напоі, дзеля якіх варта знайсці час: моцнае віно мадэра, ром з соку цукровага трыснягу і пунша — мясцовы кактэйль з мёдам і лімонам. Расказваем, чым яны адрозніваюцца, як выбраць бутэльку дадому і дзе пакаштаваць кожны.",
        sections: [
          {
            heading: "Мадэра: чым яна адрозніваецца ад звычайнага віна",
            paragraphs: [
              "Мадэра — крэпленае віно моцнасцю ад 17 да 22 градусаў. У маладое віно дадаюць вінаградны спірт, а потым доўга вытрымліваюць у цяпле. Гэта і робіць яго асаблівым: у мадэры ноты карамелі, сухафруктаў і арэхаў, а адкрытая бутэлька захоўваецца месяцамі.",
              "Вытрымліваюць двума спосабамі. Кантэйру (canteiro) — бочкі гадамі стаяць пад дахам вінных скляпоў, дзе летам горача. Эштуфажэнь (estufagem) — віно некалькі месяцаў награваюць у баках, так атрымліваюць больш простыя і даступныя мадэры. Лепшыя віны вытрымліваюць спосабам кантэйру дзесяцігоддзямі.",
            ],
          },
          {
            heading: "Гатункі мадэры: ад сухой да салодкай",
            paragraphs: [
              "На этыкетцы часта пазначаны гатунак вінаграду — па ім можна зразумець, наколькі віно салодкае.",
            ],
            list: [
              "Сэрсіял (Sercial) — сухая, з высокай кіслотнасцю; добрая як апэрытыў.",
              "Вердэльё (Verdelho) — паўсухая, пасуе да закусак і супаў.",
              "Боал (Boal або Bual) — паўсалодкая, да сыроў і дэсертаў.",
              "Мальвазія (Malvasia, па-англійску Malmsey) — салодкая, да дэсертаў і кавы.",
              "Тынта-Негра (Tinta Negra) — самы распаўсюджаны гатунак на востраве, з яго робяць мадэру любой саладосці; на этыкетцы тады пішуць «сухая», «паўсалодкая» і гэтак далей.",
            ],
          },
          {
            heading: "Як чытаць этыкетку",
            paragraphs: [],
            list: [
              "Узрост 5, 10, 15, 20 гадоў і больш — сярэдні ўзрост він у купажы. Чым старэйшае, тым складанейшы смак і вышэйшая цана.",
              "Colheita — віно ўраджаю аднаго года.",
              "Frasqueira — вінтажная мадэра аднаго гатунку і аднаго года, не менш за 20 гадоў у бочцы. Гэта вяршыня мадэры.",
              "Калі на бутэльцы пазначаны адзін з класічных гатункаў, віно зроблена толькі з яго.",
            ],
          },
          {
            heading: "Дзе пакаштаваць мадэру",
            paragraphs: [
              "У цэнтры Фуншала працуюць вінныя склепы старых дамоў, напрыклад Blandy's Wine Lodge на Avenida Arriaga: там праводзяць экскурсіі па скляпах і дэгустацыі, у тым ліку старых він. Дэгустацыйныя бары ёсць і ў іншых вытворцаў у старым горадзе.",
              "Вінаграднікі на тэрасах відаць па дарозе ў Камару-дзі-Лобуш і Эштрэйту-дзі-Камара-дзі-Лобуш, а на поўначы — каля Сан-Вісэнці. У канцы жніўня — пачатку верасня праходзіць Свята віна са зборам вінаграду і дэгустацыямі.",
            ],
          },
          {
            heading: "Ром Мадэйры",
            paragraphs: [
              "Ром Мадэйры — гэта ром агрыколь: яго робяць толькі са свежага соку цукровага трыснягу, а не з патакі, як большасць ромаў у свеце. Назва «Rum da Madeira» абароненая геаграфічным указаннем, моцнасць — не менш за 37,5 градуса.",
              "Самы вядомы вытворца — Engenhos do Norte у Порту-да-Круш на паўночным усходзе. Завод працуе з 1927 года, і гэта адзіная вінакурня на востраве з паравымі машынамі. Трыснёг ціснуць увесну, падчас збору ўраджаю, а ў краме пры заводзе можна пакаштаваць ром, пуншу і мёд з трыснягу (mel de cana).",
            ],
          },
          {
            heading: "Пунша",
            paragraphs: [
              "Пунша — галоўны мясцовы кактэйль. Класіка — трыснёгавая гарэлка (aguardente de cana), мёд і лімонавы сок. Варыянт «па-рыбацку» (à pescador) робяць з цукрам і лімонам, «рэгіянальны» — з апельсінам. Усё ўзбіваюць драўлянай палачкай-мешалкай — гэта абавязковая частка рэцэпта. Цяпер ёсць пунша з маракуйяй, мандарынам і іншай садавінай.",
              "Самае вядомае месца — Taberna da Poncha у Сера-дэ-Агуа, па дарозе на поўнач: тут наліваюць пуншу больш за 60 гадоў, да яе даюць арахіс, а шкарлупінне кідаюць на падлогу. Пуншу таксама робяць у барах Камара-дзі-Лобуш і на рынку Лаўрадорыш у Фуншале.",
              "Пунша салодкая, і алкаголь амаль не адчуваецца, але яна моцная — аднаго-двух шкляначак дастаткова.",
            ],
          },
          {
            heading: "Як пакаштаваць усё за адзін дзень",
            paragraphs: [
              "Калі вы за рулём, дэгустацыі давядзецца прапусціць: у Партугаліі дапушчальна не больш за 0,5 праміле. На экскурсіі з Паўлам за рулём ён, таму можна спакойна пакаштаваць пуншу ў Сера-дэ-Агуа, ром у Порту-да-Круш і мадэру ў Фуншале за адзін дзень.",
            ],
          },
        ],
        cta: "Хочаце смачны дзень на Мадэйры — з пуншай, ромам і мадэрай? Напішыце, што вам цікава, — Павел складзе маршрут.",
      },
    },
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export const articlesHeading: Record<Lang, string> = {
  en: "Articles for planning your trip",
  de: "Artikel zur Reiseplanung",
  fr: "Articles pour préparer votre voyage",
  be: "Артыкулы для планавання паездкі",
  uk: "Статті для планування поїздки",
  ru: "Статьи для планирования поездки",
};
