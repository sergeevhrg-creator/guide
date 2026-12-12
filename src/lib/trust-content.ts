import type { Lang } from "@/lib/i18n/lang";

// Confirmed by Pavel on 27 Nov 2026:
// - no prepayment, payment on the day of the tour, free cancellation;
// - pick-up from the guest's hotel anywhere on Madeira (cruise guests: Funchal port);
// - airport transfers (one way, per car, any number of passengers): Santa Cruz/Caniçal/Machico €15, Funchal €30, Calheta/Ponta do Sol/north €50;
// - cruise guests are back at the port at least 60 minutes before all aboard.
// "Car, driver, fuel and insurance included" comes from the confirmed hourly rate in tour-pricing.ts.

type Text = Record<Lang, string>;

export const heroPriceLine: Text = {
  en: "From €150 per car for up to 4 guests · €30/hour · no prepayment",
  de: "Ab 150 € pro Auto für bis zu 4 Gäste · 30 €/Stunde · keine Vorauszahlung",
  fr: "À partir de 150 € par voiture jusqu’à 4 personnes · 30 €/heure · sans acompte",
  be: "Ад 150 € за машыну да 4 чалавек · 30 €/гадзіна · без перадаплаты",
  uk: "Від 150 € за авто до 4 осіб · 30 €/година · без передоплати",
  ru: "От 150 € за машину до 4 человек · 30 €/час · без предоплаты",
};

export const bookingTitle: Text = {
  en: "How booking works",
  de: "So funktioniert die Buchung",
  fr: "Comment réserver",
  be: "Як праходзіць браніраванне",
  uk: "Як проходить бронювання",
  ru: "Как проходит бронирование",
};

export const bookingSteps: Array<{ title: Text; body: Text }> = [
  {
    title: {
      en: "Message Pavel",
      de: "Pavel schreiben",
      fr: "Écrire à Pavel",
      be: "Напішыце Паўлу",
      uk: "Напишіть Павлу",
      ru: "Напишите Павлу",
    },
    body: {
      en: "Send your dates, the number of guests and what you would like to see — on WhatsApp or Telegram.",
      de: "Senden Sie Ihre Daten, die Zahl der Gäste und was Sie sehen möchten — per WhatsApp oder Telegram.",
      fr: "Envoyez vos dates, le nombre de personnes et ce que vous aimeriez voir — sur WhatsApp ou Telegram.",
      be: "Пазначце даты, колькасць гасцей і што хочаце ўбачыць — у WhatsApp або Telegram.",
      uk: "Вкажіть дати, кількість гостей і що хочете побачити — у WhatsApp або Telegram.",
      ru: "Укажите даты, сколько вас и что хочется увидеть — в WhatsApp или Telegram.",
    },
  },
  {
    title: {
      en: "Agree the route",
      de: "Route abstimmen",
      fr: "Convenir de l’itinéraire",
      be: "Узгадняем маршрут",
      uk: "Узгоджуємо маршрут",
      ru: "Согласуем маршрут",
    },
    body: {
      en: "Pavel replies personally and suggests a route and timing that suit your group and the weather.",
      de: "Pavel antwortet persönlich und schlägt eine Route und Zeiten vor, die zu Ihrer Gruppe und zum Wetter passen.",
      fr: "Pavel vous répond personnellement et propose un itinéraire et des horaires adaptés à votre groupe et à la météo.",
      be: "Павел асабіста адкажа і прапануе маршрут і час пад вашу групу і надвор'е.",
      uk: "Павло особисто відповість і запропонує маршрут і час під вашу групу та погоду.",
      ru: "Павел лично ответит и предложит маршрут и время под вашу компанию и погоду.",
    },
  },
  {
    title: {
      en: "Pick-up at your hotel",
      de: "Abholung am Hotel",
      fr: "Prise en charge à l’hôtel",
      be: "Сустрэча ля гатэля",
      uk: "Зустріч біля готелю",
      ru: "Встреча у отеля",
    },
    body: {
      en: "We collect you from your hotel or apartment anywhere on Madeira. Cruise guests are met at Funchal port.",
      de: "Wir holen Sie an Ihrem Hotel oder Apartment überall auf Madeira ab. Kreuzfahrtgäste empfangen wir am Hafen von Funchal.",
      fr: "Nous venons vous chercher à votre hôtel ou appartement, partout à Madère. Les croisiéristes sont accueillis au port de Funchal.",
      be: "Забіраем ад вашага гатэля або апартаментаў у любым месцы Мадэйры. Круізных гасцей сустракаем у порце Фуншала.",
      uk: "Забираємо від вашого готелю чи апартаментів у будь-якій точці Мадейри. Круїзних гостей зустрічаємо в порту Фуншала.",
      ru: "Забираем от вашего отеля или апартаментов в любой точке Мадейры. Круизных гостей встречаем в порту Фуншала.",
    },
  },
  {
    title: {
      en: "Pay on the day",
      de: "Bezahlung am Tourtag",
      fr: "Paiement le jour même",
      be: "Аплата ў дзень экскурсіі",
      uk: "Оплата в день екскурсії",
      ru: "Оплата в день экскурсии",
    },
    body: {
      en: "No prepayment. You pay on the day of the tour, and cancellation is free.",
      de: "Keine Vorauszahlung. Sie bezahlen am Tag der Tour, die Stornierung ist kostenlos.",
      fr: "Aucun acompte. Vous payez le jour de l’excursion, et l’annulation est gratuite.",
      be: "Без перадаплаты. Вы плаціце ў дзень экскурсіі, адмена бясплатная.",
      uk: "Без передоплати. Ви платите в день екскурсії, скасування безкоштовне.",
      ru: "Без предоплаты. Вы платите в день экскурсии, отмена бесплатная.",
    },
  },
];

