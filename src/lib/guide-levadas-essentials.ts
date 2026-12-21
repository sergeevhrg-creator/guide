import type { GuideEssential } from "./guide-content.ts";

/**
 * Background for the levada walks guide page: what a levada is, trail codes,
 * choosing a level, fees, safety and transport. Facts: UNESCO Tentative List,
 * Visit Portugal, IFCN, Portaria n.º 662/2026 (see /articles/madeira-trail-fees).
 */
export const levadasEssentials: GuideEssential[] = [
  {
    heading: {
      en: "What a levada is",
      be: "Што такое левада",
      uk: "Що таке левада",
      ru: "Что такое левада",
      de: "Was eine Levada ist",
      fr: "Qu'est-ce qu'une levada",
    },
    paragraphs: [
      {
        en: "The first levadas were built soon after the island was settled in the 15th century, to water the sugarcane fields in the south. The channels are cut into rock, run through tunnels and stretch for hundreds of kilometres: estimates of their total length range from 2,000 to 3,000 km. They still work today, supplying water for farming, drinking water and electricity. The levada system is on UNESCO's World Heritage Tentative List.",
        be: "Першыя левады пачалі будаваць неўзабаве пасля засялення вострава ў XV стагоддзі — вада была патрэбная для палёў цукровага трыснягу на поўдні. Каналы высечаныя ў скалах, праходзяць праз тунэлі і цягнуцца на сотні кіламетраў: па розных ацэнках, іх агульная даўжыня — ад 2 да 3 тысяч кіламетраў. Левады дагэтуль працуюць — даюць ваду для палёў, пітную ваду і электраэнергію. Сістэма левад унесена ў папярэдні спіс Сусветнай спадчыны ЮНЕСКА.",
        uk: "Перші левади почали будувати невдовзі після заселення острова в XV столітті — вода була потрібна для полів цукрової тростини на півдні. Канали вирубані у скелях, проходять крізь тунелі й тягнуться на сотні кілометрів: за різними оцінками, їхня загальна довжина — від 2 до 3 тисяч кілометрів. Левади досі працюють — дають воду для полів, питну воду й електроенергію. Систему левад внесено до попереднього списку Світової спадщини ЮНЕСКО.",
        ru: "Первые левады начали строить вскоре после заселения острова в XV веке — вода нужна была для полей сахарного тростника на юге. Каналы вырублены в скалах, проходят через тоннели и тянутся на сотни километров: по разным оценкам, их общая длина — от 2 до 3 тысяч километров. Левады до сих пор работают — дают воду для полей, питьевую воду и электроэнергию. Система левад внесена в предварительный список Всемирного наследия ЮНЕСКО.",
        de: "Die ersten Levadas entstanden bald nach der Besiedlung der Insel im 15. Jahrhundert, um die Zuckerrohrfelder im Süden zu bewässern. Die Kanäle sind in den Fels gehauen, führen durch Tunnel und ziehen sich über Hunderte Kilometer: Schätzungen zur Gesamtlänge reichen von 2.000 bis 3.000 km. Sie sind bis heute in Betrieb und liefern Wasser für die Landwirtschaft, Trinkwasser und Strom. Das Levada-System steht auf der Tentativliste des UNESCO-Welterbes.",
        fr: "Les premières levadas ont été construites peu après le peuplement de l'île au XVe siècle, pour irriguer les champs de canne à sucre du sud. Les canaux sont taillés dans la roche, traversent des tunnels et s'étendent sur des centaines de kilomètres : selon les estimations, leur longueur totale va de 2 000 à 3 000 km. Ils fonctionnent toujours et fournissent de l'eau pour l'agriculture, l'eau potable et l'électricité. Le réseau des levadas figure sur la liste indicative du patrimoine mondial de l'UNESCO.",
      },
      {
        en: "A path for the channel keepers runs alongside, and that is what walkers use. Most routes are almost level — the water flows on a gentle gradient — but in places the path is narrow and runs above a drop.",
        be: "Уздоўж канала ідзе сцежка для даглядчыкаў, па якой і гуляюць турысты. Большасць маршрутаў амаль без перападу вышыні — левада цячэ з невялікім ухілам, — але месцамі сцежка вузкая і ідзе над абрывам.",
        uk: "Уздовж каналу йде стежка для доглядачів, якою й гуляють туристи. Більшість маршрутів майже без перепаду висоти — левада тече з невеликим ухилом, — але подекуди стежка вузька й іде над урвищем.",
        ru: "Вдоль канала идёт тропинка для смотрителей, по которой и гуляют туристы. Большинство маршрутов почти без перепада высоты — левада течёт с небольшим уклоном, — но местами тропа узкая и идёт над обрывом.",
        de: "Daneben verläuft ein Pfad für die Kanalwärter, den Wanderer nutzen. Die meisten Routen sind fast eben — das Wasser fließt mit geringem Gefälle —, doch stellenweise ist der Pfad schmal und führt über Abgründe.",
        fr: "Un sentier pour les gardiens du canal le longe : c'est celui qu'empruntent les randonneurs. La plupart des itinéraires sont presque plats — l'eau suit une faible pente —, mais par endroits le sentier est étroit et longe un à-pic.",
      },
    ],
  },
  {
    heading: {
      en: "Levada, vereda and PR codes",
      be: "Левада, верэда і код PR",
      uk: "Левада, вереда і код PR",
      ru: "Левада, вереда и код PR",
      de: "Levada, Vereda und PR-Codes",
      fr: "Levada, vereda et codes PR",
    },
    paragraphs: [
      {
        en: "A vereda is a mountain footpath rather than a channel — the route up Pico Ruivo is one. The island's official walking routes carry a PR code (for example PR6 or PR11). They are maintained by IFCN, the nature conservation institute, whose website shows which trails are open and which are closed after heavy rain or rockfalls.",
        be: "Верэда — гэта горная сцежка, а не канал: па такой ідуць, напрыклад, на Піку-Руйву. Афіцыйныя пешыя маршруты вострава пазначаныя кодам PR (напрыклад, PR6 ці PR11). Іх абслугоўвае прыродаахоўны інстытут IFCN, і на яго сайце відаць, якія сцежкі зараз адкрытыя, а якія зачыненыя пасля залеваў ці абвалаў.",
        uk: "Вереда — це гірська стежка, а не канал: такою йдуть, наприклад, на Піку-Руйву. Офіційні піші маршрути острова позначені кодом PR (наприклад, PR6 чи PR11). Їх обслуговує природоохоронний інститут IFCN, і на його сайті видно, які стежки зараз відкриті, а які закриті після злив чи обвалів.",
        ru: "Вереда — это горная тропа, а не канал: по такой идут, например, на Пику-Руйву. Официальные пешие маршруты острова обозначены кодом PR (например, PR6 или PR11). Их обслуживает природоохранный институт IFCN, и на его сайте видно, какие тропы сейчас открыты, а какие закрыты после ливней или обвалов.",
        de: "Eine Vereda ist ein Bergpfad statt eines Kanals — etwa der Weg auf den Pico Ruivo. Die offiziellen Wanderwege der Insel tragen einen PR-Code (zum Beispiel PR6 oder PR11). Sie werden vom Naturschutzinstitut IFCN betreut; auf dessen Website steht, welche Wege offen und welche nach Starkregen oder Steinschlag gesperrt sind.",
        fr: "Une vereda est un sentier de montagne et non un canal — la montée au Pico Ruivo en est une. Les itinéraires officiels de l'île portent un code PR (par exemple PR6 ou PR11). Ils sont entretenus par l'IFCN, l'institut de conservation de la nature, dont le site indique quels sentiers sont ouverts et lesquels sont fermés après de fortes pluies ou des éboulements.",
      },
      {
        en: "Walking a closed trail is forbidden and dangerous. Check the status the day before and on the day.",
        be: "Хадзіць па зачыненай сцежцы забаронена і небяспечна. Правярайце статус маршруту напярэдадні і ў дзень прагулкі.",
        uk: "Ходити закритою стежкою заборонено й небезпечно. Перевіряйте статус маршруту напередодні й у день прогулянки.",
        ru: "Ходить по закрытой тропе запрещено и опасно. Проверяйте статус маршрута накануне и в день прогулки.",
        de: "Gesperrte Wege zu begehen ist verboten und gefährlich. Prüfen Sie den Status am Vortag und am Tag selbst.",
        fr: "Emprunter un sentier fermé est interdit et dangereux. Vérifiez son statut la veille et le jour même.",
      },
    ],
  },
  {
    heading: {
      en: "How to choose a route you can manage",
      be: "Як выбраць маршрут па сілах",
      uk: "Як обрати маршрут до снаги",
      ru: "Как выбрать маршрут по силам",
      de: "Eine passende Route wählen",
      fr: "Choisir un itinéraire à sa mesure",
    },
    paragraphs: [
      {
        en: "If you are walking with children or rarely hike, start with Balcões or the short Rabaçal routes. 25 Fontes takes three to four hours on your feet, with a descent and climb from the car park. Caldeirão Verde is a full day with tunnels and exposed sections — go if you are steady on trails and comfortable with heights.",
        be: "Калі вы гуляеце з дзецьмі або рэдка ходзіце пешшу, пачніце з Балкойнш або кароткіх маршрутаў Рабасала. Для 25 крыніц трэба гадзіны тры-чатыры на нагах і спуск-уздым ад паркоўкі. Калдэйран-Вердэ — цэлы дзень, тунэлі і ўчасткі над абрывам, туды варта ісці, калі вы ўпэўнена ходзіце па сцежках і не баіцеся вышыні.",
        uk: "Якщо ви гуляєте з дітьми або рідко ходите пішки, почніть із Балкойнш або коротких маршрутів Рабасала. Для 25 джерел потрібно години три-чотири на ногах і спуск-підйом від парковки. Калдейран-Верде — цілий день, тунелі й ділянки над урвищем, туди варто йти, якщо ви впевнено ходите стежками й не боїтеся висоти.",
        ru: "Если вы гуляете с детьми или редко ходите пешком, начните с Балкойнш или коротких маршрутов Рабасала. Для 25 источников нужно часа три-четыре на ногах и спуск-подъём от парковки. Калдейран-Верде — целый день, тоннели и участки над обрывом, туда стоит идти, если вы уверенно ходите по тропам и не боитесь высоты.",
        de: "Wenn Sie mit Kindern wandern oder selten wandern, beginnen Sie mit Balcões oder den kurzen Routen in Rabaçal. Für 25 Fontes braucht man drei bis vier Stunden, mit Ab- und Aufstieg vom Parkplatz. Caldeirão Verde ist ein ganzer Tag mit Tunneln und ausgesetzten Stellen — nur wenn Sie trittsicher und schwindelfrei sind.",
        fr: "Si vous marchez avec des enfants ou randonnez rarement, commencez par Balcões ou les courts itinéraires de Rabaçal. Les 25 Fontes demandent trois à quatre heures de marche, avec une descente et une remontée depuis le parking. Le Caldeirão Verde est une journée entière avec tunnels et passages exposés — à faire si vous avez le pied sûr et pas le vertige.",
      },
      {
        en: "Look beyond the kilometres: a short trail can be steep and a long levada can be flat. If in doubt, tell Pavel your experience and the ages of your group, and he will suggest a route.",
        be: "Глядзіце не толькі на кіламетры: кароткая сцежка можа быць крутой, а доўгая левада — роўнай. Калі сумняваецеся, напішыце Паўлу свой досвед і ўзрост удзельнікаў — ён падбярэ маршрут.",
        uk: "Дивіться не лише на кілометри: коротка стежка може бути крутою, а довга левада — рівною. Якщо сумніваєтеся, напишіть Павлу свій досвід і вік учасників — він підбере маршрут.",
        ru: "Смотрите не только на километры: короткая тропа может быть крутой, а длинная левада — ровной. Если сомневаетесь, напишите Павлу свой опыт и возраст участников — он подберёт маршрут.",
        de: "Achten Sie nicht nur auf Kilometer: Ein kurzer Weg kann steil und eine lange Levada eben sein. Im Zweifel schreiben Sie Pavel Ihre Erfahrung und das Alter der Gruppe — er schlägt eine Route vor.",
        fr: "Ne regardez pas que les kilomètres : un sentier court peut être raide et une longue levada plate. En cas de doute, indiquez à Pavel votre expérience et l'âge des participants : il vous proposera un itinéraire.",
      },
    ],
  },
  {
    heading: {
      en: "Trail access: fees and booking",
      be: "Уваход на сцежкі: зборы і браніраванне",
      uk: "Вхід на стежки: збори та бронювання",
      ru: "Вход на тропы: сборы и бронирование",
      de: "Zugang zu den Wegen: Gebühren und Buchung",
      fr: "Accès aux sentiers : droits et réservation",
    },
    paragraphs: [
      {
        en: "PR routes carry an access fee, paid online in advance on the SIMplifica portal. In 2026 it is €4.50 per person. From 1 April 2027 it is €7.50, €15 or €18 depending on the route. Madeira residents do not pay. Details on prices and payment are in our separate article on trail fees.",
        be: "За ўваход на маршруты PR спаганяецца збор, яго аплачваюць загадзя анлайн на партале SIMplifica. У 2026 годзе — 4,50 € з чалавека. З 1 красавіка 2027 года — 7,50 €, 15 € або 18 € у залежнасці ад маршруту. Жыхары Мадэйры не плацяць. Падрабязна пра цэны і аплату — у асобным артыкуле пра зборы на сцежках.",
        uk: "За вхід на маршрути PR стягується збір, його оплачують заздалегідь онлайн на порталі SIMplifica. У 2026 році — 4,50 € з особи. З 1 квітня 2027 року — 7,50 €, 15 € або 18 € залежно від маршруту. Мешканці Мадейри не платять. Докладно про ціни й оплату — в окремій статті про збори на стежках.",
        ru: "За вход на маршруты PR взимается сбор, его оплачивают заранее онлайн на портале SIMplifica. В 2026 году — 4,50 € с человека. С 1 апреля 2027 года — 7,50 €, 15 € или 18 € в зависимости от маршрута. Жители Мадейры не платят. Подробно о ценах и оплате — в отдельной статье о сборах на тропах.",
        de: "Für PR-Routen fällt eine Zugangsgebühr an, die vorab online auf dem Portal SIMplifica bezahlt wird. 2026 sind es 4,50 € pro Person. Ab dem 1. April 2027 sind es je nach Route 7,50 €, 15 € oder 18 €. Einwohner Madeiras zahlen nichts. Details zu Preisen und Bezahlung finden Sie in unserem eigenen Artikel über die Wandergebühren.",
        fr: "Les itinéraires PR sont soumis à un droit d'accès, payé à l'avance en ligne sur le portail SIMplifica. En 2026, il est de 4,50 € par personne. À partir du 1er avril 2027, il sera de 7,50 €, 15 € ou 18 € selon l'itinéraire. Les résidents de Madère ne paient pas. Tous les détails sur les prix et le paiement figurent dans notre article dédié aux droits d'accès.",
      },
    ],
    link: {
      href: "/articles/madeira-trail-fees",
      label: {
        en: "Trail fees: prices and how to pay",
        be: "Зборы на сцежках: цэны і аплата",
        uk: "Збори на стежках: ціни й оплата",
        ru: "Сборы на тропах: цены и оплата",
        de: "Wandergebühren: Preise und Bezahlung",
        fr: "Droits d'accès aux sentiers : prix et paiement",
      },
    },
  },
  {
    heading: {
      en: "Staying safe on the levadas",
      be: "Бяспека на левадах",
      uk: "Безпека на левадах",
      ru: "Безопасность на левадах",
      de: "Sicher auf den Levadas",
      fr: "Sécurité sur les levadas",
    },
    paragraphs: [],
    list: [
      {
        en: "Check the trail status on the IFCN website and the forecast for the area — routes close after heavy rain.",
        be: "Правярайце статус сцежкі на сайце IFCN і прагноз надвор’я па раёне — пасля моцных дажджоў маршруты зачыняюць.",
        uk: "Перевіряйте статус стежки на сайті IFCN і прогноз погоди по району — після сильних дощів маршрути закривають.",
        ru: "Проверяйте статус тропы на сайте IFCN и прогноз погоды по району — после сильных дождей маршруты закрывают.",
        de: "Prüfen Sie den Wegstatus auf der IFCN-Website und die Vorhersage für die Region — nach Starkregen werden Routen gesperrt.",
        fr: "Vérifiez le statut du sentier sur le site de l'IFCN et la météo de la zone — les itinéraires ferment après de fortes pluies.",
      },
      {
        en: "Start in the morning: clouds often build in the mountains by midday, and car parks at popular trails fill up.",
        be: "Выходзьце раніцай: да абеду ў гарах часцей збіраюцца аблокі, а паркоўкі каля папулярных маршрутаў запаўняюцца.",
        uk: "Виходьте зранку: до обіду в горах частіше збираються хмари, а парковки біля популярних маршрутів заповнюються.",
        ru: "Выходите утром: к обеду в горах чаще собираются облака, а парковки у популярных маршрутов заполняются.",
        de: "Starten Sie morgens: Mittags ziehen in den Bergen oft Wolken auf, und Parkplätze an beliebten Wegen sind voll.",
        fr: "Partez le matin : en montagne, les nuages montent souvent vers midi, et les parkings des sentiers populaires se remplissent.",
      },
      {
        en: "Bring water, a snack, a torch for tunnels and a waterproof jacket.",
        be: "Бярыце ваду, перакус, ліхтарык для тунэляў і непрамакальную куртку.",
        uk: "Беріть воду, перекус, ліхтарик для тунелів і непромокальну куртку.",
        ru: "Берите воду, перекус, фонарик для тоннелей и непромокаемую куртку.",
        de: "Nehmen Sie Wasser, einen Snack, eine Taschenlampe für Tunnel und eine Regenjacke mit.",
        fr: "Prenez de l'eau, un en-cas, une lampe pour les tunnels et une veste imperméable.",
      },
      {
        en: "Stay on the path and do not climb over barriers for photos.",
        be: "Не сыходзьце са сцежкі і не заходзьце за агароджы дзеля фота.",
        uk: "Не сходьте зі стежки й не заходьте за огорожі заради фото.",
        ru: "Не сходите с тропы и не заходите за ограждения ради фото.",
        de: "Bleiben Sie auf dem Weg und klettern Sie nicht für Fotos über Absperrungen.",
        fr: "Restez sur le sentier et ne franchissez pas les barrières pour une photo.",
      },
      {
        en: "In an emergency call 112 and give the trail code.",
        be: "У экстранай сітуацыі тэлефануйце 112 і паведаміце код маршруту.",
        uk: "У надзвичайній ситуації телефонуйте 112 і повідомте код маршруту.",
        ru: "В экстренной ситуации звоните 112 и сообщите код маршрута.",
        de: "Im Notfall 112 anrufen und den Wegcode nennen.",
        fr: "En cas d'urgence, appelez le 112 et indiquez le code du sentier.",
      },
    ],
  },
  {
    heading: {
      en: "Getting there and back",
      be: "Як дабрацца і вярнуцца",
      uk: "Як дістатися й повернутися",
      ru: "Как добраться и вернуться",
      de: "Hin- und Rückweg",
      fr: "Aller et revenir",
    },
    paragraphs: [
      {
        en: "Many levadas are linear: they start in one place and end in another. Buses to trailheads are rare and taxis are hard to find in the mountains. People usually walk out and back or arrange for a car to wait at the end of the trail.",
        be: "Шмат левад лінейныя: пачынаюцца ў адным месцы, а заканчваюцца ў іншым. Аўтобусы да пачатку сцежак ходзяць рэдка, таксі ў гарах знайсці цяжка. Звычайна выбіраюць маршрут туды і назад або дамаўляюцца, каб машына чакала на выхадзе са сцежкі.",
        uk: "Багато левад лінійні: починаються в одному місці, а закінчуються в іншому. Автобуси до початку стежок ходять рідко, таксі в горах знайти важко. Зазвичай обирають маршрут туди й назад або домовляються, щоб машина чекала на виході зі стежки.",
        ru: "Многие левады линейные: начинаются в одном месте, а заканчиваются в другом. Автобусы к началу троп ходят редко, такси в горах найти трудно. Обычно выбирают маршрут туда и обратно или договариваются, чтобы машина ждала у выхода с тропы.",
        de: "Viele Levadas sind Streckenwanderungen: Sie beginnen an einem Ort und enden an einem anderen. Busse zu den Startpunkten fahren selten, Taxis sind in den Bergen schwer zu finden. Meist geht man hin und zurück oder lässt ein Auto am Ende warten.",
        fr: "Beaucoup de levadas sont linéaires : elles commencent à un endroit et finissent à un autre. Les bus vers les départs sont rares et les taxis difficiles à trouver en montagne. On fait donc souvent un aller-retour ou l'on prévoit une voiture à l'arrivée.",
      },
      {
        en: "On a tour with Pavel the car drops you at the start and picks you up where you finish, and he picks the route on the day — where it is dry and the trail is open.",
        be: "На экскурсіі з Паўлам машына прывозіць да пачатку маршруту і забірае там, дзе вы скончылі, а сам маршрут ён выбірае ў дзень прагулкі — там, дзе суха і сцежка адкрытая.",
        uk: "На екскурсії з Павлом машина привозить до початку маршруту й забирає там, де ви закінчили, а сам маршрут він обирає в день прогулянки — там, де сухо і стежка відкрита.",
        ru: "На экскурсии с Павлом машина привозит к началу маршрута и забирает там, где вы закончили, а сам маршрут он выбирает в день прогулки — там, где сухо и тропа открыта.",
        de: "Bei einer Tour mit Pavel bringt Sie das Auto zum Start und holt Sie dort ab, wo Sie ankommen; die Route wählt er am Tag selbst — dort, wo es trocken und der Weg offen ist.",
        fr: "Lors d'une excursion avec Pavel, la voiture vous dépose au départ et vous reprend à l'arrivée, et il choisit l'itinéraire le jour même — là où il fait sec et où le sentier est ouvert.",
      },
    ],
  },
];
