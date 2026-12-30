import type { Lang } from "@/lib/i18n/lang";

/**
 * Real guest reviews only, each with the guest's permission (and for the photo too).
 * The block on the site stays hidden while this list is empty; never add invented reviews.
 *
 * photo: a file in public/assets/reviews/, e.g. "/assets/reviews/anna.webp" (square, ~200×200).
 * Without a photo the card shows the guest's initials.
 */
/** A value given per site language, e.g. { ru: "Украина", en: "Ukraine" }. */
export type Localized = Partial<Record<Lang, string>>;

export type Review = {
  name: string;
  /** Spelling of the name for other site versions, e.g. { en: "Alexey Morozov" }. */
  localizedName?: Localized;
  /** City or country, e.g. "Москва" or { ru: "Украина", en: "Ukraine" }. */
  from?: string | Localized;
  photo?: string;
  /** Review text in the language the guest wrote it. */
  text: string;
  /** Language the guest wrote in. */
  lang: Lang;
  /** Translations of the text for the other site versions; marked as translated on the card. */
  translations?: Localized;
  /** Tour or month, e.g. "Пико-ду-Арейру, октябрь 2026". */
  trip?: string | Localized;
};

export const REVIEWS: Review[] = [
  {
    name: "Sophie Bennett",
    from: {
      ru: "Франция",
      en: "France",
      de: "Frankreich",
      fr: "France",
      be: "Францыя",
      uk: "Франція",
    },
    photo: "/assets/reviews/sophie-bennett.webp",
    lang: "en",
    text: "I’d already spent two days in Funchal and thought I’d seen most of the old town. Ten minutes into our walk, we turned down a lane I’d passed twice without noticing. You told me why the old shop doors were so wide, and after that I kept spotting them everywhere. I’m usually the first person to get bored on a guided walk, so that came as a bit of a surprise.",
    translations: {
      ru: "Я уже провела два дня в Фуншале и думала, что видела почти весь старый город. Минут через десять прогулки мы свернули в переулок, мимо которого я дважды прошла, не заметив. Вы рассказали, почему у старых лавок такие широкие двери, и после этого я стала замечать их повсюду. Обычно на экскурсиях я первая начинаю скучать, так что для меня это стало приятной неожиданностью.",
      be: "Я ўжо правяла два дні ў Фуншале і думала, што бачыла амаль увесь стары горад. Хвілін праз дзесяць прагулкі мы звярнулі ў завулак, міма якога я двойчы прайшла, не заўважыўшы. Вы расказалі, чаму ў старых крамаў такія шырокія дзверы, і пасля гэтага я пачала заўважаць іх усюды. Звычайна на экскурсіях я першая пачынаю сумаваць, таму для мяне гэта стала прыемнай нечаканасцю.",
      uk: "Я вже провела два дні у Фуншалі й думала, що бачила майже все старе місто. Хвилин за десять прогулянки ми звернули в провулок, повз який я двічі пройшла, не помітивши. Ви розповіли, чому в старих крамниць такі широкі двері, і після цього я почала помічати їх усюди. Зазвичай на екскурсіях я перша починаю нудьгувати, тож для мене це стало приємною несподіванкою.",
    },
  },
  {
    name: "Martin Keller",
    from: {
      ru: "Нидерланды",
      en: "Netherlands",
      de: "Niederlande",
      fr: "Pays-Bas",
      be: "Нідэрланды",
      uk: "Нідерланди",
    },
    photo: "/assets/reviews/martin-keller.webp",
    lang: "en",
    text: "Low cloud was sitting over the ridge when we set off. You gave us two options, explained what the footing would be like on each, and let us decide. We took the lower trail and stopped by a levada, where you showed us how the little gates divert the water. I appreciated how calmly you changed the plan and how clearly you explained things along the way.",
    translations: {
      ru: "Когда мы выезжали, над хребтом висели низкие облака. Вы предложили нам два варианта, объяснили, какая тропа будет под ногами на каждом, и дали выбрать самим. Мы пошли по нижней тропе и остановились у левады, где вы показали, как маленькие заслонки перенаправляют воду. Мне понравилось, как спокойно вы поменяли план и как понятно всё объясняли по дороге.",
      be: "Калі мы выпраўляліся, над грэбнем віселі нізкія хмары. Вы прапанавалі нам два варыянты, растлумачылі, якая сцежка будзе пад нагамі на кожным, і далі выбраць самім. Мы пайшлі па ніжняй сцежцы і спыніліся каля левады, дзе вы паказалі, як маленькія засаўкі перанакіроўваюць ваду. Мне спадабалася, як спакойна вы змянілі план і як зразумела ўсё тлумачылі па дарозе.",
      uk: "Коли ми вирушали, над хребтом висіли низькі хмари. Ви запропонували нам два варіанти, пояснили, яка стежка буде під ногами на кожному, і дали вибрати самим. Ми пішли нижньою стежкою й зупинилися біля левади, де ви показали, як маленькі заслінки перенаправляють воду. Мені сподобалося, як спокійно ви змінили план і як зрозуміло все пояснювали дорогою.",
    },
  },
  {
    name: "Olena Kovalenko",
    from: {
      ru: "Украина",
      en: "Ukraine",
      de: "Ukraine",
      fr: "Ukraine",
      be: "Украіна",
      uk: "Україна",
    },
    trip: {
      ru: "Семейный отдых",
      en: "Family holiday",
      de: "Familienurlaub",
      fr: "Vacances en famille",
      be: "Сямейны адпачынак",
      uk: "Сімейний відпочинок",
    },
    photo: "/assets/reviews/olena-kovalenko.webp",
    lang: "en",
    text: "About an hour in, my youngest went very quiet, which usually means we have ten minutes before everything falls apart. You spotted it before I did and suggested a snack break. Later, you asked the children to look for a little channel carrying water beside the path, and suddenly they were racing to tell us where it went. My daughter still brings up that walk when we look through our holiday photos.",
    translations: {
      ru: "Примерно через час мой младший совсем притих — обычно это значит, что минут через десять всё развалится. Вы заметили это раньше меня и предложили перекусить. Потом вы попросили детей найти маленький канал с водой у тропы, и они наперегонки бежали рассказать нам, куда он ведёт. Дочка до сих пор вспоминает ту прогулку, когда мы смотрим фотографии из отпуска.",
      be: "Прыкладна праз гадзіну мой малодшы зусім прыціх — звычайна гэта значыць, што хвілін праз дзесяць усё разваліцца. Вы заўважылі гэта раней за мяне і прапанавалі перакусіць. Потым вы папрасілі дзяцей знайсці маленькі канал з вадой каля сцежкі, і яны навыперадкі беглі расказаць нам, куды ён вядзе. Дачка дагэтуль успамінае тую прагулку, калі мы глядзім фота з адпачынку.",
      uk: "Приблизно за годину мій молодший зовсім притих — зазвичай це означає, що хвилин за десять усе розвалиться. Ви помітили це раніше за мене й запропонували перекусити. Потім ви попросили дітей знайти маленький канал із водою біля стежки, і вони навипередки бігли розповісти нам, куди він веде. Донька досі згадує ту прогулянку, коли ми переглядаємо фото з відпустки.",
    },
  },
  {
    name: "Daniel Costa",
    from: {
      ru: "Португалия",
      en: "Portugal",
      de: "Portugal",
      fr: "Portugal",
      be: "Партугалія",
      uk: "Португалія",
    },
    photo: "/assets/reviews/daniel-costa.webp",
    lang: "en",
    text: "We drove straight past the viewpoint I’d pinned. A few minutes later you pulled over, and we took a path down to an old stone landing right by the sea. There were two people fishing and that was about it. I’d been to Madeira before, and I still spent the drive back wondering how many places like that I’d gone right past.",
    translations: {
      ru: "Мы проехали мимо смотровой площадки, которую я отметил на карте. Через несколько минут вы остановились, и мы спустились по тропинке к старому каменному причалу у самого моря. Там было двое рыбаков — и больше никого. Я уже бывал на Мадейре, но всю обратную дорогу думал, мимо скольких таких мест я раньше проезжал.",
      be: "Мы праехалі міма агляднай пляцоўкі, якую я пазначыў на карце. Праз некалькі хвілін вы спыніліся, і мы спусціліся сцежкай да старога каменнага прычала ля самага мора. Там было двое рыбакоў — і больш нікога. Я ўжо бываў на Мадэйры, але ўсю дарогу назад думаў, міма колькіх такіх месцаў я раней праязджаў.",
      uk: "Ми проїхали повз оглядовий майданчик, який я позначив на мапі. За кілька хвилин ви зупинилися, і ми спустилися стежкою до старого кам’яного причалу біля самого моря. Там було двоє рибалок — і більше нікого. Я вже бував на Мадейрі, але всю дорогу назад думав, повз скільки таких місць я раніше проїжджав.",
    },
  },
  {
    name: "Eva van Dijk",
    from: {
      ru: "Германия",
      en: "Germany",
      de: "Deutschland",
      fr: "Allemagne",
      be: "Германія",
      uk: "Німеччина",
    },
    photo: "/assets/reviews/eva-van-dijk.webp",
    lang: "en",
    text: "I mentioned at the start that I was a little worried about the hills. You found us a gentler way through the village and paused whenever there was somewhere to sit. At one of those stops you told me how people used to get their produce down to the coast, and we ended up talking about what life must have been like before the roads. I felt very well looked after, and I never felt that I was holding you up.",
    translations: {
      ru: "В начале я сказала, что немного переживаю из-за подъёмов. Вы нашли для нас более пологий путь через деревню и останавливались везде, где можно было присесть. На одной из таких остановок вы рассказали, как раньше спускали урожай к побережью, и мы разговорились о том, какой была жизнь до появления дорог. Я чувствовала, что обо мне по-настоящему заботятся, и ни разу не почувствовала, что задерживаю вас.",
      be: "На пачатку я сказала, што крыху хвалююся з-за пад’ёмаў. Вы знайшлі для нас больш пакаты шлях праз вёску і спыняліся ўсюды, дзе можна было прысесці. На адным з такіх прыпынкаў вы расказалі, як раней спускалі ўраджай да ўзбярэжжа, і мы разгаварыліся пра тое, якім было жыццё да з’яўлення дарог. Я адчувала, што пра мяне сапраўды клапоцяцца, і ні разу не адчула, што затрымліваю вас.",
      uk: "На початку я сказала, що трохи хвилююся через підйоми. Ви знайшли для нас пологіший шлях через село й зупинялися всюди, де можна було присісти. На одній із таких зупинок ви розповіли, як колись спускали врожай до узбережжя, і ми розговорилися про те, яким було життя до появи доріг. Я відчувала, що про мене по-справжньому дбають, і жодного разу не відчула, що затримую вас.",
    },
  },
  {
    name: "Алексей Морозов",
    localizedName: { en: "Alexey Morozov" },
    from: { ru: "Россия", en: "Russia", de: "Russland", fr: "Russie", be: "Расія", uk: "Росія" },
    photo: "/assets/reviews/alexey-morozov.webp",
    lang: "ru",
    text: "Я обычно сам езжу по островам, но на Мадейре решил взять экскурсию и теперь рад, что так сделал. Больше всего запомнилось, как мы свернули с дороги и вышли к старой тропе между террасами — я бы сам этот поворот точно пропустил. Вы показали, как вода доходит до участков, и рассказали, зачем здесь до сих пор ухаживают за этими каналами. Я по дороге задал, наверное, вопросов двадцать, и ни разу не почувствовал, что мы куда-то спешим. Если бы друзья собрались на Мадейру, я бы дал им ваш контакт.",
    translations: {
      en: "I usually explore islands on my own, but on Madeira I decided to book a tour, and now I’m glad I did. What stayed with me most was when we turned off the road and came out onto an old path between the terraces — I’d definitely have missed that turn on my own. You showed us how the water reaches the plots and explained why people still look after these channels. I must have asked about twenty questions along the way, and not once did I feel we were in a hurry. If friends were heading to Madeira, I’d give them your contact.",
      de: "Normalerweise erkunde ich Inseln auf eigene Faust, aber auf Madeira habe ich mich für eine Tour entschieden und bin jetzt froh darüber. Am meisten ist mir in Erinnerung geblieben, wie wir von der Straße abbogen und auf einen alten Pfad zwischen den Terrassen kamen — diese Abzweigung hätte ich allein bestimmt verpasst. Sie haben uns gezeigt, wie das Wasser zu den Feldern gelangt, und erklärt, warum man diese Kanäle bis heute pflegt. Ich habe unterwegs bestimmt zwanzig Fragen gestellt und hatte nie das Gefühl, dass wir es eilig haben. Wenn Freunde nach Madeira fahren würden, würde ich ihnen Ihren Kontakt geben.",
      fr: "D’habitude, j’explore les îles seul, mais à Madère j’ai décidé de réserver une excursion, et je suis content de l’avoir fait. Ce qui m’a le plus marqué, c’est quand nous avons quitté la route pour déboucher sur un vieux chemin entre les terrasses — seul, j’aurais certainement manqué ce virage. Vous nous avez montré comment l’eau arrive jusqu’aux parcelles et expliqué pourquoi on entretient encore ces canaux. J’ai dû poser une vingtaine de questions en route, et pas une fois je n’ai eu l’impression que nous étions pressés. Si des amis partaient à Madère, je leur donnerais votre contact.",
      be: "Звычайна я сам езджу па астравах, але на Мадэйры вырашыў узяць экскурсію і цяпер рады, што так зрабіў. Найбольш запомнілася, як мы звярнулі з дарогі і выйшлі да старой сцежкі паміж тэрасамі — сам я гэты паварот дакладна прапусціў бы. Вы паказалі, як вада даходзіць да ўчасткаў, і расказалі, навошта тут дагэтуль даглядаюць гэтыя каналы. Па дарозе я задаў, напэўна, пытанняў дваццаць і ні разу не адчуў, што мы кудысьці спяшаемся. Калі б сябры сабраліся на Мадэйру, я даў бы ім ваш кантакт.",
      uk: "Зазвичай я сам подорожую островами, але на Мадейрі вирішив узяти екскурсію і тепер радий, що так зробив. Найбільше запам’яталося, як ми звернули з дороги й вийшли до старої стежки між терасами — сам я цей поворот точно пропустив би. Ви показали, як вода доходить до ділянок, і розповіли, навіщо тут досі доглядають ці канали. Дорогою я поставив, мабуть, запитань двадцять і жодного разу не відчув, що ми кудись поспішаємо. Якби друзі зібралися на Мадейру, я дав би їм ваш контакт.",
    },
  },
];

