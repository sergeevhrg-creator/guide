import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACTS } from "@/lib/contacts";
import { useLang } from "@/lib/i18n/lang";

const privacy = {
  ru: {
    title: "Конфиденциальность",
    intro: "Здесь описано фактическое обращение с данными на сайте Madeira Mosaic.",
    sections: [
      "Сайт не хранит данные форм на собственном сервере. Копия заполненной заявки (имя, контакт, текст) отправляется Павлу на email через сервис Web3Forms, а затем открывается выбранный мессенджер; отправку в мессенджер выполняете вы.",
      "Если вы скачиваете путеводитель по Мадейре, вы указываете имя, email и WhatsApp и отдельно соглашаетесь получать полезные советы о Мадейре по email и в WhatsApp (статья 6(1)(a) GDPR). Эти данные отправляются Павлу через Web3Forms и используются только для этих сообщений и ответов на ваши вопросы. Отписаться и отозвать согласие можно в любой момент — напишите в WhatsApp или ответьте на письмо.",
      "Если вы отправляете сообщение, оно может содержать ваше имя, контакт и сведения, которые вы указали самостоятельно. Они используются только для ответа, обсуждения маршрута и возможного бронирования.",
      "Когда вы обращаетесь по поводу маршрута или возможного бронирования, обработка нужна, чтобы по вашему запросу обсудить условия до заключения договора (статья 6(1)(b) GDPR). Рекламные сообщения без отдельного добровольного согласия не отправляются.",
      "WhatsApp и Telegram являются внешними сервисами и обрабатывают данные по собственным правилам конфиденциальности. Перед отправкой сообщения вы покидаете сайт Madeira Mosaic.",
      "Если вы дали согласие в настройках cookies, Google Analytics и Google Ads (Google Ireland Limited) получают сведения о посещении и о том, что форма заявки была отправлена, — без вашего имени, контакта и текста сообщения (статья 6(1)(a) GDPR). Согласие можно отозвать в любой момент. С согласием на аналитику сведения о посещении, нажатиях и запись действий на странице получает также Яндекс Метрика (ООО «Яндекс», Россия; передача вне ЕС на основании вашего согласия, статья 49(1)(a) GDPR).",
      "Данные переписки хранятся только пока это необходимо для ответа, согласования или бронирования, а также дольше, если этого требует применимый закон.",
      "Вы можете запросить доступ, исправление, удаление или ограничение обработки своих данных, а также воспользоваться правом на возражение и переносимость данных, когда эти права применимы. Вы также можете подать жалобу в португальскую CNPD.",
      `Оператор данных: Павел Сергеев, Madeira Mosaic, Мадейра, Португалия. Для вопросов о персональных данных используйте WhatsApp ${CONTACTS.whatsappNumber}.`,
    ],
  },
  en: {
    title: "Privacy",
    intro: "This notice describes how the Madeira Mosaic website actually handles information.",
    sections: [
      "The website does not store form data on its own server. A copy of a completed enquiry (name, contact, text) is emailed to Pavel through the Web3Forms service, and then your chosen messenger opens; you decide whether to send the messenger message.",
      "If you download the Madeira guide, you give your name, email and WhatsApp number and separately agree to receive useful Madeira tips by email and WhatsApp (Article 6(1)(a) GDPR). This data is sent to Pavel through Web3Forms and used only for these messages and replies to your questions. You can unsubscribe and withdraw consent at any time by writing on WhatsApp or replying to an email.",
      "If you send the message, it may contain your name, contact details and information you provide voluntarily. It is used only to reply, discuss a route and consider a possible booking.",
      "When you contact us about a route or possible booking, processing is necessary to discuss the arrangements at your request before entering into a contract (Article 6(1)(b) GDPR). No marketing messages are sent without separate, freely given consent.",
      "WhatsApp and Telegram are external services and process data under their own privacy policies. You leave the Madeira Mosaic website before sending a message.",
      "If you consent in the cookie settings, Google Analytics and Google Ads (Google Ireland Limited) receive information about your visit and that the enquiry form was submitted — without your name, contact details or message text (Article 6(1)(a) GDPR). You can withdraw consent at any time. With analytics consent, visit data, clicks and a recording of actions on the page also go to Yandex Metrica (Yandex LLC, Russia; transfer outside the EU based on your consent, Article 49(1)(a) GDPR).",
      "Conversation data is kept only for as long as needed to reply, plan or arrange a booking, and longer only where applicable law requires it.",
      "You may request access, correction, deletion or restriction of your data and, where applicable, exercise your rights to object and data portability. You may also lodge a complaint with Portugal’s CNPD.",
      `Data controller: Pavel Sergeev, Madeira Mosaic, Madeira, Portugal. For personal-data questions, use WhatsApp ${CONTACTS.whatsappNumber}.`,
    ],
  },
  de: {
    title: "Datenschutz",
    intro:
      "Dieser Hinweis beschreibt, wie die Website Madeira Mosaic tatsächlich mit Informationen umgeht.",
    sections: [
      "Die Website speichert Formulardaten nicht auf einem eigenen Server. Eine Kopie einer ausgefüllten Anfrage (Name, Kontakt, Text) wird über den Dienst Web3Forms per E-Mail an Pavel gesendet; danach öffnet sich der gewählte Messenger, und Sie entscheiden, ob Sie die Nachricht senden.",
      "Wenn Sie den Madeira-Reiseführer herunterladen, geben Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre WhatsApp-Nummer an und willigen gesondert ein, nützliche Madeira-Tipps per E-Mail und WhatsApp zu erhalten (Art. 6 Abs. 1 lit. a DSGVO). Diese Daten werden über Web3Forms an Pavel gesendet und nur für diese Nachrichten und Antworten auf Ihre Fragen verwendet. Sie können sich jederzeit abmelden und die Einwilligung widerrufen, indem Sie per WhatsApp schreiben oder auf eine E-Mail antworten.",
      "Wenn Sie die Nachricht senden, kann sie Ihren Namen, Ihre Kontaktdaten und freiwillig gemachte Angaben enthalten. Sie wird nur verwendet, um zu antworten, eine Route zu besprechen und eine mögliche Buchung zu prüfen.",
      "Wenn Sie uns wegen einer Route oder einer möglichen Buchung kontaktieren, ist die Verarbeitung erforderlich, um auf Ihre Anfrage hin die Einzelheiten vor einem Vertragsabschluss zu besprechen (Art. 6 Abs. 1 lit. b DSGVO). Werbenachrichten werden nicht ohne gesonderte, freiwillige Einwilligung versendet.",
      "WhatsApp und Telegram sind externe Dienste und verarbeiten Daten nach ihren eigenen Datenschutzrichtlinien. Vor dem Senden einer Nachricht verlassen Sie die Website Madeira Mosaic.",
      "Wenn Sie in den Cookie-Einstellungen zustimmen, erhalten Google Analytics und Google Ads (Google Ireland Limited) Informationen über Ihren Besuch und darüber, dass das Anfrageformular gesendet wurde — ohne Ihren Namen, Ihre Kontaktdaten oder den Nachrichtentext (Art. 6 Abs. 1 lit. a DSGVO). Sie können Ihre Einwilligung jederzeit widerrufen. Mit Analyse-Einwilligung erhält auch Yandex Metrica (Yandex LLC, Russland) Besuchsdaten, Klicks und eine Aufzeichnung der Aktionen auf der Seite; die Übermittlung außerhalb der EU beruht auf Ihrer Einwilligung (Art. 49 Abs. 1 lit. a DSGVO).",
      "Gesprächsdaten werden nur so lange aufbewahrt, wie es für Antwort, Planung oder Buchung nötig ist, und länger nur, wenn geltendes Recht dies verlangt.",
      "Sie können Auskunft, Berichtigung, Löschung oder Einschränkung Ihrer Daten verlangen und gegebenenfalls Ihr Widerspruchsrecht und Ihr Recht auf Datenübertragbarkeit ausüben. Sie können sich außerdem bei der portugiesischen Datenschutzbehörde CNPD beschweren.",
      `Verantwortlicher: Pavel Sergeev, Madeira Mosaic, Madeira, Portugal. Bei Fragen zu personenbezogenen Daten schreiben Sie per WhatsApp an ${CONTACTS.whatsappNumber}.`,
    ],
  },
  fr: {
    title: "Confidentialité",
    intro: "Cet avis décrit comment le site Madeira Mosaic traite réellement les informations.",
    sections: [
      "Le site ne stocke pas les données des formulaires sur son propre serveur. Une copie de la demande remplie (nom, contact, texte) est envoyée par e-mail à Pavel via le service Web3Forms, puis la messagerie choisie s’ouvre ; c’est vous qui décidez d’y envoyer le message.",
      "Si vous téléchargez le guide de Madère, vous indiquez votre nom, votre e-mail et votre numéro WhatsApp et acceptez séparément de recevoir des conseils utiles sur Madère par e-mail et WhatsApp (article 6, paragraphe 1, point a) du RGPD). Ces données sont envoyées à Pavel via Web3Forms et utilisées uniquement pour ces messages et pour répondre à vos questions. Vous pouvez vous désabonner et retirer votre consentement à tout moment en écrivant sur WhatsApp ou en répondant à un e-mail.",
      "Si vous envoyez le message, il peut contenir votre nom, vos coordonnées et les informations que vous fournissez volontairement. Il sert uniquement à vous répondre, à discuter d’un itinéraire et à étudier une éventuelle réservation.",
      "Lorsque vous nous contactez au sujet d’un itinéraire ou d’une réservation, le traitement est nécessaire pour discuter des modalités à votre demande avant la conclusion d’un contrat (article 6, paragraphe 1, point b du RGPD). Aucun message commercial n’est envoyé sans consentement distinct et libre.",
      "WhatsApp et Telegram sont des services externes qui traitent les données selon leurs propres politiques de confidentialité. Vous quittez le site Madeira Mosaic avant d’envoyer un message.",
      "Si vous y consentez dans les réglages des cookies, Google Analytics et Google Ads (Google Ireland Limited) reçoivent des informations sur votre visite et sur l’envoi du formulaire de demande — sans votre nom, vos coordonnées ni le texte du message (article 6, paragraphe 1, point a du RGPD). Vous pouvez retirer votre consentement à tout moment. Avec votre accord pour la mesure d’audience, Yandex Metrica (Yandex LLC, Russie) reçoit aussi les données de visite, les clics et un enregistrement des actions sur la page ; ce transfert hors UE repose sur votre consentement (article 49, paragraphe 1, point a du RGPD).",
      "Les données de conversation ne sont conservées que le temps nécessaire pour répondre, planifier ou organiser une réservation, et plus longtemps uniquement si la loi l’exige.",
      "Vous pouvez demander l’accès, la rectification, l’effacement ou la limitation de vos données et, le cas échéant, exercer vos droits d’opposition et à la portabilité. Vous pouvez aussi déposer une plainte auprès de la CNPD portugaise.",
      `Responsable du traitement : Pavel Sergeev, Madeira Mosaic, Madère, Portugal. Pour toute question sur les données personnelles, écrivez sur WhatsApp au ${CONTACTS.whatsappNumber}.`,
    ],
  },
  be: {
    title: "Канфідэнцыяльнасць",
    intro: "Тут апісана фактычная апрацоўка даных на сайце Madeira Mosaic.",
    sections: [
      "Сайт не захоўвае даныя формаў на ўласным серверы. Копія запоўненай заяўкі (імя, кантакт, тэкст) адпраўляецца Паўлу на email праз сэрвіс Web3Forms, а затым адкрываецца выбраны мэсенджар; адпраўку ў мэсенджар выконваеце вы.",
      "Калі вы спампоўваеце даведнік па Мадэйры, вы ўказваеце імя, email і WhatsApp і асобна згаджаецеся атрымліваць карысныя парады пра Мадэйру па email і ў WhatsApp (артыкул 6(1)(a) GDPR). Гэтыя даныя адпраўляюцца Паўлу праз Web3Forms і выкарыстоўваюцца толькі для гэтых паведамленняў і адказаў на вашы пытанні. Адпісацца і адклікаць згоду можна ў любы момант — напішыце ў WhatsApp або адкажыце на ліст.",
      "Калі вы адпраўляеце паведамленне, яно можа ўтрымліваць ваша імя, кантакт і звесткі, якія вы паведамілі добраахвотна. Яны выкарыстоўваюцца толькі для адказу, абмеркавання маршруту і магчымага браніравання.",
      "Калі вы звяртаецеся наконт маршруту або магчымага браніравання, апрацоўка патрэбна, каб па вашым запыце абмеркаваць умовы да заключэння дамовы (артыкул 6(1)(b) GDPR). Рэкламныя паведамленні без асобнай добраахвотнай згоды не адпраўляюцца.",
      "WhatsApp і Telegram — знешнія сэрвісы, якія апрацоўваюць даныя паводле ўласных палітык прыватнасці. Перад адпраўкай паведамлення вы пакідаеце сайт Madeira Mosaic.",
      "Калі вы далі згоду ў наладах cookies, Google Analytics і Google Ads (Google Ireland Limited) атрымліваюць звесткі пра наведванне і пра тое, што форма заяўкі была адпраўлена, — без вашага імя, кантакту і тэксту паведамлення (артыкул 6(1)(a) GDPR). Згоду можна адклікаць у любы момант. Са згодай на аналітыку звесткі пра наведванне, націсканні і запіс дзеянняў на старонцы атрымлівае таксама Яндекс Метрыка (ТАА «Яндэкс», Расія; перадача па-за ЕС на падставе вашай згоды, артыкул 49(1)(a) GDPR).",
      "Даныя перапіскі захоўваюцца толькі столькі, колькі патрэбна для адказу, узгаднення або браніравання, а даўжэй — толькі калі гэтага патрабуе закон.",
      "Вы можаце запытаць доступ, выпраўленне, выдаленне або абмежаванне апрацоўкі даных, а таксама, калі гэта дастасавальна, скарыстацца правам на пярэчанне і пераноснасць даных. Вы таксама можаце падаць скаргу ў партугальскую CNPD.",
      `Аператар даных: Павел Сяргееў, Madeira Mosaic, Мадэйра, Партугалія. Па пытаннях персанальных даных звяртайцеся праз WhatsApp ${CONTACTS.whatsappNumber}.`,
    ],
  },
  uk: {
    title: "Конфіденційність",
    intro: "Тут описано фактичне поводження з даними на сайті Madeira Mosaic.",
    sections: [
      "Сайт не зберігає дані форм на власному сервері. Копія заповненої заявки (ім’я, контакт, текст) надсилається Павлу на email через сервіс Web3Forms, а потім відкривається вибраний месенджер; надсилання в месенджер виконуєте ви.",
      "Якщо ви завантажуєте путівник по Мадейрі, ви вказуєте ім’я, email і WhatsApp та окремо погоджуєтеся отримувати корисні поради про Мадейру на email і у WhatsApp (стаття 6(1)(a) GDPR). Ці дані надсилаються Павлу через Web3Forms і використовуються лише для цих повідомлень і відповідей на ваші запитання. Відписатися й відкликати згоду можна будь-коли — напишіть у WhatsApp або дайте відповідь на лист.",
      "Якщо ви надсилаєте повідомлення, воно може містити ваше ім’я, контакт і відомості, які ви надали добровільно. Вони використовуються лише для відповіді, обговорення маршруту та можливого бронювання.",
      "Коли ви звертаєтеся щодо маршруту або можливого бронювання, обробка потрібна, щоб на ваш запит обговорити умови до укладення договору (стаття 6(1)(b) GDPR). Рекламні повідомлення без окремої добровільної згоди не надсилаються.",
      "WhatsApp і Telegram є зовнішніми сервісами та обробляють дані за власними політиками конфіденційності. Перед надсиланням повідомлення ви залишаєте сайт Madeira Mosaic.",
      "Якщо ви надали згоду в налаштуваннях cookies, Google Analytics і Google Ads (Google Ireland Limited) отримують відомості про відвідування та про те, що форму заявки було надіслано, — без вашого імені, контакту й тексту повідомлення (стаття 6(1)(a) GDPR). Згоду можна відкликати будь-коли. За згоди на аналітику відомості про відвідування, натискання й запис дій на сторінці отримує також Яндекс Метрика (ТОВ «Яндекс», Росія; передавання поза ЄС на підставі вашої згоди, стаття 49(1)(a) GDPR).",
      "Дані листування зберігаються лише стільки, скільки потрібно для відповіді, погодження або бронювання, а довше — тільки якщо цього вимагає закон.",
      "Ви можете запросити доступ, виправлення, видалення або обмеження обробки даних, а також, коли це застосовно, скористатися правом на заперечення та перенесення даних. Ви також можете подати скаргу до португальської CNPD.",
      `Оператор даних: Павло Сергєєв, Madeira Mosaic, Мадейра, Португалія. Для питань про персональні дані використовуйте WhatsApp ${CONTACTS.whatsappNumber}.`,
    ],
  },
};

