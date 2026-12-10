import { Church, ChevronRight, Clock3, Users, MapPin, MessageCircle } from "lucide-react";
import { churchCopy, churchesForTour, churchLabel } from "@/lib/tour-churches";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useLang, type Lang } from "@/lib/i18n/lang";
import { imageCredits, type ImageId } from "@/lib/image-credits";
import { mosaicContent } from "@/lib/mosaic-content";
import type { SalesTour } from "@/lib/sales";
import { salesCopy } from "@/lib/sales-copy";
import { salesDescriptions } from "@/lib/sales-descriptions";
import { salesEditorialRu } from "@/lib/sales-editorial";
import { salesEditorialEn } from "@/lib/sales-editorial-en";
import { getTourPageSlug } from "@/lib/tour-pages";
import { publicTourParagraphs, tourExtrasNote } from "@/lib/tour-pricing";
import { TourPrice } from "@/components/TourPrice";
import { trailFeeNote } from "@/lib/trail-fees";
import { generatedTourCovers } from "@/lib/generated-tour-covers";
import photoTourCover from "@/assets/sales/31-photo-tour-madeira-textless-v1.webp";

export const featuredTourIds = ["sunrise", "family-west", "funchal", "fanal"] as const;
export const discussRoute: Record<Lang, string> = {
  ru: "Обсудить маршрут",
  en: "Discuss this route",
  de: "Diese Route besprechen",
  fr: "Discuter de cet itinéraire",
  be: "Абмеркаваць маршрут",
  uk: "Обговорити маршрут",
};
export const helpChooseRoute: Record<Lang, string> = {
  ru: "Нужна помощь с выбором маршрута",
  en: "I need help choosing a route",
  de: "Ich brauche Hilfe bei der Routenwahl",
  fr: "J’ai besoin d’aide pour choisir un itinéraire",
  be: "Патрэбна дапамога з выбарам маршруту",
  uk: "Потрібна допомога з вибором маршруту",
};

