import type { Lang } from "@/lib/i18n/lang";

export type PageSection = { title: string; body: string; items: string[] };

export type PageContent = {
  badge: string;
  title: string;
  intro: string;
  sections: PageSection[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  back: string;
  formQuestion: string;
  formOptions?: string[];
  formNote?: string;
};

type PageKey = "silence" | "remote" | "guide";

export const pageContent: Record<PageKey, Record<Lang, PageContent>> = {
  silence: {
    en: {
      badge: "Spiritual retreat",
      title: "Week of Silence",
      intro:
        "A spiritual retreat for adults in the silence and natural beauty of Madeira. It is separate from sightseeing and family programmes, with no esoteric or therapeutic promises.",
      sections: [
        {
          title: "Week of Silence · overview",
          body: "A seven-day adult retreat with quiet periods, one gentle walk a day and space for private reflection.",
          items: [
            "Dates and group size are confirmed individually",
            "No therapy, guaranteed outcomes or compulsory religious practice",
            "Daily rhythm is agreed before the week begins",
          ],
        },
        {
          title: "Your host: Pavel Sergeev",
          body: "Pavel coordinates the week and its unhurried rhythm. A personal conversation or prayer is available only if you want it.",
          items: [
            "Participation is voluntary",
            "Tell us about walking needs before agreeing a plan",
            "Accommodation and other partners are confirmed separately",
          ],
        },
        {
          title: "The seven-day outline",
          body: "This is a proposed sequence, not a fixed schedule. Exact walks and timing depend on weather, access and the group.",
          items: [
            "Day 1: arrival and agreeing on the rhythm; day 2: attention and a gentle walk",
            "Day 3: noticing; day 4: a quiet pause; day 5: what to let go of",
            "Day 6: what to carry home; day 7: closing and departure",
          ],
        },
        {
          title: "Accommodation and daily conditions",
          body: "No accommodation has been confirmed for this page. The address, room type, meals and accessibility are agreed before booking.",
          items: [
            "Flights and accommodation are arranged separately",
            "Morning and evening silence blocks; shared meals only if arranged",
            "You keep your phone and may skip any part of the programme",
          ],
        },
        {
          title: "What you take away",
          body: "Time for quiet, a simple daily question and a personal record of what matters to you; no promised transformation.",
          items: [
            "Unhurried walks subject to trail status and weather",
            "Optional conversation or prayer without pressure",
            "This is not medical care or psychotherapy",
          ],
        },
        {
          title: "Price and inquiry",
          body: "Price, dates and what is included are on request. Nothing is booked or paid for on this page.",
          items: [
            "Ask about the next possible week",
            "Confirm accommodation, meals, travel and any partner costs individually",
            "Ask questions through the messenger links below",
          ],
        },
      ],
      ctaTitle: "Ask about the next dates",
      ctaText:
        "Dates, price and accommodation are on request. Ask directly on WhatsApp or Telegram; nothing is booked on this page.",
      ctaButton: "Ask about dates",
      back: "Back to the main page",
      formQuestion:
        "Which dates are you considering, and what would you like to know about the retreat?",
    },
    de: {
      badge: "Spirituelles Retreat",
      title: "Woche der Stille",
      intro:
        "Ein spirituelles Retreat für Erwachsene in der Stille und Naturschönheit Madeiras. Es ist von Ausflügen und Familienprogrammen getrennt, ohne esoterische oder therapeutische Versprechen.",
      sections: [
        {
          title: "Woche der Stille · Überblick",
          body: "Ein siebentägiges Retreat für Erwachsene mit Zeiten der Stille, einem sanften Spaziergang pro Tag und Raum für persönliche Besinnung.",
          items: [
            "Termine und Gruppengröße werden individuell bestätigt",
            "Keine Therapie, keine garantierten Ergebnisse, keine verpflichtende religiöse Praxis",
            "Der Tagesrhythmus wird vor Beginn der Woche vereinbart",
          ],
        },
        {
          title: "Ihr Gastgeber: Pavel Sergeev",
          body: "Pavel koordiniert die Woche und ihren ruhigen Rhythmus. Ein persönliches Gespräch oder Gebet gibt es nur, wenn Sie es wünschen.",
          items: [
            "Die Teilnahme ist freiwillig",
            "Sagen Sie uns vor der Planung, was Sie beim Gehen brauchen",
            "Unterkunft und andere Partner werden separat bestätigt",
          ],
        },
        {
          title: "Der Ablauf der sieben Tage",
          body: "Dies ist eine vorgeschlagene Abfolge, kein fester Zeitplan. Genaue Spaziergänge und Zeiten hängen von Wetter, Zugang und Gruppe ab.",
          items: [
            "Tag 1: Ankunft und Vereinbarung des Rhythmus; Tag 2: Aufmerksamkeit und ein sanfter Spaziergang",
            "Tag 3: Wahrnehmen; Tag 4: eine stille Pause; Tag 5: was man loslässt",
            "Tag 6: was man mit nach Hause nimmt; Tag 7: Abschluss und Abreise",
          ],
        },
        {
          title: "Unterkunft und tägliche Bedingungen",
          body: "Für diese Seite ist noch keine Unterkunft bestätigt. Adresse, Zimmerart, Mahlzeiten und Barrierefreiheit werden vor der Buchung vereinbart.",
          items: [
            "Flüge und Unterkunft werden separat organisiert",
            "Stillezeiten am Morgen und Abend; gemeinsame Mahlzeiten nur nach Absprache",
            "Sie behalten Ihr Telefon und können jeden Programmpunkt auslassen",
          ],
        },
        {
          title: "Was Sie mitnehmen",
          body: "Zeit für Stille, eine einfache Frage pro Tag und eine persönliche Aufzeichnung dessen, was Ihnen wichtig ist; keine versprochene Verwandlung.",
          items: [
            "Ruhige Spaziergänge je nach Wegstatus und Wetter",
            "Optionales Gespräch oder Gebet ohne Druck",
            "Dies ist keine medizinische Behandlung und keine Psychotherapie",
          ],
        },
        {
          title: "Preis und Anfrage",
          body: "Preis, Termine und Leistungen auf Anfrage. Auf dieser Seite wird nichts gebucht oder bezahlt.",
          items: [
            "Fragen Sie nach der nächsten möglichen Woche",
            "Unterkunft, Verpflegung, Anreise und eventuelle Partnerkosten werden individuell bestätigt",
            "Stellen Sie Fragen über die Messenger-Links unten",
          ],
        },
      ],
      ctaTitle: "Nach den nächsten Terminen fragen",
      ctaText:
        "Termine, Preis und Unterkunft auf Anfrage. Fragen Sie direkt per WhatsApp oder Telegram; auf dieser Seite wird nichts gebucht.",
      ctaButton: "Nach Terminen fragen",
      back: "Zurück zur Startseite",
      formQuestion:
        "Welche Termine ziehen Sie in Betracht, und was möchten Sie über das Retreat wissen?",
    },
    fr: {
      badge: "Retraite spirituelle",
      title: "Semaine du silence",
      intro:
        "Une retraite spirituelle pour adultes dans le silence et la beauté naturelle de Madère. Elle est distincte des excursions et des programmes familiaux, sans promesse ésotérique ni thérapeutique.",
      sections: [
        {
          title: "Semaine du silence · aperçu",
          body: "Une retraite de sept jours pour adultes, avec des temps de silence, une marche douce par jour et de l’espace pour la réflexion personnelle.",
          items: [
            "Dates et taille du groupe confirmées individuellement",
            "Ni thérapie, ni résultat garanti, ni pratique religieuse obligatoire",
            "Le rythme quotidien est convenu avant le début de la semaine",
          ],
        },
        {
          title: "Votre hôte : Pavel Sergeev",
          body: "Pavel coordonne la semaine et son rythme paisible. Une conversation personnelle ou une prière ne sont proposées que si vous le souhaitez.",
          items: [
            "La participation est libre",
            "Signalez-nous vos besoins pour la marche avant d’établir le programme",
            "L’hébergement et les autres partenaires sont confirmés séparément",
          ],
        },
        {
          title: "Le déroulé des sept jours",
          body: "Il s’agit d’une proposition, pas d’un horaire figé. Les marches et les horaires exacts dépendent de la météo, des accès et du groupe.",
          items: [
            "Jour 1 : arrivée et accord sur le rythme ; jour 2 : attention et marche douce",
            "Jour 3 : remarquer ; jour 4 : une pause silencieuse ; jour 5 : ce qu’on laisse aller",
            "Jour 6 : ce qu’on emporte chez soi ; jour 7 : clôture et départ",
          ],
        },
        {
          title: "Hébergement et conditions au quotidien",
          body: "Aucun hébergement n’a encore été confirmé pour cette page. L’adresse, le type de chambre, les repas et l’accessibilité sont convenus avant la réservation.",
          items: [
            "Vols et hébergement sont organisés séparément",
            "Temps de silence le matin et le soir ; repas partagés uniquement sur accord",
            "Vous gardez votre téléphone et pouvez sauter n’importe quelle partie du programme",
          ],
        },
        {
          title: "Ce que vous en retirez",
          body: "Du temps pour le silence, une question simple chaque jour et une trace personnelle de ce qui compte pour vous ; aucune transformation promise.",
          items: [
            "Marches paisibles selon l’état des sentiers et la météo",
            "Conversation ou prière facultatives, sans pression",
            "Il ne s’agit ni de soins médicaux ni de psychothérapie",
          ],
        },
        {
          title: "Prix et demande",
          body: "Prix, dates et prestations incluses sur demande. Rien n’est réservé ni payé sur cette page.",
          items: [
            "Renseignez-vous sur la prochaine semaine possible",
            "Hébergement, repas, transport et éventuels frais des partenaires confirmés individuellement",
            "Posez vos questions via les liens de messagerie ci-dessous",
          ],
        },
      ],
      ctaTitle: "Demander les prochaines dates",
      ctaText:
        "Dates, prix et hébergement sur demande. Écrivez directement sur WhatsApp ou Telegram ; rien n’est réservé sur cette page.",
      ctaButton: "Demander les dates",
      back: "Retour à la page d’accueil",
      formQuestion: "Quelles dates envisagez-vous, et que souhaitez-vous savoir sur la retraite ?",
    },
    be: {
      badge: "Духоўны рэтрыт",
      title: "Тыдзень цішыні",
      intro:
        "Духоўны рэтрыт для дарослых у цішыні і прыгажосці прыроды Мадэйры. Асобна ад экскурсій і сямейных праграм, без эзатэрыкі і тэрапеўтычных абяцанняў.",
      sections: [
        {
          title: "Тыдзень цішыні · агляд",
          body: "Сем дзён для дарослых: час цішыні, адна няспешная прагулка на дзень і прастора для асабістых разваг.",
          items: [
            "Даты і склад групы пацвярджаюцца асобна",
            "Без тэрапіі, гарантаваных вынікаў і абавязковых рэлігійных практык",
            "Штодзённы рытм узгадняецца да пачатку тыдня",
          ],
        },
        {
          title: "Вядучы: Павел Сяргееў",
          body: "Павел каардынуе тыдзень і яго спакойны рытм. Асабістая размова або малітва — толькі па вашым жаданні.",
          items: [
            "Удзел добраахвотны",
            "Раскажыце пра патрэбы для прагулак да ўзгаднення праграмы",
            "Жыллё і партнёрскія паслугі пацвярджаюцца асобна",
          ],
        },
        {
          title: "Праграма па днях",
          body: "Гэта прапанаваная паслядоўнасць, не жорсткі расклад. Прагулкі і час залежаць ад надвор’я, доступу і групы.",
          items: [
            "Дзень 1: прыезд і дамоўленасць пра рытм; дзень 2: увага і лёгкая прагулка",
            "Дзень 3: заўважыць; дзень 4: ціхая паўза; дзень 5: што адпусціць",
            "Дзень 6: што ўзяць дадому; дзень 7: завяршэнне і ад’езд",
          ],
        },
        {
          title: "Пражыванне і ўмовы",
          body: "Жыллё для гэтай старонкі не пацверджана. Адрас, пакой, харчаванне і даступнасць узгадняюцца да браніравання.",
          items: [
            "Пералёт і жыллё арганізуюцца асобна",
            "Ранішнія і вячэрнія блокі цішыні; супольныя трапезы толькі па ўзгадненні",
            "Тэлефон застаецца ў вас; любую частку можна прапусціць",
          ],
        },
        {
          title: "Што застанецца з вамі",
          body: "Час для цішыні, простае пытанне на кожны дзень і асабістыя нататкі — без абяцанняў перамен.",
          items: [
            "Прагулкі залежаць ад статусу сцежак і надвор’я",
            "Размова або малітва па жаданні, без ціску",
            "Гэта не медыцынская дапамога і не псіхатэрапія",
          ],
        },
        {
          title: "Кошт і запыт",
          body: "Кошт, даты і склад паслуг — па запыце. На гэтай старонцы нічога не браніруецца і не аплачваецца.",
          items: [
            "Спытайце пра магчымы тыдзень",
            "Жыллё, харчаванне, дарога і партнёрскія выдаткі ўзгадняюцца асобна",
            "Пытанні можна даслаць праз мэсэнджар ніжэй",
          ],
        },
      ],
      ctaTitle: "Даведацца бліжэйшыя даты",
      ctaText:
        "Даты, кошт і жыллё — па запыце. Напішыце ў WhatsApp ці Telegram; на гэтай старонцы нічога не браніруецца.",
      ctaButton: "Удакладніць даты",
      back: "Вярнуцца на галоўную",
      formQuestion: "Якія даты вы разглядаеце і пра што важна даведацца пра рэтрыт?",
    },
    uk: {
      badge: "Духовний ретрит",
      title: "Тиждень тиші",
      intro:
        "Духовний ретрит для дорослих у тиші та красі природи Мадейри. Окремо від екскурсій і сімейних програм, без езотерики й терапевтичних обіцянок.",
      sections: [
        {
          title: "Тиждень тиші · огляд",
          body: "Сім днів для дорослих: час тиші, одна неквапна прогулянка щодня і простір для особистих роздумів.",
          items: [
            "Дати й склад групи підтверджуються окремо",
            "Без терапії, гарантованих результатів і обов’язкових релігійних практик",
            "Щоденний ритм узгоджується до початку тижня",
          ],
        },
        {
          title: "Ведучий: Павло Сергеєв",
          body: "Павло координує тиждень та його спокійний ритм. Особиста розмова чи молитва — тільки за вашим бажанням.",
          items: [
            "Участь добровільна",
            "Розкажіть про потреби для прогулянок до узгодження програми",
            "Житло й партнерські послуги підтверджуються окремо",
          ],
        },
        {
          title: "Програма за днями",
          body: "Це запропонована послідовність, а не жорсткий розклад. Прогулянки й час залежать від погоди, доступу та групи.",
          items: [
            "День 1: приїзд і домовленість про ритм; день 2: увага й легка прогулянка",
            "День 3: помічати; день 4: тиха пауза; день 5: що відпустити",
            "День 6: що взяти додому; день 7: завершення та від’їзд",
          ],
        },
        {
          title: "Проживання й умови",
          body: "Житло для цієї сторінки не підтверджене. Адреса, кімната, харчування й доступність узгоджуються до бронювання.",
          items: [
            "Переліт і житло організовуються окремо",
            "Ранкові та вечірні блоки тиші; спільні трапези тільки за домовленістю",
            "Телефон залишається у вас; будь-яку частину можна пропустити",
          ],
        },
        {
          title: "Що залишиться з вами",
          body: "Час для тиші, просте запитання на кожен день і особисті нотатки — без обіцянок змін.",
          items: [
            "Прогулянки залежать від статусу стежок і погоди",
            "Розмова або молитва за бажанням, без тиску",
            "Це не медична допомога й не психотерапія",
          ],
        },
        {
          title: "Вартість і запит",
          body: "Вартість, дати й склад послуг — за запитом. На цій сторінці нічого не бронюється та не оплачується.",
          items: [
            "Запитайте про можливий тиждень",
            "Житло, харчування, дорога й витрати партнера узгоджуються окремо",
            "Запитання можна надіслати через месенджер нижче",
          ],
        },
      ],
      ctaTitle: "Дізнатися найближчі дати",
      ctaText:
        "Дати, вартість і житло — за запитом. Напишіть у WhatsApp або Telegram; на цій сторінці нічого не бронюється.",
      ctaButton: "Дізнатися дати",
      back: "Повернутися на головну",
      formQuestion: "Які дати ви розглядаєте і про що важливо дізнатися про ретрит?",
    },
    ru: {
      badge: "Духовный ретрит",
      title: "Неделя тишины",
      intro:
        "Духовный ретрит для взрослых в тишине и красоте природы Мадейры. Отдельно от экскурсий и семейных программ, без эзотерики и терапевтических обещаний.",
      sections: [
        {
          title: "Неделя тишины · обзор",
          body: "Семь дней для взрослых: время тишины, одна неспешная прогулка в день и пространство для личных размышлений.",
          items: [
            "Даты и состав группы подтверждаются индивидуально",
            "Без терапии, обещаний результата и обязательной религиозной практики",
            "Ежедневный ритм согласуется до начала недели",
          ],
        },
        {
          title: "Ведущий: Павел Сергеев",
          body: "Павел координирует неделю и её спокойный ритм. Личный разговор или молитва — только по вашему желанию.",
          items: [
            "Участие добровольное",
            "Расскажите о потребностях для прогулок до согласования программы",
            "Проживание и услуги партнёров подтверждаются отдельно",
          ],
        },
        {
          title: "Программа по дням",
          body: "Это пример последовательности, а не утверждённое расписание. Прогулки и время зависят от погоды, доступа и группы.",
          items: [
            "День 1: приезд и согласование ритма; день 2: внимание и лёгкая прогулка",
            "День 3: замечать; день 4: тихая пауза; день 5: что отпустить",
            "День 6: что взять домой; день 7: завершение и отъезд",
          ],
        },
        {
          title: "Условия проживания",
          body: "Жильё для этой страницы не подтверждено. Адрес, тип номера, питание и доступность согласуются до бронирования.",
          items: [
            "Перелёт и проживание организуются отдельно",
            "Утренние и вечерние блоки тишины; совместные трапезы только по согласованию",
            "Телефон остаётся у вас; любую часть программы можно пропустить",
          ],
        },
        {
          title: "Что получит участник",
          body: "Время для тишины, простой вопрос на каждый день и личные записи о важном — без обещания перемен.",
          items: [
            "Неспешные прогулки с учётом статуса троп и погоды",
            "Разговор или молитва по желанию и без давления",
            "Это не медицинская помощь и не психотерапия",
          ],
        },
        {
          title: "Цена и заявка",
          body: "Цена, даты и состав услуг — по запросу. На этой странице ничего не бронируется и не оплачивается.",
          items: [
            "Уточните возможную неделю",
            "Проживание, питание, дорога и расходы партнёров согласуются отдельно",
            "Вопросы можно отправить через мессенджер ниже",
          ],
        },
      ],
      ctaTitle: "Узнать ближайшие даты",
      ctaText:
        "Даты, цена и проживание — по запросу. Напишите в WhatsApp или Telegram; на этой странице ничего не бронируется.",
      ctaButton: "Уточнить даты",
      back: "Вернуться на главную",
      formQuestion: "Какие даты вы рассматриваете и что важно узнать о ретрите?",
    },
  },
  remote: {
    en: {
      badge: "Madeira concierge",
      title: "Madeira Concierge — a personal family office for island life",
      intro:
        "Practical, hands-on help organising family life on Madeira — not wealth management. We find vetted local options, arrange appointments and coordinate the steps of settling in.",
      sections: [
        {
          title: "A one-day introduction to the districts",
          body: "Before you choose where to live and work, see the island for yourself.",
          items: [
            "Funchal — city life, schools and coworking",
            "Machico — quieter east coast, close to the airport",
            "Ponta do Sol — sun, remote-work cafés and a small community",
            "Other districts matched to your routine and budget",
          ],
        },
        {
          title: "Digital nomads and the local ecosystem",
          body: "Madeira has an official framework and a growing tech scene worth knowing about.",
          items: [
            "Digital Nomads Madeira Islands programme and its village",
            "Startup Madeira support for founders and freelancers",
            "eGames Lab — the Madeira game development and creative industries cluster",
            "Introductions to local coworking and founder communities",
          ],
        },
        {
          title: "Madeira International Business Centre (MIBC)",
          body: "The MIBC offers a recognised framework for companies registered on the island.",
          items: [
            "Overview of how the MIBC works",
            "Introductions to licensed advisors for eligibility questions",
            "Tax benefits are not promised or guaranteed to everyone",
            "Final decisions rest with the tax authorities",
          ],
        },
        {
          title: "Housing and rental",
          body: "We help you find a home that fits real, everyday life, not just a holiday.",
          items: [
            "Medium- and long-term rental search",
            "Neighbourhood shortlists and viewings",
            "Landlord and contract coordination in Portuguese",
            "Practical move-in support",
          ],
        },
        {
          title: "Everyday and legal first steps",
          body: "The paperwork that turns a stay into a life on the island.",
          items: [
            "NIF (tax number) and NISS (social security number)",
            "SNS patient number and private health insurance",
            "Opening a Portuguese bank account",
            "SIM card and home internet setup",
          ],
        },
        {
          title: "Opening an atividade or a company",
          body: "We connect you with certified local accountants and lawyers for the paperwork.",
          items: [
            "Choosing between a freelance atividade and a company",
            "Introductions to certified accountants",
            "Introductions to independent lawyers",
            "Coordination of appointments and documents",
          ],
        },
        {
          title: "Finding vetted specialists",
          body: "A shortlist of people we know, matched to your family's needs.",
          items: [
            "Nanny, tutor or speech therapist",
            "Family doctor or a specialist appointment",
            "Builder, handyman or beauty professional",
            "Sworn translator for official documents",
          ],
        },
        {
          title: "What this service is — and is not",
          body: "We coordinate; we do not guarantee outcomes that depend on third parties.",
          items: [
            "We find options, arrange appointments and coordinate processes",
            "Decisions of state bodies and banks are not guaranteed",
            "Medical diagnoses and professional results are not guaranteed",
            "Not legal, tax or medical advice",
          ],
        },
      ],
      ctaTitle: "Tell us what you need help with on Madeira",
      ctaText:
        "Choose what matters most right now — Pavel and the team will reply personally with next steps. No payment on this site.",
      ctaButton: "Send inquiry",
      back: "Back to the main page",
      formQuestion:
        "Anything else you'd like to add? (No passport numbers, income details or medical information, please.)",
      formOptions: [
        "Island and districts introduction",
        "Coworking and work environment",
        "NIF, NISS, SNS",
        "Bank account and insurance",
        "Housing search and rental",
        "Business or atividade setup",
        "Finding staff and specialists",
      ],
      formNote:
        "No sensitive data, please: no passport numbers, income statements or medical records.",
    },
    de: {
      badge: "Madeira-Concierge",
      title: "Madeira Concierge — ein persönliches Family Office für das Inselleben",
      intro:
        "Praktische Hilfe bei der Organisation des Familienlebens auf Madeira — keine Vermögensverwaltung. Wir finden geprüfte lokale Angebote, vereinbaren Termine und koordinieren die Schritte beim Ankommen.",
      sections: [
        {
          title: "Ein Kennenlerntag in den Stadtteilen",
          body: "Bevor Sie entscheiden, wo Sie wohnen und arbeiten, sehen Sie sich die Insel selbst an.",
          items: [
            "Funchal — Stadtleben, Schulen und Coworking",
            "Machico — ruhigere Ostküste, nah am Flughafen",
            "Ponta do Sol — Sonne, Cafés für Remote Work und eine kleine Community",
            "Weitere Orte passend zu Ihrem Alltag und Budget",
          ],
        },
        {
          title: "Digitale Nomaden und das lokale Ökosystem",
          body: "Madeira hat einen offiziellen Rahmen und eine wachsende Tech-Szene, die man kennen sollte.",
          items: [
            "Das Programm Digital Nomads Madeira Islands und sein Dorf",
            "Startup Madeira — Unterstützung für Gründer und Freelancer",
            "eGames Lab — Madeiras Cluster für Spieleentwicklung und Kreativwirtschaft",
            "Kontakte zu lokalen Coworkings und Gründer-Communitys",
          ],
        },
        {
          title: "Internationales Geschäftszentrum Madeira (MIBC)",
          body: "Das MIBC bietet einen anerkannten Rahmen für Unternehmen, die auf der Insel registriert sind.",
          items: [
            "Überblick, wie das MIBC funktioniert",
            "Kontakte zu zugelassenen Beratern für Fragen der Berechtigung",
            "Steuervorteile werden nicht jedem versprochen oder garantiert",
            "Die endgültige Entscheidung liegt bei den Steuerbehörden",
          ],
        },
        {
          title: "Wohnen und Miete",
          body: "Wir helfen Ihnen, ein Zuhause für den echten Alltag zu finden, nicht nur für den Urlaub.",
          items: [
            "Suche nach mittel- und langfristiger Miete",
            "Vorauswahl von Wohngegenden und Besichtigungen",
            "Abstimmung mit Vermietern und Verträgen auf Portugiesisch",
            "Praktische Hilfe beim Einzug",
          ],
        },
        {
          title: "Erste Schritte im Alltag und rechtlich",
          body: "Die Formalitäten, die aus einem Aufenthalt ein Leben auf der Insel machen.",
          items: [
            "NIF (Steuernummer) und NISS (Sozialversicherungsnummer)",
            "SNS-Patientennummer und private Krankenversicherung",
            "Eröffnung eines portugiesischen Bankkontos",
            "SIM-Karte und Internet zu Hause",
          ],
        },
        {
          title: "Eine atividade oder ein Unternehmen gründen",
          body: "Für die Formalitäten bringen wir Sie mit zertifizierten lokalen Steuerberatern und Anwälten zusammen.",
          items: [
            "Wahl zwischen freiberuflicher atividade und Unternehmen",
            "Kontakte zu zertifizierten Steuerberatern",
            "Kontakte zu unabhängigen Anwälten",
            "Koordination von Terminen und Unterlagen",
          ],
        },
        {
          title: "Geprüfte Fachleute finden",
          body: "Eine Auswahl von Menschen, die wir kennen, passend zu den Bedürfnissen Ihrer Familie.",
          items: [
            "Nanny, Nachhilfe oder Logopädie",
            "Hausarzt oder Facharzttermin",
            "Handwerker, Hausmeister oder Beauty-Profi",
            "Vereidigte Übersetzer für amtliche Dokumente",
          ],
        },
        {
          title: "Was dieser Service ist — und was nicht",
          body: "Wir koordinieren; Ergebnisse, die von Dritten abhängen, garantieren wir nicht.",
          items: [
            "Wir finden Optionen, vereinbaren Termine und koordinieren Abläufe",
            "Entscheidungen von Behörden und Banken sind nicht garantiert",
            "Medizinische Diagnosen und Ergebnisse von Fachleuten sind nicht garantiert",
            "Keine Rechts-, Steuer- oder medizinische Beratung",
          ],
        },
      ],
      ctaTitle: "Sagen Sie uns, wobei Sie auf Madeira Hilfe brauchen",
      ctaText:
        "Wählen Sie, was gerade am wichtigsten ist — Pavel und das Team antworten persönlich mit den nächsten Schritten. Auf dieser Website wird nichts bezahlt.",
      ctaButton: "Anfrage senden",
      back: "Zurück zur Startseite",
      formQuestion:
        "Möchten Sie noch etwas ergänzen? (Bitte keine Passnummern, Einkommensangaben oder medizinischen Informationen.)",
      formOptions: [
        "Einführung in Insel und Stadtteile",
        "Coworking und Arbeitsumfeld",
        "NIF, NISS, SNS",
        "Bankkonto und Versicherung",
        "Wohnungssuche und Miete",
        "Gründung von Unternehmen oder atividade",
        "Personal und Fachleute finden",
      ],
      formNote:
        "Bitte keine sensiblen Daten: keine Passnummern, Einkommensnachweise oder medizinischen Unterlagen.",
    },
    fr: {
      badge: "Conciergerie à Madère",
      title: "Madeira Concierge — un family office personnel pour la vie sur l’île",
      intro:
        "Une aide pratique et concrète pour organiser la vie de famille à Madère — pas de la gestion de patrimoine. Nous trouvons des solutions locales fiables, prenons les rendez-vous et coordonnons les étapes de votre installation.",
      sections: [
        {
          title: "Une journée pour découvrir les quartiers",
          body: "Avant de choisir où vivre et travailler, voyez l’île par vous-même.",
          items: [
            "Funchal — vie urbaine, écoles et coworking",
            "Machico — côte est plus calme, près de l’aéroport",
            "Ponta do Sol — soleil, cafés pour télétravailleurs et petite communauté",
            "D’autres secteurs adaptés à votre quotidien et à votre budget",
          ],
        },
        {
          title: "Nomades numériques et écosystème local",
          body: "Madère dispose d’un cadre officiel et d’une scène tech en pleine croissance qu’il vaut la peine de connaître.",
          items: [
            "Le programme Digital Nomads Madeira Islands et son village",
            "Startup Madeira, soutien aux fondateurs et aux indépendants",
            "eGames Lab — le pôle madérien du jeu vidéo et des industries créatives",
            "Mises en relation avec les espaces de coworking et les communautés de fondateurs",
          ],
        },
        {
          title: "Centre international d’affaires de Madère (MIBC)",
          body: "Le MIBC offre un cadre reconnu pour les entreprises immatriculées sur l’île.",
          items: [
            "Présentation du fonctionnement du MIBC",
            "Mises en relation avec des conseillers agréés pour les questions d’éligibilité",
            "Les avantages fiscaux ne sont ni promis ni garantis à tous",
            "La décision finale revient à l’administration fiscale",
          ],
        },
        {
          title: "Logement et location",
          body: "Nous vous aidons à trouver un logement adapté à la vraie vie quotidienne, pas seulement aux vacances.",
          items: [
            "Recherche de location à moyen et long terme",
            "Sélection de quartiers et visites",
            "Échanges avec les propriétaires et suivi du bail en portugais",
            "Aide pratique à l’emménagement",
          ],
        },
        {
          title: "Premières démarches quotidiennes et administratives",
          body: "Les formalités qui transforment un séjour en vie sur l’île.",
          items: [
            "NIF (numéro fiscal) et NISS (numéro de sécurité sociale)",
            "Numéro de patient SNS et assurance santé privée",
            "Ouverture d’un compte bancaire portugais",
            "Carte SIM et internet à domicile",
          ],
        },
        {
          title: "Créer une atividade ou une société",
          body: "Nous vous mettons en relation avec des comptables et des avocats locaux certifiés pour les formalités.",
          items: [
            "Choisir entre une atividade indépendante et une société",
            "Mises en relation avec des comptables certifiés",
            "Mises en relation avec des avocats indépendants",
            "Coordination des rendez-vous et des documents",
          ],
        },
        {
          title: "Trouver des professionnels de confiance",
          body: "Une sélection de personnes que nous connaissons, adaptée aux besoins de votre famille.",
          items: [
            "Nounou, professeur particulier ou orthophoniste",
            "Médecin de famille ou rendez-vous chez un spécialiste",
            "Artisan, homme à tout faire ou professionnel de la beauté",
            "Traducteur assermenté pour les documents officiels",
          ],
        },
        {
          title: "Ce que ce service est — et n’est pas",
          body: "Nous coordonnons ; nous ne garantissons pas les résultats qui dépendent de tiers.",
          items: [
            "Nous trouvons des options, prenons les rendez-vous et coordonnons les démarches",
            "Les décisions des administrations et des banques ne sont pas garanties",
            "Les diagnostics médicaux et les résultats des professionnels ne sont pas garantis",
            "Ce n’est pas un conseil juridique, fiscal ou médical",
          ],
        },
      ],
      ctaTitle: "Dites-nous pour quoi vous avez besoin d’aide à Madère",
      ctaText:
        "Choisissez ce qui compte le plus en ce moment — Pavel et l’équipe vous répondront personnellement avec les prochaines étapes. Aucun paiement sur ce site.",
      ctaButton: "Envoyer une demande",
      back: "Retour à la page d’accueil",
      formQuestion:
        "Souhaitez-vous ajouter autre chose ? (Merci de ne pas indiquer de numéro de passeport, de revenus ni d’informations médicales.)",
      formOptions: [
        "Découverte de l’île et des quartiers",
        "Coworking et environnement de travail",
        "NIF, NISS, SNS",
        "Compte bancaire et assurance",
        "Recherche de logement et location",
        "Création d’entreprise ou d’atividade",
        "Trouver du personnel et des spécialistes",
      ],
      formNote:
        "Pas de données sensibles, s’il vous plaît : ni numéro de passeport, ni justificatif de revenus, ni dossier médical.",
    },
    be: {
      badge: "Мадэйра кансьерж",
      title: "Мадэйра Кансьерж — асабісты сямейны офіс для жыцця на востраве",
      intro:
        "Практычная дапамога ў арганізацыі сямейнага жыцця на Мадэйры — гэта не кіраванне капіталам. Мы падбіраем правераныя варыянты, дамаўляемся аб сустрэчах і каардынуем крокі абжывання.",
      sections: [
        {
          title: "Аднадзённае знаёмства з раёнамі",
          body: "Перш чым выбраць, дзе жыць і працаваць, варта ўбачыць востраў на свае вочы.",
          items: [
            "Фуншал — гарадское жыццё, школы і каворкінгі",
            "Машыку — цішэй, усходняе ўзбярэжжа, побач з аэрапортам",
            "Понта-ду-Сол — сонца, кавярні для аддаленай працы і невялікая супольнасць",
            "Іншыя раёны — пад ваш рытм жыцця і бюджэт",
          ],
        },
        {
          title: "Лічбавыя качэўнікі і мясцовая экасістэма",
          body: "На Мадэйры дзейнічае афіцыйная праграма і расце тэхналагічнае асяроддзе.",
          items: [
            "Праграма Digital Nomads Madeira Islands і яе вёска",
            "Падтрымка Startup Madeira для заснавальнікаў і фрылансераў",
            "eGames Lab — кластар распрацоўкі відэагульняў і крэатыўных індустрый на Мадэйры",
            "Знаёмства з мясцовымі каворкінгамі і супольнасцямі заснавальнікаў",
          ],
        },
        {
          title: "Madeira International Business Centre (MIBC)",
          body: "MIBC прапануе прызнаны рэжым для кампаній, зарэгістраваных на востраве.",
          items: [
            "Агляд таго, як уладкаваны MIBC",
            "Знаёмства з ліцэнзаванымі кансультантамі па пытаннях прыдатнасці",
            "Падатковыя льготы не абяцаюцца і не гарантуюцца ўсім",
            "Канчатковае рашэнне застаецца за падатковымі органамі",
          ],
        },
        {
          title: "Жыллё і арэнда",
          body: "Мы дапамагаем знайсці дом, які падыходзіць для сапраўднага паўсядзённага жыцця, а не толькі адпачынку.",
          items: [
            "Пошук сярэднетэрміновай і доўгатэрміновай арэнды",
            "Шорт-лісты раёнаў і агляды",
            "Каардынацыя з арэндадаўцам і дагаворам на партугальскай",
            "Практычная дапамога пры пераездзе",
          ],
        },
        {
          title: "Штодзённыя і юрыдычныя першыя крокі",
          body: "Дакументы, якія ператвараюць пражыванне ў жыццё на востраве.",
          items: [
            "NIF (падатковы нумар) і NISS (нумар сацыяльнага страхавання)",
            "Нумар пацыента SNS і прыватная медыцынская страхоўка",
            "Адкрыццё рахунку ў партугальскім банку",
            "SIM-карта і падключэнне хатняга інтэрнэту",
          ],
        },
        {
          title: "Адкрыццё atividade або кампаніі",
          body: "Мы звязваем вас з сертыфікаванымі мясцовымі бухгалтарамі і юрыстамі для афармлення.",
          items: [
            "Выбар паміж самазанятасцю (atividade) і кампаніяй",
            "Знаёмства з сертыфікаванымі бухгалтарамі",
            "Знаёмства з незалежнымі юрыстамі",
            "Каардынацыя сустрэч і дакументаў",
          ],
        },
        {
          title: "Пошук правераных спецыялістаў",
          body: "Кароткі спіс людзей, якіх мы ведаем, — пад задачы вашай сям'і.",
          items: [
            "Няня, рэпетытар ці лагапед",
            "Сямейны доктар ці запіс да спецыяліста",
            "Будаўнік, майстар на ўсе рукі ці бьюці-спецыяліст",
            "Прысяжны перакладчык для афіцыйных дакументаў",
          ],
        },
        {
          title: "Што ўваходзіць у паслугу, а што не",
          body: "Мы каардынуем працэс, але не гарантуем вынікі, якія залежаць ад трэціх бакоў.",
          items: [
            "Мы знаходзім варыянты, дамаўляемся аб сустрэчах і каардынуем працэсы",
            "Рашэнні дзяржаўных органаў і банкаў не гарантуюцца",
            "Медыцынскія дыягназы і вынікі працы спецыялістаў не гарантуюцца",
            "Гэта не юрыдычная, падатковая ці медыцынская кансультацыя",
          ],
        },
      ],
      ctaTitle: "Раскажыце, з чым патрэбна дапамога на Мадэйры",
      ctaText:
        "Адзначце тое, што важна зараз, — Павел і каманда адкажуць асабіста з наступнымі крокамі. Аплаты на сайце няма.",
      ctaButton: "Адправіць запыт",
      back: "Вярнуцца на галоўную",
      formQuestion:
        "Што яшчэ нам варта ведаць? (Без пашпартных дадзеных, даходаў і медыцынскай інфармацыі.)",
      formOptions: [
        "Знаёмства з востравам і раёнамі",
        "Каворкінг і працоўнае асяроддзе",
        "NIF, NISS, SNS",
        "Банкаўскі рахунак і страхоўка",
        "Пошук жылля і арэнда",
        "Адкрыццё бізнесу ці atividade",
        "Пошук персаналу і спецыялістаў",
      ],
      formNote:
        "Без адчувальных дадзеных: без нумароў пашпартоў, звестак пра даходы і медыцынскай інфармацыі.",
    },
    uk: {
      badge: "Мадейра консьєрж",
      title: "Мадейра Консьєрж — особистий сімейний офіс для життя на острові",
      intro:
        "Практична допомога в організації сімейного життя на Мадейрі — це не управління капіталом. Ми підбираємо перевірені варіанти, домовляємося про зустрічі й координуємо кроки облаштування.",
      sections: [
        {
          title: "Одноденне знайомство з районами",
          body: "Перш ніж обрати, де жити й працювати, варто побачити острів на власні очі.",
          items: [
            "Фуншал — міське життя, школи й коворкінги",
            "Машику — тихіше, східне узбережжя, поруч з аеропортом",
            "Понта-ду-Сол — сонце, кав'ярні для віддаленої роботи й невелика спільнота",
            "Інші райони — під ваш ритм життя й бюджет",
          ],
        },
        {
          title: "Цифрові кочівники та місцева екосистема",
          body: "На Мадейрі діє офіційна програма і зростає технологічне середовище.",
          items: [
            "Програма Digital Nomads Madeira Islands та її село",
            "Підтримка Startup Madeira для засновників і фрілансерів",
            "eGames Lab — кластер розробки відеоігор та креативних індустрій на Мадейрі",
            "Знайомство з місцевими коворкінгами і спільнотами засновників",
          ],
        },
        {
          title: "Madeira International Business Centre (MIBC)",
          body: "MIBC пропонує визнаний режим для компаній, зареєстрованих на острові.",
          items: [
            "Огляд того, як влаштований MIBC",
            "Знайомство з ліцензованими консультантами щодо питань застосовності",
            "Податкові пільги не обіцяються і не гарантуються всім",
            "Остаточне рішення залишається за податковими органами",
          ],
        },
        {
          title: "Житло та оренда",
          body: "Ми допомагаємо знайти дім, який підходить для справжнього повсякденного життя, а не лише відпочинку.",
          items: [
            "Пошук середньострокової та довгострокової оренди",
            "Шорт-листи районів і перегляди",
            "Координація з орендодавцем і договором португальською",
            "Практична допомога під час переїзду",
          ],
        },
        {
          title: "Повсякденні та юридичні перші кроки",
          body: "Документи, які перетворюють проживання на життя на острові.",
          items: [
            "NIF (податковий номер) і NISS (номер соціального страхування)",
            "Номер пацієнта SNS і приватне медичне страхування",
            "Відкриття рахунку в португальському банку",
            "SIM-картка і підключення домашнього інтернету",
          ],
        },
        {
          title: "Відкриття atividade або компанії",
          body: "Ми зв'язуємо вас із сертифікованими місцевими бухгалтерами і юристами для оформлення.",
          items: [
            "Вибір між самозайнятістю (atividade) і компанією",
            "Знайомство з сертифікованими бухгалтерами",
            "Знайомство з незалежними юристами",
            "Координація зустрічей і документів",
          ],
        },
        {
          title: "Пошук перевірених спеціалістів",
          body: "Короткий список людей, яких ми знаємо, — під потреби вашої родини.",
          items: [
            "Няня, репетитор або логопед",
            "Сімейний лікар або запис до спеціаліста",
            "Будівельник, майстер на всі руки або б'юті-спеціаліст",
            "Присяжний перекладач для офіційних документів",
          ],
        },
        {
          title: "Що входить у послугу, а що ні",
          body: "Ми координуємо процес, але не гарантуємо результати, що залежать від третіх сторін.",
          items: [
            "Ми знаходимо варіанти, домовляємося про зустрічі й координуємо процеси",
            "Рішення державних органів і банків не гарантуються",
            "Медичні діагнози і результати роботи фахівців не гарантуються",
            "Це не юридична, податкова чи медична консультація",
          ],
        },
      ],
      ctaTitle: "Розкажіть, з чим потрібна допомога на Мадейрі",
      ctaText:
        "Позначте те, що важливо зараз, — Павло і команда відповідять особисто з наступними кроками. Оплати на сайті немає.",
      ctaButton: "Надіслати запит",
      back: "Повернутися на головну",
      formQuestion: "Що ще нам варто знати? (Без паспортних даних, доходів і медичної інформації.)",
      formOptions: [
        "Знайомство з островом і районами",
        "Коворкінг і робоче середовище",
        "NIF, NISS, SNS",
        "Банківський рахунок і страхування",
        "Пошук житла та оренда",
        "Відкриття бізнесу або atividade",
        "Пошук персоналу і спеціалістів",
      ],
      formNote:
        "Без чутливих даних: без номерів паспортів, відомостей про доходи і медичної інформації.",
    },
    ru: {
      badge: "Мадейра консьерж",
      title: "Мадейра Консьерж — личный семейный офис для жизни на острове",
      intro:
        "Практическая помощь в организации жизни семьи на Мадейре — это не управление капиталом. Мы подбираем проверенные варианты, договариваемся о встречах и координируем шаги обустройства.",
      sections: [
        {
          title: "Однодневное знакомство с районами",
          body: "Прежде чем выбрать, где жить и работать, стоит увидеть остров своими глазами.",
          items: [
            "Фуншал — городская жизнь, школы и коворкинги",
            "Машику — тише, восточное побережье, рядом с аэропортом",
            "Понта-ду-Сол — солнце, кафе для удалённой работы и небольшое сообщество",
            "Другие районы — под ваш ритм жизни и бюджет",
          ],
        },
        {
          title: "Цифровые кочевники и местная экосистема",
          body: "На Мадейре есть официальная программа и растущая технологическая среда.",
          items: [
            "Программа Digital Nomads Madeira Islands и её деревня",
            "Поддержка Startup Madeira для основателей и фрилансеров",
            "eGames Lab — кластер разработки видеоигр и креативных индустрий на Мадейре",
            "Знакомство с местными коворкингами и сообществами основателей",
          ],
        },
        {
          title: "Madeira International Business Centre (MIBC)",
          body: "MIBC предлагает признанный режим для компаний, зарегистрированных на острове.",
          items: [
            "Обзор того, как устроен MIBC",
            "Знакомство с лицензированными консультантами по вопросам применимости",
            "Налоговые льготы не обещаются и не гарантируются всем",
            "Итоговое решение остаётся за налоговыми органами",
          ],
        },
        {
          title: "Жильё и аренда",
          body: "Мы помогаем найти дом, который подходит для настоящей повседневной жизни, а не только отпуска.",
          items: [
            "Поиск среднесрочной и долгосрочной аренды",
            "Шорт-листы районов и просмотры",
            "Координация с арендодателем и договором на португальском",
            "Практическая помощь при переезде",
          ],
        },
        {
          title: "Повседневные и юридические первые шаги",
          body: "Бумаги, которые превращают проживание в жизнь на острове.",
          items: [
            "NIF (налоговый номер) и NISS (номер социального страхования)",
            "Номер пациента SNS и частная медицинская страховка",
            "Открытие счёта в португальском банке",
            "SIM-карта и подключение домашнего интернета",
          ],
        },
        {
          title: "Открытие atividade или компании",
          body: "Мы связываем вас с сертифицированными местными бухгалтерами и юристами для оформления.",
          items: [
            "Выбор между самозанятостью (atividade) и компанией",
            "Знакомство с сертифицированными бухгалтерами",
            "Знакомство с независимыми юристами",
            "Координация встреч и документов",
          ],
        },
        {
          title: "Поиск проверенных специалистов",
          body: "Короткий список людей, которых мы знаем, — под задачи вашей семьи.",
          items: [
            "Няня, репетитор или логопед",
            "Семейный врач или запись к специалисту",
            "Строитель, мастер на все руки или бьюти-специалист",
            "Присяжный переводчик для официальных документов",
          ],
        },
        {
          title: "Что входит в услугу, а что нет",
          body: "Мы координируем процесс, но не гарантируем результаты, зависящие от третьих сторон.",
          items: [
            "Мы находим варианты, договариваемся о встречах и координируем процессы",
            "Решения государственных органов и банков не гарантируются",
            "Медицинские диагнозы и результаты работы специалистов не гарантируются",
            "Это не юридическая, налоговая и не медицинская консультация",
          ],
        },
      ],
      ctaTitle: "Расскажите, с чем нужна помощь на Мадейре",
      ctaText:
        "Отметьте то, что важно сейчас, — Павел и команда ответят лично со следующими шагами. Оплаты на сайте нет.",
      ctaButton: "Отправить запрос",
      back: "Вернуться на главную",
      formQuestion:
        "Что ещё нам стоит знать? (Без паспортных данных, доходов и медицинской информации.)",
      formOptions: [
        "Знакомство с островом и районами",
        "Коворкинг и рабочая среда",
        "NIF, NISS, SNS",
        "Банковский счёт и страховка",
        "Поиск жилья и аренда",
        "Открытие бизнеса или atividade",
        "Поиск персонала и специалистов",
      ],
      formNote:
        "Без чувствительных данных: без номеров паспортов, сведений о доходах и медицинской информации.",
    },
  },
  guide: {
    en: {
      badge: "Island guide",
      title: "Madeira guide: beaches, food, traditions, festivals",
      intro:
        "A practical guide to the island — what is worth your time, what depends on the weather and what most visitors miss.",
      sections: [
        {
          title: "Beaches & swimming",
          body: "Madeira swims differently: lava pools, black sand and calm harbours.",
          items: [
            "Porto Moniz — natural lava pools",
            "Seixal — black sand and green cliffs",
            "Machico and Calheta — imported golden sand",
            "Ponta do Sol — sunset swimming",
          ],
        },
        {
          title: "Food",
          body: "Simple island cooking, strong flavours, small family places.",
          items: [
            "Espada with banana",
            "Espetada on a laurel skewer",
            "Bolo do caco with garlic butter",
            "Poncha, made properly",
          ],
        },
        {
          title: "Traditions",
          body: "Much of island life is still made by hand.",
          items: [
            "Levadas — hand-cut water channels",
            "Wicker and embroidery workshops",
            "Terraced farming on steep slopes",
            "Fishing villages of the north",
          ],
        },
        {
          title: "Festivals",
          body: "The island calendar shapes the best travel dates.",
          items: [
            "Carnival in February",
            "Flower Festival in spring",
            "Wine harvest in autumn",
            "New Year fireworks in Funchal bay",
          ],
        },
      ],
      ctaTitle: "Want a route built around this?",
      ctaText: "Tell Pavel what attracted you most and he will suggest days that fit the season.",
      ctaButton: "Send inquiry",
      back: "Back to the main page",
      formQuestion: "Which guide section or island question matters to you right now?",
    },
    de: {
      badge: "Inselführer",
      title: "Madeira-Reiseführer: Strände, Essen, Traditionen, Feste",
      intro:
        "Ein praktischer Führer über die Insel — was Ihre Zeit wert ist, was vom Wetter abhängt und was die meisten Besucher verpassen.",
      sections: [
        {
          title: "Strände & Baden",
          body: "Auf Madeira badet man anders: Lavapools, schwarzer Sand und ruhige Häfen.",
          items: [
            "Porto Moniz — natürliche Lavapools",
            "Seixal — schwarzer Sand und grüne Klippen",
            "Machico und Calheta — importierter goldener Sand",
            "Ponta do Sol — Baden bei Sonnenuntergang",
          ],
        },
        {
          title: "Essen",
          body: "Einfache Inselküche, kräftige Aromen, kleine Familienlokale.",
          items: [
            "Espada mit Banane",
            "Espetada am Lorbeerspieß",
            "Bolo do Caco mit Knoblauchbutter",
            "Poncha, richtig zubereitet",
          ],
        },
        {
          title: "Traditionen",
          body: "Vieles im Inselleben wird noch von Hand gemacht.",
          items: [
            "Levadas — von Hand gehauene Wasserkanäle",
            "Werkstätten für Korbflechterei und Stickerei",
            "Terrassenlandwirtschaft an steilen Hängen",
            "Fischerdörfer im Norden",
          ],
        },
        {
          title: "Feste",
          body: "Der Inselkalender bestimmt die besten Reisezeiten.",
          items: [
            "Karneval im Februar",
            "Blumenfest im Frühling",
            "Weinlese im Herbst",
            "Silvesterfeuerwerk in der Bucht von Funchal",
          ],
        },
      ],
      ctaTitle: "Möchten Sie eine Route rund um dieses Thema?",
      ctaText:
        "Sagen Sie Pavel, was Sie am meisten angesprochen hat, und er schlägt Tage vor, die zur Jahreszeit passen.",
      ctaButton: "Anfrage senden",
      back: "Zurück zur Startseite",
      formQuestion:
        "Welcher Teil des Reiseführers oder welche Frage zur Insel ist Ihnen gerade wichtig?",
    },
    fr: {
      badge: "Guide de l’île",
      title: "Guide de Madère : plages, cuisine, traditions, fêtes",
      intro:
        "Un guide pratique de l’île — ce qui vaut votre temps, ce qui dépend de la météo et ce que la plupart des visiteurs manquent.",
      sections: [
        {
          title: "Plages & baignade",
          body: "À Madère, on se baigne autrement : piscines de lave, sable noir et ports tranquilles.",
          items: [
            "Porto Moniz — piscines de lave naturelles",
            "Seixal — sable noir et falaises verdoyantes",
            "Machico et Calheta — sable doré importé",
            "Ponta do Sol — baignade au coucher du soleil",
          ],
        },
        {
          title: "Cuisine",
          body: "Une cuisine insulaire simple, des saveurs franches, de petites adresses familiales.",
          items: [
            "Espada à la banane",
            "Espetada sur brochette de laurier",
            "Bolo do caco au beurre à l’ail",
            "Poncha, préparée dans les règles",
          ],
        },
        {
          title: "Traditions",
          body: "Une grande partie de la vie de l’île se fait encore à la main.",
          items: [
            "Les levadas — canaux d’irrigation taillés à la main",
            "Ateliers de vannerie et de broderie",
            "Cultures en terrasses sur des pentes raides",
            "Villages de pêcheurs du nord",
          ],
        },
        {
          title: "Fêtes",
          body: "Le calendrier de l’île détermine les meilleures dates de voyage.",
          items: [
            "Carnaval en février",
            "Fête des fleurs au printemps",
            "Vendanges en automne",
            "Feu d’artifice du Nouvel An dans la baie de Funchal",
          ],
        },
      ],
      ctaTitle: "Envie d’un itinéraire construit autour de cela ?",
      ctaText:
        "Dites à Pavel ce qui vous a le plus attiré, et il vous proposera des journées adaptées à la saison.",
      ctaButton: "Envoyer une demande",
      back: "Retour à la page d’accueil",
      formQuestion:
        "Quelle partie du guide ou quelle question sur l’île vous intéresse en ce moment ?",
    },
    be: {
      badge: "Гід па выспе",
      title: "Гід па Мадэйры: пляжы, кухня, традыцыі, святы",
      intro:
        "Практычны даведнік па востраве: што вартае часу, што залежыць ад надвор'я і што большасць гасцей прапускае.",
      sections: [
        {
          title: "Пляжы і купанне",
          body: "На Мадэйры купаюцца інакш: лававыя басейны, чорны пясок і ціхія гавані.",
          items: [
            "Порту-Моніш — натуральныя лававыя басейны",
            "Сейшал — чорны пясок і зялёныя скалы",
            "Машыку і Кальета — прывезены залаты пясок",
            "Понта-ду-Сол — купанне на захадзе",
          ],
        },
        {
          title: "Кухня",
          body: "Простая астраўная кухня, яркія смакі, маленькія сямейныя месцы.",
          items: [
            "Эшпада з бананам",
            "Эшпетада на лаўровым шампуры",
            "Бола-ду-каку з часнычным маслам",
            "Понча, зробленая правільна",
          ],
        },
        {
          title: "Традыцыі",
          body: "Шмат што на востраве дагэтуль робіцца рукамі.",
          items: [
            "Левады — каналы, высечаныя ўручную",
            "Майстэрні лазы і вышыўкі",
            "Тэраснае земляробства на строгіх схілах",
            "Рыбацкія вёскі поўначы",
          ],
        },
        {
          title: "Святы",
          body: "Каляндар выспы вызначае лепшыя даты паездкі.",
          items: [
            "Карнавал у лютым",
            "Фестываль кветак вясной",
            "Збор вінаграду восенню",
            "Навагодні салют у бухце Фуншала",
          ],
        },
      ],
      ctaTitle: "Хочаце маршрут вакол гэтага?",
      ctaText: "Напішыце Паўлу, што зацікавіла найбольш, і ён прапануе дні пад сезон.",
      ctaButton: "Адправіць запыт",
      back: "Вярнуцца на галоўную",
      formQuestion: "Які раздзел гіда ці пытанне пра востраў важныя вам зараз?",
    },
    uk: {
      badge: "Гід островом",
      title: "Гід Мадейрою: пляжі, кухня, традиції, свята",
      intro:
        "Практичний путівник островом: що варте часу, що залежить від погоди і що більшість гостей пропускає.",
      sections: [
        {
          title: "Пляжі і купання",
          body: "На Мадейрі купаються інакше: лавові басейни, чорний пісок і тихі гавані.",
          items: [
            "Порту-Моніш — природні лавові басейни",
            "Сейшал — чорний пісок і зелені скелі",
            "Машику і Кальєта — привезений золотий пісок",
            "Понта-ду-Сол — купання на заході сонця",
          ],
        },
        {
          title: "Кухня",
          body: "Проста острівна кухня, яскраві смаки, малі сімейні місця.",
          items: [
            "Ешпада з бананом",
            "Ешпетада на лавровому шампурі",
            "Боло-ду-каку з часниковим маслом",
            "Понча, зроблена правильно",
          ],
        },
        {
          title: "Традиції",
          body: "Багато що на острові досі робиться руками.",
          items: [
            "Левади — канали, висічені вручну",
            "Майстерні лози і вишивки",
            "Терасне землеробство на крутих схилах",
            "Рибальські села півночі",
          ],
        },
        {
          title: "Свята",
          body: "Календар острова визначає найкращі дати поїздки.",
          items: [
            "Карнавал у лютому",
            "Фестиваль квітів навесні",
            "Збір винограду восени",
            "Новорічний салют у бухті Фуншала",
          ],
        },
      ],
      ctaTitle: "Хочете маршрут навколо цього?",
      ctaText: "Напишіть Павлу, що зацікавило найбільше, і він запропонує дні під сезон.",
      ctaButton: "Надіслати запит",
      back: "Повернутися на головну",
      formQuestion: "Який розділ гіда чи питання про острів важливі вам зараз?",
    },
    ru: {
      badge: "Гид по острову",
      title: "Гид по Мадейре: пляжи, кухня, традиции, праздники",
      intro:
        "Практический путеводитель по острову: что стоит времени, что зависит от погоды и что большинство гостей пропускает.",
      sections: [
        {
          title: "Пляжи и купание",
          body: "На Мадейре купаются иначе: лавовые бассейны, чёрный песок и тихие гавани.",
          items: [
            "Порту-Мониш — природные лавовые бассейны",
            "Сейшал — чёрный песок и зелёные скалы",
            "Машику и Кальета — привезённый золотой песок",
            "Понта-ду-Сол — купание на закате",
          ],
        },
        {
          title: "Кухня",
          body: "Простая островная кухня, яркие вкусы, маленькие семейные места.",
          items: [
            "Эшпада с бананом",
            "Эшпетада на лавровом шампуре",
            "Боло-ду-каку с чесночным маслом",
            "Понча, сделанная правильно",
          ],
        },
        {
          title: "Традиции",
          body: "Многое на острове до сих пор делается руками.",
          items: [
            "Левады — каналы, вырубленные вручную",
            "Мастерские лозы и вышивки",
            "Террасное земледелие на крутых склонах",
            "Рыбацкие деревни севера",
          ],
        },
        {
          title: "Праздники",
          body: "Календарь острова определяет лучшие даты поездки.",
          items: [
            "Карнавал в феврале",
            "Фестиваль цветов весной",
            "Сбор винограда осенью",
            "Новогодний салют в бухте Фуншала",
          ],
        },
      ],
      ctaTitle: "Хотите маршрут вокруг этого?",
      ctaText: "Напишите Павлу, что заинтересовало больше всего, и он предложит дни под сезон.",
      ctaButton: "Отправить запрос",
      back: "Вернуться на главную",
      formQuestion: "Какой раздел гида или вопрос об острове важен вам сейчас?",
    },
  },
};
