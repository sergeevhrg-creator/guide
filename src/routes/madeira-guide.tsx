import { createFileRoute, Link } from "@tanstack/react-router";
import { articles, articlesHeading } from "@/lib/articles";
import { imageCredits } from "@/lib/image-credits";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ExternalLink,
  Image,
  MapPin,
  PhoneCall,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MosaicLogo } from "@/components/MosaicLogo";
import { MosaicCta } from "@/components/MosaicCta";
import { LocationPhotoSlot } from "@/components/LocationPhotoSlot";
import { PhotoCreditsLink } from "@/components/PhotoCreditsLink";
import { LanguageSwitcher, useLang } from "@/lib/i18n/lang";
import { mosaicContent } from "@/lib/mosaic-content";
import { guideTabs, type GuideCard } from "@/lib/guide-content";

import { isIndexableGuideCategory } from "@/lib/guide-categories";
import { localizedSeoLinks, titleWithBrand, validateLangSearch } from "@/lib/seo";
import { SalesInquiryForm } from "@/components/SalesInquiryForm";

const pageStrings = {
  en: {
    badge: "Reference guide",
    title: "The Madeira guide: a full reference catalog",
    intro:
      "Beaches, mountains, levadas, food, festivals, practical logistics and emergency information — organised into browsable tabs so you can find what matters to you right now.",
    formTitle: "Ask about the guide",
    formQuestion: "Which guide section or island question matters to you right now?",
    back: "Back to home",
    healthTitle: "112 — Emergency",
    healthBody:
      "For any life-threatening or urgent situation in Madeira, call 112 immediately. This number connects to ambulance, fire and police services.",
    scheduledNote:
      "The contacts below are for scheduled, non-emergency care only — never use them instead of 112 in an emergency.",
    more: "Details",
    expect: "What to expect",
    fit: "Who it suits",
    practical: "Practical notes",
    source: "Official source",
    checked: "Checked",
    openSection: "Open this guide section",
  },
  de: {
    badge: "Nachschlagewerk",
    title: "Der Madeira-Reiseführer: ein vollständiger Katalog",
    intro:
      "Strände, Berge, Levadas, Essen, Feste, praktische Logistik und Notfallinformationen — in Registerkarten geordnet, damit Sie finden, was Ihnen gerade wichtig ist.",
    formTitle: "Frage zum Reiseführer",
    formQuestion:
      "Welcher Teil des Reiseführers oder welche Frage zur Insel ist Ihnen gerade wichtig?",
    back: "Zurück zur Startseite",
    healthTitle: "112 — Notruf",
    healthBody:
      "In jeder lebensbedrohlichen oder dringenden Situation auf Madeira rufen Sie sofort die 112 an. Diese Nummer verbindet mit Rettungsdienst, Feuerwehr und Polizei.",
    scheduledNote:
      "Die Kontakte unten sind nur für geplante, nicht dringende Behandlungen — nutzen Sie sie im Notfall nie statt der 112.",
    more: "Details",
    expect: "Was Sie erwartet",
    fit: "Für wen es passt",
    practical: "Praktische Hinweise",
    source: "Offizielle Quelle",
    checked: "Geprüft",
    openSection: "Diesen Abschnitt öffnen",
  },
  fr: {
    badge: "Guide de référence",
    title: "Le guide de Madère : un catalogue complet",
    intro:
      "Plages, montagnes, levadas, cuisine, fêtes, logistique pratique et informations d’urgence — classés en onglets pour trouver ce qui compte pour vous en ce moment.",
    formTitle: "Une question sur le guide",
    formQuestion:
      "Quelle partie du guide ou quelle question sur l’île vous intéresse en ce moment ?",
    back: "Retour à l’accueil",
    healthTitle: "112 — Urgences",
    healthBody:
      "En cas de situation urgente ou de danger de mort à Madère, appelez immédiatement le 112. Ce numéro joint les ambulances, les pompiers et la police.",
    scheduledNote:
      "Les contacts ci-dessous concernent uniquement les soins programmés, non urgents — ne les utilisez jamais à la place du 112 en cas d’urgence.",
    more: "Détails",
    expect: "À quoi s’attendre",
    fit: "Pour qui",
    practical: "Infos pratiques",
    source: "Source officielle",
    checked: "Vérifié",
    openSection: "Ouvrir cette section du guide",
  },
  be: {
    badge: "Даведнік",
    title: "Гід па Мадэйры: поўны даведачны каталог",
    intro:
      "Пляжы, горы, левады, ежа, фестывалі, практычная лагістыка і надзвычайная інфармацыя — арганізавана ва ўкладкі, каб вы маглі знайсці тое, што важна менавіта зараз.",
    formTitle: "Спытаць пра гід",
    formQuestion: "Які раздзел гіда ці пытанне па востраве для вас зараз актуальны?",
    back: "Вярнуцца на галоўную",
    healthTitle: "112 — Экстранная дапамога",
    healthBody:
      "У любой сітуацыі, якая пагражае жыццю, або тэрміновай сітуацыі на Мадэйры неадкладна тэлефануйце 112. Гэты нумар звязвае з хуткай дапамогай, пажарнай і паліцыяй.",
    scheduledNote:
      "Кантакты ніжэй прызначаны толькі для запланаванай, неэкстранай дапамогі — ніколі не выкарыстоўвайце іх замест 112 у надзвычайнай сітуацыі.",
    more: "Падрабязна",
    expect: "Што вы атрымаеце",
    fit: "Каму падыходзіць",
    practical: "Практычныя звесткі",
    source: "Афіцыйная крыніца",
    checked: "Праверана",
    openSection: "Адкрыць гэты раздзел гіда",
  },
  uk: {
    badge: "Довідник",
    title: "Гід по Мадейрі: повний довідковий каталог",
    intro:
      "Пляжі, гори, левади, їжа, фестивалі, практична логістика та екстрена інформація — організовано у вкладки, щоб ви могли знайти те, що важливо саме зараз.",
    formTitle: "Запитати про гід",
    formQuestion: "Який розділ гіда чи питання про острів для вас зараз актуальне?",
    back: "Повернутися на головну",
    healthTitle: "112 — Екстрена допомога",
    healthBody:
      "У будь-якій ситуації, що загрожує життю, або терміновій ситуації на Мадейрі негайно телефонуйте 112. Цей номер з'єднує зі швидкою допомогою, пожежною та поліцією.",
    scheduledNote:
      "Контакти нижче призначені лише для запланованої, неекстреної допомоги — ніколи не використовуйте їх замість 112 в екстреній ситуації.",
    more: "Докладніше",
    expect: "Що ви отримаєте",
    fit: "Кому підходить",
    practical: "Практичні відомості",
    source: "Офіційне джерело",
    checked: "Перевірено",
    openSection: "Відкрити цей розділ гіда",
  },
  ru: {
    badge: "Справочник",
    title: "Гид по Мадейре: полный справочный каталог",
    intro:
      "Пляжи, горы, левады, еда, фестивали, практическая логистика и экстренная информация — организовано во вкладки, чтобы вы могли найти то, что важно именно сейчас.",
    formTitle: "Спросить о гиде",
    formQuestion: "Какой раздел гида или вопрос по острову для вас сейчас актуален?",
    back: "Вернуться на главную",
    healthTitle: "112 — Экстренная помощь",
    healthBody:
      "В любой опасной для жизни или срочной ситуации на Мадейре немедленно звоните 112. Этот номер связывает со скорой помощью, пожарной службой и полицией.",
    scheduledNote:
      "Контакты ниже предназначены только для плановой, неэкстренной помощи — никогда не используйте их вместо 112 в экстренной ситуации.",
    more: "Подробнее",
    expect: "Что вы получите",
    fit: "Кому подходит",
    practical: "Практические сведения",
    source: "Официальный источник",
    checked: "Проверено",
    openSection: "Открыть этот раздел гида",
  },
} as const;