export function SalesTourCard({
  tour,
  onDetails,
  onDiscuss,
}: {
  tour: SalesTour;
  onDetails: () => void;
  onDiscuss: (title: string) => void;
}) {
  const { lang } = useLang();
  const t = mosaicContent[lang];
  const pageSlug = getTourPageSlug(tour.id);
  return (
    <article
      data-tour={tour.id}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card"
    >
      <TourArt tour={tour} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-extrabold leading-snug text-mosaic-deep">
          {tourTitle(tour, lang)}
        </h3>
        <p className="mt-3 text-sm leading-6 text-foreground">
          {lang === "ru"
            ? salesEditorialRu[tour.id]?.short
            : lang === "en"
              ? salesEditorialEn[tour.id]?.short
              : (salesDescriptions[tour.id]?.[lang] ?? newTourSummary[tour.id]?.[lang])}
        </p>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-mosaic-roof" />
          {tour.route[lang]}
        </p>
        <p
          data-tour-church
          className="mt-2 flex items-start gap-2 text-sm leading-6 text-mosaic-deep"
        >
          <Church className="mt-1 h-4 w-4 shrink-0 text-mosaic-roof" aria-hidden="true" />
          <span>
            <span className="font-bold">{churchCopy.label[lang]}:</span>{" "}
            {churchesForTour(tour.id)
              .map((church) => churchLabel(church, lang))
              .join(" · ")}
          </span>
        </p>
        <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-4 text-sm font-bold">
          <span className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-mosaic-ocean" />
            {tourDuration(tour, lang)}
          </span>
          <span className="flex items-center gap-2">
            <Users className="h-4 w-4 text-mosaic-leaf" />
            {salesCopy.guests[lang]}
          </span>
        </div>
        <strong className="mt-4 text-lg text-mosaic-deep">
          <TourPrice id={tour.id} lang={lang} />
        </strong>
        <p data-tour-extras className="mt-1 text-xs leading-5 text-muted-foreground">
          {tourExtrasNote[lang]}
        </p>
        {trailFeeNote(tour.id, lang) && (
          <p data-trail-fee className="mt-2 text-xs font-semibold leading-5 text-mosaic-deep">
            {trailFeeNote(tour.id, lang)}
          </p>
        )}
        <p data-child-seat className="mt-3 text-sm font-bold leading-6 text-mosaic-leaf">
          {salesCopy.childSeat[lang]}
        </p>
        {cruiseNotes[tour.id] && (
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {cruiseNotes[tour.id]?.[lang]}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {pageSlug ? (
            <Button asChild variant="outline">
              <a href={`/tours/${pageSlug}?lang=${lang}`}>
                {t.details}
                <ChevronRight />
              </a>
            </Button>
          ) : (
            <Button variant="outline" onClick={onDetails}>
              {t.details}
              <ChevronRight />
            </Button>
          )}
          <Button
            className="bg-mosaic-deep hover:bg-mosaic-ocean"
            onClick={() => onDiscuss(tourTitle(tour, lang))}
          >
            {discussRoute[lang]}
            <MessageCircle />
          </Button>
        </div>
      </div>
    </article>
  );
}

export function TourDetailsDialog({
  tour,
  onClose,
  onDiscuss,
}: {
  tour: SalesTour | null;
  onClose: () => void;
  onDiscuss: (title: string) => void;
}) {
  const { lang } = useLang();
  const full = tour
    ? lang === "ru"
      ? (salesEditorialRu[tour.id]?.full ?? "")
      : firstPersonDetail(tour, lang)
    : "";
  return (
    <Dialog
      open={tour !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto">
        {tour && (
          <>
            <DialogTitle className="pr-6 font-display text-2xl font-extrabold text-mosaic-deep">
              {tourTitle(tour, lang)}
            </DialogTitle>
            <DialogDescription>
              {lang === "ru"
                ? "Мой маршрут для вашей небольшой компании"
                : "Your private Madeira day"}
            </DialogDescription>
            <div data-full-tour-copy className="space-y-5 leading-7 text-foreground">
              {publicTourParagraphs(full, lang).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <p data-child-seat className="font-bold leading-6 text-mosaic-leaf">
              {salesCopy.childSeat[lang]}
            </p>
            <p className="text-sm leading-6 text-muted-foreground">{transportNote[lang]}</p>
            <p className="font-bold">
              {tourDuration(tour, lang)} · <TourPrice id={tour.id} lang={lang} />
            </p>
            <p className="text-sm leading-6 text-muted-foreground">{tourExtrasNote[lang]}</p>
            {trailFeeNote(tour.id, lang) && (
              <p data-trail-fee className="text-sm font-semibold leading-6 text-mosaic-deep">
                {trailFeeNote(tour.id, lang)}
              </p>
            )}
            <p className="text-sm leading-6">{salesCopy.checks[lang]}</p>
            <Button
              onClick={() => onDiscuss(tourTitle(tour, lang))}
              className="h-auto min-h-10 whitespace-normal bg-mosaic-deep hover:bg-mosaic-ocean"
            >
              {lang === "ru" ? "Обсудить эту поездку со мной" : discussRoute[lang]}
              <MessageCircle />
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

const neutralPhotos: Record<string, ImageId> = {
  sunrise: "pico-arieiro",
  balcoes: "balcoes",
  "family-west": "porto-moniz",
  "east-north": "sao-lourenco",
  funchal: "santa-catarina-exterior",
  "rum-surf": "engenhos",
  "screen-free": "levada",
  wine: "vineyard",
  food: "food",
  curral: "pico-arieiro",
  fanal: "fanal",
  camara: "camara-de-lobos",
  blandys: "blandys-wine-lodge",
  "cruise-one": "cabo-girao",
  "cruise-two": "porto-moniz",
  "photo-tour": "sao-lourenco",
  "levada-25-fontes": "levada",
  "pico-ruivo": "pico-arieiro",
  "caldeirao-verde": "balcoes",
  "whole-island": "home-coast",
  "christmas-lights": "fireworks",
};
const photoTourArtCopy: Record<
  Lang,
  { badge: string; title: string; places: string; alt: string }
> = {
  ru: {
    badge: "ФОТОМАРШРУТ",
    title: "Фотосессия на Мадейре",
    places: "Океан · горы · лес",
    alt: "Иллюстрация фотосессии на океанской смотровой Мадейры",
  },
  en: {
    badge: "PHOTO TOUR",
    title: "Madeira photo tour",
    places: "Ocean · mountains · forest",
    alt: "Illustration of a photo session at a Madeira Atlantic viewpoint",
  },
  de: {
    badge: "FOTOTOUR",
    title: "Fototour auf Madeira",
    places: "Ozean · Berge · Wald",
    alt: "Illustration eines Fotoshootings an einem Atlantik-Aussichtspunkt auf Madeira",
  },
  fr: {
    badge: "SORTIE PHOTO",
    title: "Sortie photo à Madère",
    places: "Océan · montagnes · forêt",
    alt: "Illustration d’une séance photo sur un belvédère de l’Atlantique à Madère",
  },
  be: {
    badge: "ФОТАМАРШРУТ",
    title: "Фотасесія на Мадэйры",
    places: "Акіян · горы · лес",
    alt: "Ілюстрацыя фотасесіі на акіянскай агляднай пляцоўцы Мадэйры",
  },
  uk: {
    badge: "ФОТОМАРШРУТ",
    title: "Фотосесія на Мадейрі",
    places: "Океан · гори · ліс",
    alt: "Ілюстрація фотосесії на океанському оглядовому майданчику Мадейри",
  },
};
export const introductionTitle = {
  ru: "Давайте знакомиться — меня зовут Павел",
  en: "Let’s meet — I’m Pavel",
  de: "Darf ich mich vorstellen — ich bin Pavel",
  fr: "Faisons connaissance — je m’appelle Pavel",
  be: "Давайце знаёміцца — мяне завуць Павел",
  uk: "Познайоммося — мене звати Павло",
};
export const introduction = {
  en: "Hi, I’m Pavel Sergeev. I have lived on Madeira for over 4 years — in Machico, on the east of the island, with my wife and son. On free days we walk the levadas, climb Pico do Facho above the town and look for places that are beautiful in any weather.\n\nAt first I drove my friends around the island. Now I host paid tours too — and show guests Madeira the way I would show it to friends.\n\nFor over 10 years I have organised trips around Europe and Cyprus: Greece, France, Italy, Portugal. Before that I did competitive orienteering. That experience helps me read a route, match your pace and have a backup ready if the mountains are in cloud.\n\nFor over 12 years I have worked with people in hiring and interviews, so I listen and don’t push a programme: if you want quiet, it’s quiet; if you want to try poncha in Câmara de Lobos, we stop.\n\nI speak Russian, Belarusian, English, French and Portuguese, and understand Ukrainian. Tell me whether you prefer mountains, ocean, forest, old towns or wine, and I’ll help you choose a day that feels right.",
  de: "Hallo, ich bin Pavel Sergeev. Seit über 4 Jahren lebe ich auf Madeira — in Machico im Osten der Insel, mit meiner Frau und meinem Sohn. An freien Tagen wandern wir an den Levadas, steigen auf den Pico do Facho über der Stadt und suchen Orte, die bei jedem Wetter schön sind.\n\nAnfangs habe ich Freunde über die Insel gefahren. Heute führe ich auch Gäste — und zeige ihnen Madeira so, wie ich es Freunden zeigen würde.\n\nSeit über 10 Jahren organisiere ich Reisen durch Europa und nach Zypern: Griechenland, Frankreich, Italien, Portugal. Davor war ich Orientierungsläufer im Wettkampf. Diese Erfahrung hilft mir, eine Route zu lesen, Ihr Tempo zu treffen und eine Alternative bereitzuhalten, wenn die Berge in Wolken liegen.\n\nSeit über 12 Jahren arbeite ich mit Menschen in Personalauswahl und Bewerbungsgesprächen. Deshalb höre ich zu und dränge kein Programm auf: Wenn Sie Ruhe möchten, wird es ruhig; wenn Sie Poncha in Câmara de Lobos probieren möchten, halten wir an.\n\nIch spreche Russisch, Belarussisch, Englisch, Französisch und Portugiesisch und verstehe Ukrainisch. Deutschsprachige Gäste begleite ich auf Englisch. Sagen Sie mir, ob Sie Berge, Ozean, Wald, alte Städte oder Wein bevorzugen, und ich helfe Ihnen, den passenden Tag zu wählen.",
  fr: "Bonjour, je suis Pavel Sergeev. Je vis à Madère depuis plus de 4 ans — à Machico, à l’est de l’île, avec ma femme et mon fils. Les jours de repos, nous marchons le long des levadas, montons au Pico do Facho au-dessus de la ville et cherchons des lieux beaux par tous les temps.\n\nAu début, je faisais découvrir l’île à mes amis. Aujourd’hui, j’accueille aussi des voyageurs — et je leur montre Madère comme je la montrerais à des amis.\n\nDepuis plus de 10 ans, j’organise des voyages en Europe et à Chypre : Grèce, France, Italie, Portugal. Avant cela, je pratiquais la course d’orientation en compétition. Cette expérience m’aide à lire un itinéraire, à suivre votre rythme et à prévoir une solution de repli si les montagnes sont dans les nuages.\n\nDepuis plus de 12 ans, je travaille avec les gens dans le recrutement et les entretiens : j’écoute et je n’impose pas de programme. Si vous voulez du calme, ce sera calme ; si vous voulez goûter la poncha à Câmara de Lobos, on s’arrête.\n\nJe parle anglais, russe, biélorusse et portugais, je comprends l’ukrainien et je me débrouille en français. L’excursion se déroule en anglais. Dites-moi si vous préférez la montagne, l’océan, la forêt, les vieilles villes ou le vin, et je vous aiderai à choisir la journée qui vous convient.",
  be: "Прывітанне, мяне завуць Павел Сяргееў. Больш за 4 гады я жыву на Мадэйры — у Машыку, на ўсходзе выспы, разам з жонкай і сынам. У вольныя дні мы ходзім па левадах, падымаемся на Піку-ду-Фашу над горадам і шукаем месцы, прыгожыя ў любое надвор’е.\n\nСпачатку я вазіў па востраве сваіх сяброў. Цяпер праводжу экскурсіі і для гасцей — і паказваю Мадэйру так, як паказаў бы сябрам.\n\nБольш за 10 гадоў я арганізоўваю паездкі па Еўропе і Кіпры: Грэцыя, Францыя, Італія, Партугалія. А да гэтага прафесійна займаўся спартыўным арыентаваннем. Гэта дапамагае чытаць маршрут, улічваць ваш тэмп і мець запасны варыянт, калі горы ў тумане.\n\nБольш за 12 гадоў я працую з людзьмі — у найме і на сумоўях. Таму ўмею слухаць і не навязваю праграму: хочаце цішыні — будзе цішыня, хочаце паспрабаваць поншу ў Камара-дэ-Лобуш — заедзем.\n\nЯ размаўляю па-руску, па-беларуску, па-англійску, па-французску і па-партугальску, разумею ўкраінскую. Раскажыце, што вам бліжэй: горы, акіян, лес, старыя гарады ці віно. Я дапамагу выбраць ваш дзень на востраве.",
  uk: "Привіт, мене звати Павло Сергєєв. Понад 4 роки я живу на Мадейрі — у Машику, на сході острова, разом із дружиною та сином. У вільні дні ми гуляємо левадами, піднімаємося на Піку-ду-Фашу над містом і шукаємо місця, гарні за будь-якої погоди.\n\nСпочатку я возив островом своїх друзів. Тепер проводжу екскурсії й для гостей — і показую Мадейру так, як показав би друзям.\n\nПонад 10 років я організовую поїздки Європою та Кіпром: Греція, Франція, Італія, Португалія. А до цього професійно займався спортивним орієнтуванням. Це допомагає читати маршрут, враховувати ваш темп і мати запасний варіант, якщо гори в тумані.\n\nПонад 12 років я працюю з людьми — у наймі та на співбесідах. Тому вмію слухати й не нав’язую програму: хочете тиші — буде тиша, хочете скуштувати поншу в Камара-ді-Лобуш — заїдемо.\n\nЯ розмовляю російською, білоруською, англійською, французькою та португальською, розумію українську. Розкажіть, що вам ближче: гори, океан, ліс, старі міста чи вино. Я допоможу обрати ваш день на острові.",
};
export const transportNote = {
  ru: "Для камерной поездки до четырёх гостей я приглашаю вас в мой небесно-голубой Volkswagen T-Cross.",
  en: "For a private outing of up to four guests, I invite you to travel in my sky-blue Volkswagen T-Cross.",
  de: "Für eine private Tour mit bis zu vier Gästen lade ich Sie in meinen himmelblauen Volkswagen T-Cross ein.",
  fr: "Pour une sortie privée jusqu’à quatre personnes, je vous accueille dans mon Volkswagen T-Cross bleu ciel.",
  be: "Для камернай паездкі да чатырох гасцей я запрашаю вас у мой нябесна-блакітны Volkswagen T-Cross.",
  uk: "Для камерної поїздки до чотирьох гостей я запрошую вас у свій небесно-блакитний Volkswagen T-Cross.",
};
const photographerSupport = {
  ru: "Я подберу маршрут, а при желании помогу найти профессионального фотографа под ваш стиль и настроение.",
  en: "I’ll plan the route and, if you wish, help you find a professional photographer to suit your style and mood.",
  de: "Ich plane die Route und helfe Ihnen auf Wunsch, eine professionelle Fotografin oder einen Fotografen passend zu Ihrem Stil und Ihrer Stimmung zu finden.",
  fr: "Je prépare l’itinéraire et, si vous le souhaitez, je vous aide à trouver un photographe professionnel adapté à votre style et à vos envies.",
  be: "Я складу маршрут і пры жаданні дапамагу знайсці прафесійнага фатографа пад ваш стыль і настрой.",
  uk: "Я складу маршрут і за бажання допоможу знайти професійного фотографа під ваш стиль і настрій.",
};
const newTourSummary: Record<string, Record<Lang, string>> = {
  "cruise-one": {
    ru: "",
    en: "I plan a realistic route through Câmara de Lobos, Cabo Girão and Eira do Serrado around your ship’s hours, with a return buffer.",
    de: "Ich plane eine realistische Route über Câmara de Lobos, Cabo Girão und Eira do Serrado passend zu den Liegezeiten Ihres Schiffs, mit Zeitpuffer für die Rückkehr.",
    fr: "Je prévois un itinéraire réaliste par Câmara de Lobos, Cabo Girão et Eira do Serrado selon les horaires de votre navire, avec une marge pour le retour.",
    be: "Я складу маршрут праз Câmara de Lobos, Cabo Girão і Eira do Serrado паводле раскладу судна, з запасам на вяртанне.",
    uk: "Я складу маршрут через Câmara de Lobos, Cabo Girão та Eira do Serrado за розкладом судна, із запасом на повернення.",
  },
  "cruise-two": {
    ru: "",
    en: "I’ll show you Porto Moniz and Seixal in the west, then São Lourenço, Machico and Porto da Cruz in the east, with both days planned around your ship.",
    de: "Ich zeige Ihnen Porto Moniz und Seixal im Westen, dann São Lourenço, Machico und Porto da Cruz im Osten — beide Tage abgestimmt auf Ihr Schiff.",
    fr: "Je vous montre Porto Moniz et Seixal à l’ouest, puis São Lourenço, Machico et Porto da Cruz à l’est, les deux journées étant organisées autour de votre navire.",
    be: "Я пакажу вам Porto Moniz і Seixal на захадзе, затым São Lourenço, Machico і Porto da Cruz на ўсходзе, з планам абодвух дзён паводле вашага судна.",
    uk: "Я покажу вам Porto Moniz і Seixal на заході, потім São Lourenço, Machico та Porto da Cruz на сході, спланувавши обидва дні за вашим судном.",
  },
  "photo-tour": {
    ru: "",
    en: photographerSupport.en,
    de: photographerSupport.de,
    fr: photographerSupport.fr,
    be: photographerSupport.be,
    uk: photographerSupport.uk,
  },
};
export function tourTitle(tour: SalesTour, lang: Lang) {
  return lang === "ru"
    ? (salesEditorialRu[tour.id]?.title ?? tour.title.ru)
    : lang === "en"
      ? (salesEditorialEn[tour.id]?.title ?? tour.title.en)
      : tour.title[lang];
}
function tourDuration(tour: SalesTour, lang: Lang) {
  if (tour.id === "cruise-one")
    return {
      ru: "5–8 часов",
      en: "5–8 hours",
      de: "5–8 Stunden",
      fr: "5 à 8 heures",
      be: "5–8 гадзін",
      uk: "5–8 годин",
    }[lang];
  return tour.id === "cruise-two"
    ? {
        ru: "2 дня по 7 часов",
        en: "2 days × 7 hours",
        de: "2 Tage × 7 Stunden",
        fr: "2 jours × 7 heures",
        be: "2 дні па 7 гадзін",
        uk: "2 дні по 7 годин",
      }[lang]
    : `${tour.hours} ${salesCopy.hours[lang]}`;
}
const cruiseNotes: Record<string, Record<Lang, string>> = {
  "cruise-one": {
    ru: "Павел построит день по времени стоянки лайнера и заложит запас на возвращение.",
    en: "Pavel will plan the day around your ship and build in a comfortable return-time buffer.",
    de: "Pavel plant den Tag rund um Ihr Schiff und hält einen bequemen Zeitpuffer für die Rückkehr ein.",
    fr: "Pavel organise la journée autour de votre navire et prévoit une marge confortable pour le retour.",
    be: "Павел складзе дзень паводле стаянкі лайнера і закладзе запас часу на вяртанне.",
    uk: "Павло спланує день за стоянкою лайнера й закладе запас часу на повернення.",
  },
  "cruise-two": {
    ru: "Павел согласует оба дня по расписанию судна и заложит запас времени на возвращение.",
    en: "Pavel will plan both days around your ship and build in a comfortable return-time buffer.",
    de: "Pavel plant beide Tage rund um Ihr Schiff und hält einen bequemen Zeitpuffer für die Rückkehr ein.",
    fr: "Pavel organise les deux journées autour de votre navire et prévoit une marge confortable pour le retour.",
    be: "Павел складзе абодва дні паводле раскладу судна і закладзе запас часу на вяртанне.",
    uk: "Павло спланує обидва дні за розкладом судна й закладе запас часу на повернення.",
  },
};
function firstPersonDetail(tour: SalesTour, lang: Lang) {
  if (lang === "en") return salesEditorialEn[tour.id]?.full ?? "";
  return [
    {
      en: "",
      de: "",
      fr: "",
      be: "Я падрыхтую гэтую паездку з улікам таго, што вы хочаце ўбачыць.",
      uk: "Я підготую цю поїздку з урахуванням того, що ви хочете побачити.",
      ru: "",
    }[lang],
    salesDescriptions[tour.id]?.[lang] ?? newTourSummary[tour.id]?.[lang],
    salesCopy.checks[lang],
    tour.id === "photo-tour" ? photographerSupport[lang] : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
function PhotoTourArt({ lang }: { lang: Lang }) {
  const copy = photoTourArtCopy[lang];
  return (
    <div className="relative isolate aspect-[4/5] w-full overflow-hidden bg-mosaic-deep">
      <img
        src={photoTourCover}
        alt={copy.alt}
        width={960}
        height={1200}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-mosaic-deep/95 via-mosaic-deep/15 to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute left-4 top-4 rounded-full border border-white/30 bg-mosaic-deep/75 px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-white backdrop-blur-sm sm:left-5 sm:top-5"
      >
        {copy.badge}
      </span>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <p className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
          {copy.title}
        </p>
        <p className="mt-2 text-sm font-bold text-white/85">{copy.places}</p>
      </div>
    </div>
  );
}
function TourArt({ tour }: { tour: SalesTour }) {
  const { lang } = useLang();
  const photo = imageCredits[neutralPhotos[tour.id] ?? "home-coast"];
  if (tour.id === "photo-tour") return <PhotoTourArt lang={lang} />;
  const generatedCover = generatedTourCovers[tour.id];
  if (generatedCover)
    return (
      <div className="relative isolate aspect-[4/5] w-full overflow-hidden bg-mosaic-deep">
        <img
          src={generatedCover.src}
          alt={generatedCover.alt[lang]}
          width={960}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-mosaic-deep/95 via-mosaic-deep/10 to-transparent"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <p className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
            {tourTitle(tour, lang)}
          </p>
          <p className="mt-2 text-sm font-bold text-white/85">{tour.route[lang]}</p>
        </div>
      </div>
    );
  return (
    <img
      src={photo.src}
      alt={photo.alt[lang]}
      width={768}
      height={960}
      loading="lazy"
      className="aspect-[4/5] w-full object-cover"
    />
  );
}
