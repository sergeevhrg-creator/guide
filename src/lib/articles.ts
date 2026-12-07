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
    slug: "new-year-madeira",
    updated: "2026-11-30",
    imageId: "fireworks",
    relatedTours: ["funchal", "sunrise", "whole-island", "east-north"],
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
        seoTitle: "New Year on Madeira 2026/2027: Funchal Fireworks Guide",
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
      be: {
        title: "Новы год на Мадэйры 2026/2027: феерверк, агні і святочная праграма",
        seoTitle: "Новы год на Мадэйры 2026/2027: феерверк у Фуншале",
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
        seoTitle: "Новий рік на Мадейрі 2026/2027: феєрверк у Фуншалі",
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
        seoTitle: "Новый год на Мадейре 2026/2027: фейерверк в Фуншале",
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
              "Цена за машину, а не за человека: до 4 гостей, от 150 € за 5 часов, каждый следующий час +30 €. Входные билеты, дегустации и обед оплачиваются отдельно. Предоплата не нужна, детское кресло бесплатно.",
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
              "Ціна за машину, а не за людину: до 4 гостей, від 150 € за 5 годин, кожна наступна година +30 €. Вхідні квитки, дегустації та обід оплачуються окремо. Передоплата не потрібна, дитяче крісло безкоштовно.",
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
              "Цана за машыну, а не за чалавека: да 4 гасцей, ад 150 € за 5 гадзін, кожная наступная гадзіна +30 €. Уваходныя білеты, дэгустацыі і абед аплачваюцца асобна. Перадаплата не патрэбна, дзіцячае крэсла бясплатна.",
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
              "The price is per car, not per person: up to 4 guests, from €150 for 5 hours and €30 for each extra hour. Entrance tickets, tastings and lunch are paid separately. No prepayment; a child seat is free.",
            ],
          },
        ],
        cta: "Send your ship’s name, the date and your flight time — Pavel will suggest a route from the airport to the terminal (or the other way round) with time to spare.",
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
              "Полный день на леваде Калдейран-Верде — около 7 часов, 210 € за машину до 4 человек. Забираю из отеля, заранее оформляем билеты на тропу, а накануне я проверяю погоду и официальный статус тропы.",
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
              "Повний день на леваді Калдейран-Верде — близько 7 годин, 210 € за машину до 4 осіб. Забираю з готелю, заздалегідь оформлюємо квитки на стежку, а напередодні я перевіряю погоду й офіційний статус стежки.",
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
              "Поўны дзень на леваде Калдэйран-Вердэ — каля 7 гадзін, 210 € за машыну да 4 чалавек. Забіраю з гатэля, загадзя афармляем білеты на сцежку, а напярэдадні я правяраю надвор’е і афіцыйны статус сцежкі.",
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
              "A full day on the Caldeirão Verde levada — about 7 hours, €210 per car for up to 4 guests. I pick you up at your hotel, we book the trail tickets in advance, and the day before I check the weather and the official trail status.",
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
              "Цена — за машину, а не за человека: до 4 гостей, от 150 € за 5 часов. Забираю из отеля или с лайнера.",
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
              "Ціна — за машину, а не за людину: до 4 гостей, від 150 € за 5 годин. Забираю з готелю або з лайнера.",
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
              "Цана — за машыну, а не за чалавека: да 4 гасцей, ад 150 € за 5 гадзін. Забіраю з гатэля або з лайнера.",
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
              "The price is per car, not per person: up to 4 guests, from €150 for 5 hours. Pick-up from your hotel or cruise ship.",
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
              "Цена — за машину, а не за человека: до 4 гостей, от 150 € за 5 часов. Забираю из отеля или с лайнера.",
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
              "Ціна — за машину, а не за людину: до 4 гостей, від 150 € за 5 годин. Забираю з готелю або з лайнера.",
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
              "Цана — за машыну, а не за чалавека: да 4 гасцей, ад 150 € за 5 гадзін. Забіраю з гатэля або з лайнера.",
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
              "The price is per car, not per person: up to 4 guests, from €150 for 5 hours. Pick-up from your hotel or cruise ship.",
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
        ru: "/assets/madeira-beaches-map-ru.webp",
        be: "/assets/madeira-beaches-map-ru.webp",
        uk: "/assets/madeira-beaches-map-ru.webp",
      },
      alt: {
        en: "Map of Madeira with 31 numbered beaches and ocean pools, coloured by type, with entry prices",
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
              "Цена за машину, а не за человека: до 4 гостей, от 150 € за 5 часов. Забираю из отеля или с круизного лайнера. Возьмите купальник и полотенце.",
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
              "The price is per car, not per person: up to 4 guests, from €150 for 5 hours. Pick-up from your hotel or cruise ship. Bring a swimsuit and a towel.",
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
              "Цана за машыну, а не за чалавека: да 4 гасцей, ад 150 € за 5 гадзін. Забіраю з гатэля або з круізнага лайнера. Вазьміце купальнік і ручнік.",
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
              "Ціна за машину, а не за людину: до 4 гостей, від 150 € за 5 годин. Забираю з готелю або з круїзного лайнера. Візьміть купальник і рушник.",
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
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export const articlesHeading: Record<Lang, string> = {
  en: "Articles for planning your trip",
  be: "Артыкулы для планавання паездкі",
  uk: "Статті для планування поїздки",
  ru: "Статьи для планирования поездки",
};