function GuideCardView({
  card,
  lang,
  onOpen,
}: {
  card: GuideCard;
  lang: keyof typeof pageStrings;
  onOpen: () => void;
}) {
  const page = pageStrings[lang];
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-md bg-card shadow-[0_12px_34px_-24px_var(--shadow-color)]">
      {card.imageId ? (
        <LocationPhotoSlot imageId={card.imageId} className="aspect-[16/7]" />
      ) : (
        <div className="grid aspect-[16/7] place-items-center bg-mosaic-mist" aria-hidden>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-mosaic-ocean/10 text-mosaic-ocean">
            <Image className="h-5 w-5" />
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-extrabold leading-snug text-mosaic-deep">
          {typeof card.name === "string" ? card.name : card.name[lang]}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs font-bold uppercase text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-mosaic-roof" />
          {card.area[lang]}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-foreground/80">{card.description[lang]}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <a
            href={card.source.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-xs font-bold text-mosaic-ocean underline underline-offset-2"
          >
            {page.source} · {card.source.checkedOn}
            <ExternalLink className="h-3 w-3" />
          </a>
          <Button
            size="sm"
            variant="outline"
            onClick={onOpen}
            className="border-mosaic-deep/20 font-bold text-mosaic-deep"
          >
            {page.more}
          </Button>
        </div>
      </div>
    </article>
  );
}

export const Route = createFileRoute("/madeira-guide")({
  validateSearch: validateLangSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    const page = pageStrings[lang];
    const descriptions = {
      en: "A practical Madeira guide to beaches, mountains, levadas, food, festivals, transport and useful island information.",
      de: "Ein praktischer Madeira-Reiseführer zu Stränden, Bergen, Levadas, Essen, Festen, Verkehr und nützlichen Inselinformationen.",
      fr: "Un guide pratique de Madère : plages, montagnes, levadas, cuisine, fêtes, transports et informations utiles sur l’île.",
      ru: "Практический гид по Мадейре: пляжи, горы, левады, рестораны, фестивали, транспорт и полезная информация об острове.",
      uk: "Практичний гід по Мадейрі: пляжі, гори, левади, їжа, фестивалі, транспорт і корисна інформація про острів.",
      be: "Практычны гід па Мадэйры: пляжы, горы, левады, ежа, фестывалі, транспарт і карысная інфармацыя пра востраў.",
    };
    const canonical = `https://privateguidemadeira.com/madeira-guide?lang=${lang}`;
    return {
      meta: [
        {
          title: titleWithBrand(
            {
              en: "Madeira Travel Guide: What to See & Do",
              de: "Madeira-Reiseführer: Sehenswürdigkeiten & Aktivitäten",
              fr: "Guide de voyage de Madère : que voir et que faire",
              ru: "Что посмотреть на Мадейре: гид по острову",
              be: "Што паглядзець на Мадэйры: гід па востраве",
              uk: "Що подивитися на Мадейрі: гід островом",
            }[lang],
          ),
        },
        { name: "description", content: descriptions[lang] },
        { property: "og:title", content: page.title },
        { property: "og:description", content: descriptions[lang] },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: localizedSeoLinks("/madeira-guide", lang),
    };
  },
  component: MadeiraGuidePage,
});

function MadeiraGuidePage() {
  const { lang } = useLang();
  const t = mosaicContent[lang];
  const page = pageStrings[lang];
  const [formActive, setFormActive] = useState(false);
  const [activeTab, setActiveTab] = useState<string>(guideTabs[0]?.id ?? "beaches");
  const [selectedCard, setSelectedCard] = useState<GuideCard | null>(null);

  const healthTab = useMemo(() => guideTabs.find((tab) => tab.id === "health"), []);

  function focusForm() {
    setFormActive(true);
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:flex lg:px-8">
          <Link to="/" search={{ lang }} className="min-w-0 text-mosaic-deep">
            <MosaicLogo />
          </Link>
          <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            <a
              href={`/?lang=${lang}#tours`}
              className="text-sm font-bold text-foreground/70 transition hover:text-mosaic-ocean"
            >
              {t.nav[0]}
            </a>
            <a
              href={`/?lang=${lang}#products`}
              className="text-sm font-bold text-foreground/70 transition hover:text-mosaic-ocean"
            >
              {t.nav[1]}
            </a>
            <Link
              to="/madeira-guide"
              search={{ lang }}
              className="text-sm font-bold text-foreground/70 transition hover:text-mosaic-ocean"
            >
              {t.nav[2]}
            </Link>
            <a
              href={`/?lang=${lang}#pavel`}
              className="text-sm font-bold text-foreground/70 transition hover:text-mosaic-ocean"
            >
              {t.nav[3]}
            </a>
          </nav>
          <LanguageSwitcher className="lg:ml-4" />
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden text-primary-foreground">
          <div className="absolute inset-0">
            <LocationPhotoSlot imageId="food" className="h-full" />
          </div>
          <div className="absolute inset-0 bg-mosaic-hydrangea opacity-85" />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <span className="inline-flex rounded bg-primary-foreground/20 px-3 py-1 text-xs font-extrabold uppercase">
              {page.badge}
            </span>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-primary-foreground/90">
              {page.intro}
            </p>
            <Button
              onClick={focusForm}
              size="lg"
              className="mt-8 bg-mosaic-flower font-extrabold text-mosaic-deep hover:bg-primary-foreground"
            >
              {page.formTitle}
              <Send />
            </Button>
          </div>
        </section>

        {healthTab ? (
          <section className="bg-mosaic-deep px-4 py-6 text-primary-foreground sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 rounded-md border-2 border-mosaic-flower bg-mosaic-deep p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mosaic-flower text-mosaic-deep">
                  <PhoneCall className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold leading-tight">
                    {page.healthTitle}
                  </p>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-primary-foreground/85">
                    {page.healthBody}
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-background py-12 sm:py-16">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
                <TabsList className="flex h-auto w-max flex-nowrap gap-1 sm:w-full sm:flex-wrap">
                  {guideTabs.map((tab) => (
                    <TabsTrigger key={tab.id} value={tab.id} className="whitespace-nowrap">
                      {tab.title[lang]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {guideTabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="mt-6">
                  <div className="mb-6 max-w-3xl">
                    <h2 className="font-display text-2xl font-extrabold leading-snug text-mosaic-deep sm:text-3xl">
                      {tab.title[lang]}
                    </h2>
                    <p className="mt-3 leading-7 text-muted-foreground">{tab.intro[lang]}</p>
                    {tab.disclaimer ? (
                      <div className="mt-4 flex items-start gap-2.5 rounded-md bg-mosaic-mist p-4 text-sm leading-6 text-foreground/80">
                        <AlertTriangle
                          className="mt-0.5 h-4 w-4 shrink-0 text-mosaic-roof"
                          aria-hidden
                        />
                        <span>{tab.disclaimer[lang]}</span>
                      </div>
                    ) : null}
                    {tab.id === "health" ? (
                      <div className="mt-4 flex items-start gap-2.5 rounded-md border border-mosaic-deep/15 bg-card p-4 text-sm leading-6 text-foreground/80">
                        <AlertTriangle
                          className="mt-0.5 h-4 w-4 shrink-0 text-mosaic-roof"
                          aria-hidden
                        />
                        <span>{page.scheduledNote}</span>
                      </div>
                    ) : null}
                    {isIndexableGuideCategory(tab.id) ? (
                      <Button
                        asChild
                        variant="outline"
                        className="mt-5 h-auto min-h-11 whitespace-normal py-3 font-bold"
                      >
                        <a href={`/madeira-guide/${tab.id}?lang=${lang}`}>{page.openSection}</a>
                      </Button>
                    ) : null}
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {tab.cards.map((card) => (
                      <GuideCardView
                        key={card.id}
                        card={card}
                        lang={lang}
                        onOpen={() => setSelectedCard(card)}
                      />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <nav
          aria-label={articlesHeading[lang]}
          data-guide-articles
          className="bg-background px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-2xl font-extrabold text-mosaic-deep sm:text-3xl">
              {articlesHeading[lang]}
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {articles.map((article) => (
                <li key={article.slug}>
                  <a
                    href={`/articles/${article.slug}?lang=${lang}`}
                    className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-mosaic-ocean"
                  >
                    <img
                      src={imageCredits[article.imageId].src}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <span className="p-5">
                      <span className="block font-display text-lg font-extrabold leading-snug text-mosaic-deep">
                        {article.copy[lang].title}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                        {article.copy[lang].description}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <section id="inquiry" className="scroll-mt-20 bg-mosaic-mist py-16 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-8 break-words px-4 sm:px-6 lg:grid-cols-2 lg:px-8 [&>*]:min-w-0">
            <div>
              <span className="inline-flex rounded bg-mosaic-flower px-3 py-1 text-xs font-extrabold uppercase text-mosaic-deep">
                {t.formBadge}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-mosaic-deep sm:text-4xl">
                {page.formTitle}
              </h2>
              <p className="mt-4 leading-7 text-foreground/75">{page.formQuestion}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{t.formText}</p>
              <Button
                asChild
                variant="outline"
                className="mt-6 border-mosaic-deep/25 font-bold text-mosaic-deep"
              >
                <Link to="/" search={{ lang }}>
                  <ArrowLeft />
                  {page.back}
                </Link>
              </Button>
            </div>
            <div className="rounded-md bg-card p-6 shadow-lg sm:p-8">
              <div onFocus={() => setFormActive(true)}>
                <SalesInquiryForm selected={page.formTitle} location="madeira_guide" hideIntro />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-mosaic-deep px-4 py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <MosaicLogo compact onDark />
          <p className="text-center text-sm text-primary-foreground/65 sm:text-right">
            {t.footer}
            <br />
            {t.footerNote}
            <br />
            <PhotoCreditsLink />
          </p>
        </div>
      </footer>

      <Dialog
        open={selectedCard !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedCard(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogTitle className="pr-8 font-display text-2xl font-extrabold text-mosaic-deep">
            {selectedCard &&
              (typeof selectedCard.name === "string" ? selectedCard.name : selectedCard.name[lang])}
          </DialogTitle>
          <DialogDescription className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {selectedCard?.area[lang]}
          </DialogDescription>
          {selectedCard ? (
            <div className="grid gap-5 pt-2">
              {[
                [page.expect, selectedCard.benefit[lang]],
                [page.fit, selectedCard.fit[lang]],
                [page.practical, selectedCard.practical[lang]],
              ].map(([label, value]) => (
                <section key={label} className="border-l-4 border-mosaic-ocean pl-4">
                  <h3 className="font-display text-sm font-extrabold text-mosaic-deep">{label}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
                </section>
              ))}
              <a
                href={selectedCard.source.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-bold text-mosaic-ocean underline underline-offset-4"
              >
                {page.source} · {page.checked} {selectedCard.source.checkedOn}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <MosaicCta
        lang={lang}
        page="home"
        formOpen={formActive}
        onOpenForm={focusForm}
        onRetreatAction={focusForm}
      />
    </div>
  );
}