export const cruiseGuarantee: { title: Text; points: Text[] } = {
  title: {
    en: "Back-to-ship guarantee",
    de: "Garantie: zurück aufs Schiff",
    fr: "Garantie de retour au navire",
    be: "Гарантыя вяртання на лайнер",
    uk: "Гарантія повернення на лайнер",
    ru: "Гарантия возвращения на лайнер",
  },
  points: [
    {
      en: "When booking, send us your ship's name, the time you go ashore and the all-aboard time.",
      de: "Senden Sie uns bei der Buchung den Namen Ihres Schiffs, die Zeit des Landgangs und die All-aboard-Zeit.",
      fr: "Lors de la réservation, envoyez-nous le nom de votre navire, l’heure de descente à terre et l’heure de retour à bord.",
      be: "Пры браніраванні паведаміце назву судна, час выхаду на бераг і час all aboard.",
      uk: "Під час бронювання повідомте назву судна, час виходу на берег і час all aboard.",
      ru: "При бронировании сообщите название судна, время выхода на берег и время all aboard.",
    },
    {
      en: "We bring you back to Funchal port at least 60 minutes before all aboard.",
      de: "Wir bringen Sie mindestens 60 Minuten vor der All-aboard-Zeit zum Hafen von Funchal zurück.",
      fr: "Nous vous ramenons au port de Funchal au moins 60 minutes avant l’heure de retour à bord.",
      be: "Мы вяртаем вас у порт Фуншала не пазней чым за 60 хвілін да all aboard.",
      uk: "Ми повертаємо вас у порт Фуншала не пізніше ніж за 60 хвилин до all aboard.",
      ru: "Мы возвращаем вас в порт Фуншала не позже чем за 60 минут до all aboard.",
    },
    {
      en: "During the day we watch traffic and the weather and shorten the route if needed — the ship comes first.",
      de: "Tagsüber behalten wir Verkehr und Wetter im Blick und kürzen die Route bei Bedarf — das Schiff hat Vorrang.",
      fr: "Pendant la journée, nous surveillons la circulation et la météo et raccourcissons l’itinéraire si nécessaire — le navire passe avant tout.",
      be: "На працягу дня сочым за коркамі і надвор'ем і пры неабходнасці скарачаем маршрут — лайнер важнейшы.",
      uk: "Протягом дня стежимо за заторами й погодою і за потреби скорочуємо маршрут — лайнер важливіший.",
      ru: "В течение дня следим за пробками и погодой и при необходимости сокращаем маршрут — лайнер важнее.",
    },
  ],
};