const privacyLinks = {
  ru: {
    whatsapp: "Политика конфиденциальности WhatsApp",
    telegram: "Политика конфиденциальности Telegram",
    cnpd: "Подать жалобу в CNPD",
  },
  en: {
    whatsapp: "WhatsApp Privacy Policy",
    telegram: "Telegram Privacy Policy",
    cnpd: "Lodge a complaint with the CNPD",
  },
  de: {
    whatsapp: "Datenschutzrichtlinie von WhatsApp",
    telegram: "Datenschutzrichtlinie von Telegram",
    cnpd: "Beschwerde bei der CNPD einreichen",
  },
  fr: {
    whatsapp: "Politique de confidentialité de WhatsApp",
    telegram: "Politique de confidentialité de Telegram",
    cnpd: "Déposer une plainte auprès de la CNPD",
  },
  be: {
    whatsapp: "Палітыка прыватнасці WhatsApp",
    telegram: "Палітыка прыватнасці Telegram",
    cnpd: "Падаць скаргу ў CNPD",
  },
  uk: {
    whatsapp: "Політика конфіденційності WhatsApp",
    telegram: "Політика конфіденційності Telegram",
    cnpd: "Подати скаргу до CNPD",
  },
} as const;

const cookies = {
  ru: {
    title: "Cookies и локальное хранение",
    intro:
      "Сайт использует необходимое локальное хранение, а аналитику и рекламные инструменты Google — только с вашего согласия.",
    sections: [
      "Сохраняются выбранный язык, решение об уведомлении, а также показ и закрытие подсказок и контактного окна.",
      "Язык, решение об уведомлении и отметка о предыдущем посещении хранятся до очистки данных сайта или смены версии настройки. Отметка о закрытой продающей подсказке действует до 7 дней; счётчик просмотров и отметка автопоказа контактного окна удаляются по окончании сессии браузера.",
      "На время сессии браузера сохраняется источник перехода (например, метки рекламной кампании), чтобы добавить его в ваше сообщение Павлу. Эти данные не передаются третьим лицам, пока вы сами не отправите сообщение.",
      "Сайт подключает Google Tag Manager (Google Ireland Limited) в режиме согласия Consent Mode v2. До вашего выбора аналитические и рекламные cookies не ставятся; Google может получать обезличенные сигналы без cookies для подсчёта посещений.",
      "С согласием на аналитику Google Analytics измеряет просмотры страниц, нажатия кнопок и отправку формы заявки. С согласием на рекламу Google Ads измеряет заявки с рекламы и может использовать данные для подбора аудитории. Cookies Google хранятся до 13 месяцев (_ga, _gcl_au и аналогичные). Яндекс Метрика ставит cookies _ym_uid, _ym_d и подобные, хранятся до 13 месяцев.",
      "Изменить или отозвать согласие можно в любой момент через ссылку «Настройки cookies» внизу сайта.",
    ],
  },
  en: {
    title: "Cookies and local storage",
    intro:
      "The site uses necessary local storage, and Google analytics and advertising tools only with your consent.",
    sections: [
      "It stores your selected language, this notice decision, and whether interface hints and the contact prompt were shown or dismissed.",
      "The language, notice decision and previous-visit marker remain until you clear the site data or the settings version changes. A dismissed sales prompt is remembered for up to 7 days; page-view and contact auto-open markers are removed when the browser session ends.",
      "For the browser session the site keeps the visit source (for example, ad campaign tags) so it can be added to your message to Pavel. It is not shared with third parties unless you send that message yourself.",
      "The site loads Google Tag Manager (Google Ireland Limited) with Consent Mode v2. Before you choose, no analytics or advertising cookies are set; Google may receive cookieless, non-identifying signals to count visits.",
      "With analytics consent, Google Analytics measures page views, button clicks and enquiry form submissions. With advertising consent, Google Ads measures enquiries from ads and may use the data for audience matching. Google cookies (_ga, _gcl_au and similar) are kept for up to 13 months. Yandex Metrica sets _ym_uid, _ym_d and similar cookies, kept for up to 13 months.",
      "You can change or withdraw consent at any time through the Cookie settings link in the footer.",
    ],
  },
  de: {
    title: "Cookies und lokaler Speicher",
    intro:
      "Die Website nutzt notwendigen lokalen Speicher sowie Analyse- und Werbetools von Google nur mit Ihrer Zustimmung.",
    sections: [
      "Sie speichert Ihre gewählte Sprache, Ihre Entscheidung zu diesem Hinweis und ob Oberflächenhinweise und das Kontaktfenster angezeigt oder geschlossen wurden.",
      "Sprache, Hinweisentscheidung und die Markierung des letzten Besuchs bleiben erhalten, bis Sie die Website-Daten löschen oder sich die Version der Einstellungen ändert. Ein geschlossener Verkaufshinweis wird bis zu 7 Tage gespeichert; Markierungen für Seitenaufrufe und das automatische Öffnen des Kontaktfensters werden am Ende der Browsersitzung gelöscht.",
      "Für die Dauer der Browsersitzung speichert die Website die Herkunft des Besuchs (zum Beispiel Kennzeichnungen einer Werbekampagne), damit sie Ihrer Nachricht an Pavel hinzugefügt werden kann. Sie wird nicht an Dritte weitergegeben, außer Sie senden diese Nachricht selbst.",
      "Die Website lädt den Google Tag Manager (Google Ireland Limited) mit Consent Mode v2. Bevor Sie wählen, werden keine Analyse- oder Werbe-Cookies gesetzt; Google kann cookielose, nicht identifizierende Signale zur Zählung von Besuchen erhalten.",
      "Mit Analyse-Einwilligung misst Google Analytics Seitenaufrufe, Klicks auf Schaltflächen und Übermittlungen des Anfrageformulars. Mit Werbe-Einwilligung misst Google Ads Anfragen aus Anzeigen und kann die Daten für den Zielgruppenabgleich nutzen. Google-Cookies (_ga, _gcl_au und ähnliche) werden bis zu 13 Monate gespeichert. Yandex Metrica setzt _ym_uid, _ym_d und ähnliche Cookies, die bis zu 13 Monate gespeichert werden.",
      "Sie können Ihre Einwilligung jederzeit über den Link „Cookie-Einstellungen“ in der Fußzeile ändern oder widerrufen.",
    ],
  },
  fr: {
    title: "Cookies et stockage local",
    intro:
      "Le site utilise le stockage local nécessaire, et les outils de mesure et de publicité de Google uniquement avec votre accord.",
    sections: [
      "Il enregistre votre langue, votre choix concernant cet avis, et si les indications d’interface et la fenêtre de contact ont été affichées ou fermées.",
      "La langue, le choix concernant l’avis et le marqueur de visite précédente restent enregistrés jusqu’à ce que vous effaciez les données du site ou que la version des réglages change. Une suggestion commerciale fermée est mémorisée 7 jours maximum ; les marqueurs de pages vues et d’ouverture automatique du contact sont supprimés à la fin de la session du navigateur.",
      "Pendant la session du navigateur, le site conserve la provenance de la visite (par exemple les balises d’une campagne publicitaire) afin de l’ajouter à votre message à Pavel. Elle n’est pas transmise à des tiers, sauf si vous envoyez vous-même ce message.",
      "Le site charge Google Tag Manager (Google Ireland Limited) avec le mode de consentement v2. Avant votre choix, aucun cookie de mesure ou publicitaire n’est déposé ; Google peut recevoir des signaux sans cookie et non identifiants pour compter les visites.",
      "Avec votre accord pour la mesure d’audience, Google Analytics mesure les pages vues, les clics sur les boutons et les envois du formulaire de demande. Avec votre accord pour la publicité, Google Ads mesure les demandes issues des annonces et peut utiliser les données pour le ciblage d’audience. Les cookies Google (_ga, _gcl_au et similaires) sont conservés jusqu’à 13 mois. Yandex Metrica dépose les cookies _ym_uid, _ym_d et similaires, conservés jusqu’à 13 mois.",
      "Vous pouvez modifier ou retirer votre consentement à tout moment via le lien « Réglages des cookies » en bas de page.",
    ],
  },
  be: {
    title: "Cookies і лакальнае захоўванне",
    intro:
      "Сайт выкарыстоўвае неабходнае лакальнае захоўванне, а аналітыку і рэкламныя інструменты Google — толькі з вашай згоды.",
    sections: [
      "Захоўваюцца выбраная мова, рашэнне пра паведамленне, а таксама паказ і закрыццё падказак і кантактнага акна.",
      "Мова, рашэнне пра паведамленне і адзнака папярэдняга наведвання захоўваюцца да ачысткі даных сайта або змены версіі налад. Адзнака пра закрытую падказку продажу дзейнічае да 7 дзён; лічыльнік праглядаў і адзнака аўтапаказу кантактнага акна выдаляюцца пасля завяршэння сесіі браўзера.",
      "На час сесіі браўзера захоўваецца крыніца пераходу (напрыклад, меткі рэкламнай кампаніі), каб дадаць яе ў ваша паведамленне Паўлу. Гэтыя даныя не перадаюцца трэцім асобам, пакуль вы самі не адправіце паведамленне.",
      "Сайт падключае Google Tag Manager (Google Ireland Limited) у рэжыме згоды Consent Mode v2. Да вашага выбару аналітычныя і рэкламныя cookies не ставяцца; Google можа атрымліваць абязлічаныя сігналы без cookies для падліку наведванняў.",
      "Са згодай на аналітыку Google Analytics вымярае прагляды старонак, націсканні кнопак і адпраўку формы заяўкі. Са згодай на рэкламу Google Ads вымярае заяўкі з рэкламы і можа выкарыстоўваць даныя для падбору аўдыторыі. Cookies Google захоўваюцца да 13 месяцаў (_ga, _gcl_au і падобныя). Яндекс Метрыка ставіць cookies _ym_uid, _ym_d і падобныя, захоўваюцца да 13 месяцаў.",
      "Змяніць або адклікаць згоду можна ў любы момант праз спасылку «Налады cookies» унізе сайта.",
    ],
  },
  uk: {
    title: "Cookies і локальне зберігання",
    intro:
      "Сайт використовує необхідне локальне зберігання, а аналітику й рекламні інструменти Google — лише за вашою згодою.",
    sections: [
      "Зберігаються вибрана мова, рішення щодо повідомлення, а також показ і закриття підказок та контактного вікна.",
      "Мова, рішення щодо повідомлення та позначка попереднього відвідування зберігаються до очищення даних сайту або зміни версії налаштувань. Позначка про закриту підказку продажу діє до 7 днів; лічильник переглядів і позначка автопоказу контактного вікна видаляються після завершення сесії браузера.",
      "На час сесії браузера зберігається джерело переходу (наприклад, мітки рекламної кампанії), щоб додати його до вашого повідомлення Павлу. Ці дані не передаються третім особам, доки ви самі не надішлете повідомлення.",
      "Сайт підключає Google Tag Manager (Google Ireland Limited) у режимі згоди Consent Mode v2. До вашого вибору аналітичні та рекламні cookies не встановлюються; Google може отримувати знеособлені сигнали без cookies для підрахунку відвідувань.",
      "За згоди на аналітику Google Analytics вимірює перегляди сторінок, натискання кнопок і надсилання форми заявки. За згоди на рекламу Google Ads вимірює заявки з реклами та може використовувати дані для підбору аудиторії. Cookies Google зберігаються до 13 місяців (_ga, _gcl_au та подібні). Яндекс Метрика ставить cookies _ym_uid, _ym_d та подібні, зберігаються до 13 місяців.",
      "Змінити або відкликати згоду можна будь-коли через посилання «Налаштування cookies» внизу сайту.",
    ],
  },
};

