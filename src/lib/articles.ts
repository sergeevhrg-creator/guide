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