export const faqTitle: Text = {
  en: "Frequently asked questions",
  de: "Häufige Fragen",
  fr: "Questions fréquentes",
  be: "Частыя пытанні",
  uk: "Часті запитання",
  ru: "Частые вопросы",
};

export const faqItems: Array<{ q: Text; a: Text }> = [
  {
    q: {
      en: "How much does a tour cost?",
      de: "Was kostet eine Tour?",
      fr: "Combien coûte une excursion ?",
      be: "Колькі каштуе экскурсія?",
      uk: "Скільки коштує екскурсія?",
      ru: "Сколько стоит экскурсия?",
    },
    a: {
      en: "€30 per hour per car for up to 4 guests: 5 hours — €150, 8 hours — €240. Entrance tickets, tastings, museums and meals are paid separately.",
      de: "30 € pro Stunde und Auto für bis zu 4 Gäste: 5 Stunden — 150 €, 8 Stunden — 240 €. Eintritte, Verkostungen, Museen und Mahlzeiten werden separat bezahlt.",
      fr: "30 € de l’heure par voiture jusqu’à 4 personnes : 5 heures — 150 €, 8 heures — 240 €. Entrées, dégustations, musées et repas sont à régler à part.",
      be: "30 € у гадзіну за машыну да 4 чалавек: 5 гадзін — 150 €, 8 гадзін — 240 €. Уваходныя квіткі, дэгустацыі, музеі і харчаванне аплачваюцца асобна.",
      uk: "30 € на годину за авто до 4 осіб: 5 годин — 150 €, 8 годин — 240 €. Вхідні квитки, дегустації, музеї та харчування оплачуються окремо.",
      ru: "30 € в час за машину до 4 человек: 5 часов — 150 €, 8 часов — 240 €. Входные билеты, дегустации, музеи и питание оплачиваются отдельно.",
    },
  },
  {
    q: {
      en: "What is included?",
      de: "Was ist inklusive?",
      fr: "Qu’est-ce qui est inclus ?",
      be: "Што ўваходзіць у кошт?",
      uk: "Що входить у вартість?",
      ru: "Что входит в стоимость?",
    },
    a: {
      en: "The car, Pavel as your driver and guide, fuel and insurance.",
      de: "Das Auto, Pavel als Fahrer und Guide, Kraftstoff und Versicherung.",
      fr: "La voiture, Pavel comme chauffeur et guide, le carburant et l’assurance.",
      be: "Аўтамабіль, Павел як вадзіцель і гід, паліва і страхоўка.",
      uk: "Автомобіль, Павло як водій і гід, пальне та страхування.",
      ru: "Автомобиль, Павел как водитель и гид, топливо и страховка.",
    },
  },
  {
    q: {
      en: "Do I need to pay in advance?",
      de: "Muss ich im Voraus bezahlen?",
      fr: "Faut-il payer à l’avance ?",
      be: "Ці трэба перадаплата?",
      uk: "Чи потрібна передоплата?",
      ru: "Нужна ли предоплата?",
    },
    a: {
      en: "No. You pay on the day of the tour, and you can cancel free of charge.",
      de: "Nein. Sie bezahlen am Tag der Tour und können kostenlos stornieren.",
      fr: "Non. Vous payez le jour de l’excursion et pouvez annuler gratuitement.",
      be: "Не. Аплата ў дзень экскурсіі, адмяніць можна бясплатна.",
      uk: "Ні. Оплата в день екскурсії, скасувати можна безкоштовно.",
      ru: "Нет. Оплата в день экскурсии, отменить можно бесплатно.",
    },
  },
  {
    q: {
      en: "Where do you pick us up?",
      de: "Wo holen Sie uns ab?",
      fr: "Où venez-vous nous chercher ?",
      be: "Адкуль вы нас забіраеце?",
      uk: "Звідки ви нас забираєте?",
      ru: "Откуда вы нас забираете?",
    },
    a: {
      en: "From your hotel or apartment anywhere on Madeira. Cruise guests are met at Funchal port.",
      de: "An Ihrem Hotel oder Apartment überall auf Madeira. Kreuzfahrtgäste empfangen wir am Hafen von Funchal.",
      fr: "À votre hôtel ou appartement, partout à Madère. Les croisiéristes sont accueillis au port de Funchal.",
      be: "Ад вашага гатэля або апартаментаў у любым месцы Мадэйры. Круізных гасцей сустракаем у порце Фуншала.",
      uk: "Від вашого готелю чи апартаментів у будь-якій точці Мадейри. Круїзних гостей зустрічаємо в порту Фуншала.",
      ru: "От вашего отеля или апартаментов в любой точке Мадейры. Круизных гостей встречаем в порту Фуншала.",
    },
  },
  {
    q: {
      en: "What if the weather is bad?",
      de: "Was ist bei schlechtem Wetter?",
      fr: "Et s’il fait mauvais ?",
      be: "А калі дрэннае надвор'е?",
      uk: "А якщо погана погода?",
      ru: "А если плохая погода?",
    },
    a: {
      en: "Weather in the mountains and on the coast often differs. Pavel suggests a route where it is clear or proposes another day.",
      de: "Das Wetter in den Bergen und an der Küste unterscheidet sich oft. Pavel schlägt eine Route dorthin vor, wo es klar ist, oder einen anderen Tag.",
      fr: "La météo en montagne et sur la côte est souvent différente. Pavel propose un itinéraire là où il fait beau, ou un autre jour.",
      be: "Надвор'е ў гарах і на ўзбярэжжы часта розніцца. Павел прапануе маршрут туды, дзе ясна, або іншы дзень.",
      uk: "Погода в горах і на узбережжі часто різна. Павло запропонує маршрут туди, де ясно, або інший день.",
      ru: "Погода в горах и на побережье часто разная. Павел предложит маршрут туда, где ясно, или другой день.",
    },
  },
  {
    q: {
      en: "Can we come with children?",
      de: "Können wir mit Kindern kommen?",
      fr: "Peut-on venir avec des enfants ?",
      be: "Ці можна з дзецьмі?",
      uk: "Чи можна з дітьми?",
      ru: "Можно ли с детьми?",
    },
    a: {
      en: "Yes. A child seat is free — please include your child's age in the enquiry.",
      de: "Ja. Ein Kindersitz ist kostenlos — bitte geben Sie in der Anfrage das Alter Ihres Kindes an.",
      fr: "Oui. Le siège enfant est gratuit — indiquez l’âge de votre enfant dans la demande.",
      be: "Так. Дзіцячае крэсла бясплатна — пазначце ўзрост дзіцяці ў заяўцы.",
      uk: "Так. Дитяче крісло безкоштовно — вкажіть вік дитини в заявці.",
      ru: "Да. Детское кресло бесплатно — укажите возраст ребёнка в заявке.",
    },
  },
  {
    q: {
      en: "Do you offer airport transfers?",
      de: "Bieten Sie Flughafentransfers an?",
      fr: "Proposez-vous des transferts aéroport ?",
      be: "Ці ёсць трансфер з аэрапорта?",
      uk: "Чи є трансфер з аеропорту?",
      ru: "Есть ли трансфер из аэропорта?",
    },
    a: {
      en: "Yes, one way to or from Madeira airport, price per car regardless of the number of passengers: Santa Cruz, Caniçal and Machico — €15; Funchal — €30; Calheta, Ponta do Sol and the north of the island — €50. Send your flight details to book.",
      de: "Ja, einfache Fahrt zum oder vom Flughafen Madeira, Preis pro Auto unabhängig von der Zahl der Fahrgäste: Santa Cruz, Caniçal und Machico — 15 €; Funchal — 30 €; Calheta, Ponta do Sol und der Norden der Insel — 50 €. Senden Sie Ihre Flugdaten zur Buchung.",
      fr: "Oui, en aller simple vers ou depuis l’aéroport de Madère, prix par voiture quel que soit le nombre de passagers : Santa Cruz, Caniçal et Machico — 15 € ; Funchal — 30 € ; Calheta, Ponta do Sol et le nord de l’île — 50 €. Envoyez les détails de votre vol pour réserver.",
      be: "Так, у адзін бок у аэрапорт Мадэйры або з яго, кошт за машыну незалежна ад колькасці пасажыраў: Санта-Круш, Канісал і Машыку — 15 €; Фуншал — 30 €; Калета, Понта-ду-Сол і поўнач выспы — 50 €. Для браніравання напішыце дэталі рэйса.",
      uk: "Так, в один бік до аеропорту Мадейри або з нього, ціна за авто незалежно від кількості пасажирів: Санта-Круш, Канісал і Машику — 15 €; Фуншал — 30 €; Калета, Понта-ду-Сол і північ острова — 50 €. Для бронювання напишіть деталі рейсу.",
      ru: "Да, в одну сторону в аэропорт Мадейры или из него, цена за машину независимо от числа пассажиров: Санта-Круш, Канисал и Машику — 15 €; Фуншал — 30 €; Калета, Понта-ду-Сол и север острова — 50 €. Для бронирования напишите детали рейса.",
    },
  },
  {
    q: {
      en: "Which languages does Pavel speak?",
      de: "Welche Sprachen spricht Pavel? Gibt es die Tour auf Deutsch?",
      fr: "Quelles langues Pavel parle-t-il ?",
      be: "На якіх мовах размаўляе Павел?",
      uk: "Якими мовами говорить Павло?",
      ru: "На каких языках говорит Павел?",
    },
    a: {
      en: "Russian, Belarusian, English, French and Portuguese. He also understands Ukrainian.",
      de: "Englisch, Französisch, Portugiesisch, Russisch und Belarussisch; er versteht auch Ukrainisch. Deutsch spricht Pavel nicht — deutschsprachige Gäste begleitet er auf Englisch.",
      fr: "L’anglais, le portugais, le russe, le biélorusse et le français. Il comprend aussi l’ukrainien. L’excursion se déroule en anglais.",
      be: "Па-руску, па-беларуску, па-англійску, па-французску і па-партугальску. Разумее ўкраінскую.",
      uk: "Російською, білоруською, англійською, французькою та португальською. Розуміє українську.",
      ru: "По-русски, по-белорусски, по-английски, по-французски и по-португальски. Понимает украинский.",
    },
  },
];