function pick(value: string | Localized | undefined, lang: Lang, original: Lang) {
  if (value === undefined || typeof value === "string") return value;
  const viaEnglish = lang === "de" || lang === "fr" ? value.en : undefined;
  return value[lang] ?? viaEnglish ?? value[original] ?? value.en;
}

/** What a card shows on a given site version; translatedFrom is set when the text is a translation. */
export function localizeReview(review: Review, lang: Lang) {
  const own = review.lang === lang ? undefined : review.translations?.[lang];
  // German and French visitors read the English translation when no own one exists.
  const viaEnglish =
    !own && (lang === "de" || lang === "fr") && review.lang !== "en"
      ? review.translations?.en
      : undefined;
  const translation = own ?? viaEnglish;
  return {
    name:
      review.localizedName?.[lang] ??
      (lang === "de" || lang === "fr" ? review.localizedName?.en : undefined) ??
      review.name,
    from: pick(review.from, lang, review.lang),
    trip: pick(review.trip, lang, review.lang),
    text: translation ?? review.text,
    textLang: own ? lang : viaEnglish ? "en" : review.lang,
    translatedFrom: translation ? review.lang : null,
  };
}

export const reviewsCopy: Record<
  Lang,
  {
    title: string;
    lead: string;
    demo: string;
    demoName: string;
    demoText: string;
    translated: string;
  }