export function LegalPage({ kind }: { kind: "privacy" | "cookies" }) {
  const { lang } = useLang();
  const t = (kind === "privacy" ? privacy : cookies)[lang];
  const links = privacyLinks[lang];
  return (
    <>
      <SiteHeader from={`${kind}_header`} />
      <main className="min-h-[70vh] bg-background px-4 py-12 sm:px-6 sm:py-20">
        <article className="mx-auto max-w-3xl">
          <Link to="/" search={{ lang }} className="text-sm font-bold text-mosaic-ocean">
            ← Madeira Mosaic
          </Link>
          <h1 className="mt-6 break-words font-display text-3xl font-extrabold text-mosaic-deep sm:text-4xl">
            {t.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">{t.intro}</p>
          <div className="mt-8 space-y-5">
            {t.sections.map((section) => (
              <p key={section} className="leading-7 text-foreground/80">
                {section}
              </p>
            ))}
          </div>
          {kind === "privacy" ? (
            <ul className="mt-8 grid gap-3 text-sm font-bold text-mosaic-ocean">
              <li>
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {links.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href="https://telegram.org/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {links.telegram}
                </a>
              </li>
              <li>
                <a
                  href="https://www.cnpd.pt/cidadaos/participacoes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {links.cnpd}
                </a>
              </li>
            </ul>
          ) : null}
        </article>
      </main>
    </>
  );
}