export function faqJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q[lang],
      acceptedAnswer: { "@type": "Answer", text: item.a[lang] },
    })),
  };
}

/** Shown next to request buttons; keep in line with the thanks page. */
export const replyPromise: Text = {
  en: "Pavel usually replies within an hour.",
  de: "Pavel antwortet meist innerhalb einer Stunde.",
  fr: "Pavel répond généralement dans l’heure.",
  be: "Павел звычайна адказвае на працягу гадзіны.",
  uk: "Павло зазвичай відповідає протягом години.",
  ru: "Павел обычно отвечает в течение часа.",
};

export const priceIncludes: {
  title: Text;
  includedTitle: Text;
  excludedTitle: Text;
  included: Text[];
  excluded: Text[];
} = {
  title: {
    en: "What the price includes",
    de: "Was im Preis enthalten ist",
    fr: "Ce que comprend le prix",
    be: "Што ўваходзіць у кошт",
    uk: "Що входить у вартість",
    ru: "Что входит в стоимость",
  },
  includedTitle: {
    en: "Included",
    de: "Inklusive",
    fr: "Inclus",
    be: "Уваходзіць",
    uk: "Входить",
    ru: "Входит",
  },
  excludedTitle: {
    en: "Paid separately",
    de: "Separat zu zahlen",
    fr: "À régler à part",
    be: "Аплачваецца асобна",
    uk: "Оплачується окремо",
    ru: "Оплачивается отдельно",
  },
  included: [
    {
      en: "Car for up to 4 guests, with Pavel as driver and guide",
      de: "Auto für bis zu 4 Gäste, mit Pavel als Fahrer und Guide",
      fr: "Voiture jusqu’à 4 personnes, avec Pavel comme chauffeur et guide",
      be: "Машына да 4 чалавек, Павел — кіроўца і гід",
      uk: "Авто до 4 осіб, Павло — водій і гід",
      ru: "Машина до 4 человек, Павел — водитель и гид",
    },
    {
      en: "Fuel and insurance",
      de: "Kraftstoff und Versicherung",
      fr: "Carburant et assurance",
      be: "Паліва і страхоўка",
      uk: "Пальне та страховка",
      ru: "Топливо и страховка",
    },
    {
      en: "Pick-up from your hotel anywhere on Madeira and drop-off back",
      de: "Abholung am Hotel überall auf Madeira und Rückfahrt",
      fr: "Prise en charge à votre hôtel partout à Madère et retour",
      be: "Забіраем ад гатэля ў любым месцы Мадэйры і прывозім назад",
      uk: "Забираємо від готелю будь-де на Мадейрі й привозимо назад",
      ru: "Забираем от отеля в любой точке Мадейры и привозим обратно",
    },
    {
      en: "Bottled water in the car",
      de: "Wasserflaschen im Auto",
      fr: "Bouteilles d’eau dans la voiture",
      be: "Вада ў машыне",
      uk: "Вода в машині",
      ru: "Вода в машине",
    },
    {
      en: "Child seat, free of charge",
      de: "Kindersitz, kostenlos",
      fr: "Siège enfant, gratuit",
      be: "Дзіцячае крэсла — бясплатна",
      uk: "Дитяче крісло — безкоштовно",
      ru: "Детское кресло — бесплатно",
    },
  ],
  excluded: [
    {
      en: "Entrance tickets, museums and trail fees",
      de: "Eintritte, Museen und Weggebühren",
      fr: "Entrées, musées et droits d’accès aux sentiers",
      be: "Уваходныя білеты, музеі і зборы на сцежках",
      uk: "Вхідні квитки, музеї та збори на стежках",
      ru: "Входные билеты, музеи и сборы на тропах",
    },
    {
      en: "Tastings",
      de: "Verkostungen",
      fr: "Dégustations",
      be: "Дэгустацыі",
      uk: "Дегустації",
      ru: "Дегустации",
    },
    {
      en: "Lunch and drinks",
      de: "Mittagessen und Getränke",
      fr: "Déjeuner et boissons",
      be: "Абед і напоі",
      uk: "Обід і напої",
      ru: "Обед и напитки",
    },
  ],
};