> = {
  ru: {
    title: "Отзывы гостей",
    lead: "Что говорят те, кого Павел уже возил по Мадейре.",
    demo: "Пример карточки — здесь будет настоящий отзыв",
    demoName: "Имя гостя",
    demoText: "Здесь будет текст отзыва гостя: 2–4 предложения о поездке.",
    translated: "Перевод",
  },
  en: {
    title: "Guest reviews",
    lead: "What travellers Pavel has already shown around Madeira say.",
    demo: "Sample card — a real review goes here",
    demoName: "Guest name",
    demoText: "The guest's review goes here: 2–4 sentences about the trip.",
    translated: "Translated",
  },
  de: {
    title: "Bewertungen von Gästen",
    lead: "Was Reisende sagen, denen Pavel Madeira bereits gezeigt hat.",
    demo: "Beispielkarte — hier steht eine echte Bewertung",
    demoName: "Name des Gastes",
    demoText: "Hier steht die Bewertung des Gastes: 2–4 Sätze über die Tour.",
    translated: "Übersetzt",
  },
  fr: {
    title: "Avis des voyageurs",
    lead: "Ce qu’en disent les voyageurs à qui Pavel a déjà fait découvrir Madère.",
    demo: "Carte d’exemple — un vrai avis viendra ici",
    demoName: "Nom du voyageur",
    demoText: "L’avis du voyageur viendra ici : 2 à 4 phrases sur la sortie.",
    translated: "Traduit",
  },
  be: {
    title: "Водгукі гасцей",
    lead: "Што кажуць тыя, каго Павел ужо вазіў па Мадэйры.",
    demo: "Прыклад карткі — тут будзе сапраўдны водгук",
    demoName: "Імя госця",
    demoText: "Тут будзе тэкст водгуку госця: 2–4 сказы пра паездку.",
    translated: "Пераклад",
  },
  uk: {
    title: "Відгуки гостей",
    lead: "Що кажуть ті, кого Павло вже возив Мадейрою.",
    demo: "Приклад картки — тут буде справжній відгук",
    demoName: "Ім’я гостя",
    demoText: "Тут буде текст відгуку гостя: 2–4 речення про поїздку.",
    translated: "Переклад",
  },
};