/** Pavel's car, confirmed by Pavel on 30 Nov 2026: new blue VW T-Cross, free child seat, free water. */
export const carBlock: { title: Text; lead: Text; points: Text[] } = {
  title: {
    en: "Your car for the day",
    de: "Ihr Auto für den Tag",
    fr: "Votre voiture pour la journée",
    be: "Ваша машына на дзень",
    uk: "Ваше авто на день",
    ru: "Ваша машина на день",
  },
  lead: {
    en: "A new Volkswagen T-Cross: a compact crossover that handles Madeira’s steep, narrow mountain roads comfortably.",
    de: "Ein neuer Volkswagen T-Cross: ein kompakter Crossover, der Madeiras steile, schmale Bergstraßen bequem meistert.",
    fr: "Un Volkswagen T-Cross neuf : un crossover compact qui se joue confortablement des routes de montagne raides et étroites de Madère.",
    be: "Новы Volkswagen T-Cross — кампактны кросовер, на якім зручна ехаць па стромкіх і вузкіх горных дарогах Мадэйры.",
    uk: "Новий Volkswagen T-Cross — компактний кросовер, у якому комфортно на крутих і вузьких гірських дорогах Мадейри.",
    ru: "Новый Volkswagen T-Cross — компактный кроссовер, в котором удобно на крутых и узких горных дорогах Мадейры.",
  },
  points: [
    {
      en: "Up to 4 guests, private: no other tourists in the car",
      de: "Bis zu 4 Gäste, privat: keine anderen Touristen im Auto",
      fr: "Jusqu’à 4 personnes, en privé : aucun autre touriste dans la voiture",
      be: "Да 4 гасцей і толькі вашая кампанія ў машыне",
      uk: "До 4 гостей, лише ваша компанія в машині",
      ru: "До 4 гостей, в машине только ваша компания",
    },
    {
      en: "Child seat free of charge — tell Pavel the child’s age",
      de: "Kindersitz kostenlos — nennen Sie Pavel das Alter des Kindes",
      fr: "Siège enfant gratuit — indiquez à Pavel l’âge de l’enfant",
      be: "Дзіцячае крэсла бясплатна — скажыце Паўлу ўзрост дзіцяці",
      uk: "Дитяче крісло безкоштовно — повідомте Павлу вік дитини",
      ru: "Детское кресло бесплатно — сообщите Павлу возраст ребёнка",
    },
    {
      en: "Free bottled water on board",
      de: "Kostenloses Wasser an Bord",
      fr: "Eau offerte à bord",
      be: "Бясплатная вада ў машыне",
      uk: "Безкоштовна вода в машині",
      ru: "Бесплатная вода в машине",
    },
    {
      en: "Pick-up at your hotel, drop-off back after the tour",
      de: "Abholung am Hotel, Rückfahrt nach der Tour",
      fr: "Prise en charge à l’hôtel, retour après l’excursion",
      be: "Забіраем ад гатэля і прывозім назад пасля экскурсіі",
      uk: "Забираємо від готелю й привозимо назад після екскурсії",
      ru: "Забираем от отеля и привозим обратно после экскурсии",
    },
  ],
};