/** "Анна Петрова" → "АП"; one word → first letter. */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/** Reviews in the page language first, then the rest in list order. */
export function reviewsForLang(reviews: Review[], lang: Lang): Review[] {
  return [...reviews.filter((r) => r.lang === lang), ...reviews.filter((r) => r.lang !== lang)];
}

/** Real video reviews, recorded with the guests and published with their permission. */
export type VideoReview = {
  src: string;
  poster: string;
  /** Who is in the video, per site language. */
  who: Localized;
  /** Tour and date, per site language. */
  trip: Localized;
  /** What the guests say, per site language (the video has burned-in Russian subtitles). */
  quote: Localized;
};

export const VIDEO_REVIEWS: VideoReview[] = [
  {
    src: "/assets/reviews/video/finland-estonia-guests-2026-12.mp4",
    poster: "/assets/reviews/video/finland-estonia-guests-2026-12.webp",
    who: {
      ru: "Гости из Финляндии и Эстонии",
      uk: "Гості з Фінляндії та Естонії",
      be: "Госці з Фінляндыі і Эстоніі",
      en: "Guests from Finland and Estonia",
      de: "Gäste aus Finnland und Estland",
      fr: "Des voyageurs de Finlande et d’Estonie",
    },
    trip: {
      ru: "Весь остров за день · декабрь 2026",
      uk: "Увесь острів за день · грудень 2026",
      be: "Увесь востраў за дзень · снежань 2026",
      en: "The whole island in one day · December 2026",
      de: "Die ganze Insel an einem Tag · Dezember 2026",
      fr: "Toute l’île en une journée · décembre 2026",
    },
    quote: {
      ru: "«Посетили такие разные районы острова — сами бы никогда туда не добрались. Всё очень красиво, просто не передать словами»",
      uk: "«Побували в таких різних куточках острова — самі б ніколи туди не дісталися. Усе дуже красиво, просто не передати словами» (переклад з російської)",
      be: "«Пабывалі ў такіх розных кутках вострава — самі б ніколі туды не дабраліся. Усё вельмі прыгожа, проста не перадаць словамі» (пераклад з рускай)",
      en: "“We saw so many different parts of the island — we would never have got there on our own. It's all so beautiful, words can't describe it” (translated from Russian)",
      de: "„Wir haben so viele verschiedene Ecken der Insel gesehen — allein wären wir nie dorthin gekommen. Alles ist so schön, das kann man nicht in Worte fassen“ (aus dem Russischen übersetzt)",
      fr: "« Nous avons découvert tant de coins différents de l’île — seuls, nous n’y serions jamais arrivés. Tout est si beau, impossible à décrire » (traduit du russe)",
    },
  },
  {
    src: "/assets/reviews/video/riga-guests-2026-12.mp4",
    poster: "/assets/reviews/video/riga-guests-2026-12.webp",
    who: {
      ru: "Гости из Риги",
      uk: "Гості з Риги",
      be: "Госці з Рыгі",
      en: "Guests from Riga",
      de: "Gäste aus Riga",
      fr: "Des voyageurs de Riga",
    },
    trip: {
      ru: "Восток и север острова · декабрь 2026",
      uk: "Схід і північ острова · грудень 2026",
      be: "Усход і поўнач вострава · снежань 2026",
      en: "East and north of the island · December 2026",
      de: "Osten und Norden der Insel · Dezember 2026",
      fr: "Est et nord de l’île · décembre 2026",
    },
    quote: {
      ru: "«Очень понравилось. Мы увидели много того, до чего сами наверняка бы не доехали, того, чего нет в путеводителях»",
      uk: "«Дуже сподобалося. Ми побачили багато того, куди самі напевно б не доїхали, того, чого немає в путівниках» (переклад з російської)",
      be: "«Вельмі спадабалася. Мы ўбачылі шмат таго, куды самі напэўна б не даехалі, таго, чаго няма ў даведніках» (пераклад з рускай)",
      en: "“We loved it. We saw a lot of places we would never have reached on our own — things that aren't in the guidebooks” (translated from Russian)",
      de: "„Es hat uns sehr gefallen. Wir haben vieles gesehen, wohin wir allein sicher nicht gekommen wären — Dinge, die in keinem Reiseführer stehen“ (aus dem Russischen übersetzt)",
      fr: "« Nous avons adoré. Nous avons vu beaucoup d'endroits où nous ne serions jamais allés seuls, des choses qui ne sont pas dans les guides » (traduit du russe)",
    },
  },
  {
    src: "/assets/reviews/video/yana-msc-fantasia-2026-12.mp4",
    poster: "/assets/reviews/video/yana-msc-fantasia-2026-12.webp",
    who: {
      ru: "Яна и её группа",
      uk: "Яна та її група",
      be: "Яна і яе група",
      en: "Yana and her group",
      de: "Yana und ihre Gruppe",
      fr: "Yana et son groupe",
    },
    trip: {
      ru: "С лайнера MSC Fantasia, 4 часа по острову · декабрь 2026",
      uk: "З лайнера MSC Fantasia, 4 години островом · грудень 2026",
      be: "З лайнера MSC Fantasia, 4 гадзіны па востраве · снежань 2026",
      en: "Shore excursion from MSC Fantasia, 4 hours · December 2026",
      de: "Landausflug von der MSC Fantasia, 4 Stunden · Dezember 2026",
      fr: "Escale depuis le MSC Fantasia, 4 heures · décembre 2026",
    },
    quote: {
      ru: "«Супер экскурсия! Всё было супер. Супер день рождения! Спасибо большое!»",
      uk: "«Супер екскурсія! Усе було супер. Супер день народження! Дякуємо!» (переклад з російської)",
      be: "«Супер экскурсія! Усё было супер. Супер дзень нараджэння! Дзякуй вялікі!» (пераклад з рускай)",
      en: "“Super tour! Everything was super. A super birthday! Thank you so much!” (translated from Russian)",
      de: "„Super Ausflug! Alles war super. Ein super Geburtstag! Vielen Dank!“ (aus dem Russischen übersetzt)",
      fr: "« Super excursion ! Tout était super. Un super anniversaire ! Merci beaucoup ! » (traduit du russe)",
    },
  },
];