/** Porto Santo day trip (confirmed 12 Dec 2026): meet at Funchal port, Pavel's car goes on the ferry. */
export const islandMeetStep: { title: Text; body: Text } = {
  title: {
    en: "Meet at Funchal port",
    de: "Treffpunkt am Hafen von Funchal",
    fr: "Rendez-vous au port de Funchal",
    be: "Сустрэча ў порце Фуншала",
    uk: "Зустріч у порту Фуншала",
    ru: "Встреча в порту Фуншала",
  },
  body: {
    en: "We meet at Funchal port by 7:00, an hour before the ferry; in Funchal Pavel can also pick you up from your hotel. Pavel takes his car across on the ferry.",
    de: "Wir treffen uns bis 7:00 Uhr am Hafen von Funchal, eine Stunde vor der Fähre; in Funchal holt Pavel Sie auch am Hotel ab. Sein Auto nimmt Pavel auf der Fähre mit.",
    fr: "Rendez-vous au port de Funchal avant 7 h, une heure avant le ferry ; à Funchal, Pavel peut aussi venir vous chercher à l’hôtel. Pavel embarque sa voiture sur le ferry.",
    be: "Сустракаемся ў порце Фуншала да 7:00, за гадзіну да парома; у Фуншале Павел можа забраць вас ад гатэля. Сваю машыну Павел вязе на пароме.",
    uk: "Зустрічаємося в порту Фуншала до 7:00, за годину до порому; у Фуншалі Павло може забрати вас від готелю. Свою машину Павло везе на поромі.",
    ru: "Встречаемся в порту Фуншала к 7:00, за час до парома; в Фуншале Павел может забрать вас из отеля. Свою машину Павел везёт на пароме.",
  },
};

export const islandPriceIncluded: Text[] = [
  {
    en: "Car for up to 4 guests for the whole day, with Pavel as driver and guide",
    de: "Auto für bis zu 4 Gäste für den ganzen Tag, mit Pavel als Fahrer und Guide",
    fr: "Voiture jusqu’à 4 personnes pour toute la journée, avec Pavel comme chauffeur et guide",
    be: "Машына да 4 чалавек на ўвесь дзень, Павел — кіроўца і гід",
    uk: "Авто до 4 осіб на весь день, Павло — водій і гід",
    ru: "Машина до 4 человек на весь день, Павел — водитель и гид",
  },
  {
    en: "Pavel’s car on the ferry and his own ticket, both ways",
    de: "Pavels Auto auf der Fähre und sein eigenes Ticket, hin und zurück",
    fr: "La voiture de Pavel sur le ferry et son propre billet, aller-retour",
    be: "Перавоз машыны Паўла на пароме і яго білет туды і назад",
    uk: "Перевезення машини Павла на поромі та його квиток туди й назад",
    ru: "Провоз машины Павла на пароме и его билет туда и обратно",
  },
  {
    en: "Fuel and insurance",
    de: "Kraftstoff und Versicherung",
    fr: "Carburant et assurance",
    be: "Паліва і страхоўка",
    uk: "Пальне та страховка",
    ru: "Топливо и страховка",
  },
  {
    en: "Bottled water in the car",
    de: "Wasserflaschen im Auto",
    fr: "Bouteilles d’eau dans la voiture",
    be: "Вада ў машыне",
    uk: "Вода в машині",
    ru: "Вода в машине",
  },
  {
    en: "Child seat, free of charge",
    de: "Kindersitz, kostenlos",
    fr: "Siège enfant, gratuit",
    be: "Дзіцячае крэсла — бясплатна",
    uk: "Дитяче крісло — безкоштовно",
    ru: "Детское кресло — бесплатно",
  },
];

export const islandPriceExcluded: Text[] = [
  {
    en: "Guests’ ferry tickets — bought on the Porto Santo Line website; Pavel will tell you which sailing",
    de: "Fährtickets der Gäste — auf der Website von Porto Santo Line; Pavel sagt Ihnen, welche Abfahrt",
    fr: "Billets de ferry des voyageurs — sur le site de Porto Santo Line ; Pavel vous indique la traversée",
    be: "Білеты на паром для гасцей — на сайце Porto Santo Line; Павел падкажа рэйс",
    uk: "Квитки на пором для гостей — на сайті Porto Santo Line; Павло підкаже рейс",
    ru: "Билеты на паром для гостей — на сайте Porto Santo Line; Павел подскажет рейс",
  },
  {
    en: "Entrance tickets and museums",
    de: "Eintritte und Museen",
    fr: "Entrées et musées",
    be: "Уваходныя білеты і музеі",
    uk: "Вхідні квитки та музеї",
    ru: "Входные билеты и музеи",
  },
  {
    en: "Lunch and drinks",
    de: "Mittagessen und Getränke",
    fr: "Déjeuner et boissons",
    be: "Абед і напоі",
    uk: "Обід і напої",
    ru: "Обед и напитки",
  },
];
