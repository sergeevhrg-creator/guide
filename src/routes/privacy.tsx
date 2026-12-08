import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { localizedSeoLinks } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  validateSearch: (search: Record<string, unknown>) => ({
    lang:
      search.lang === "ru" ||
      search.lang === "be" ||
      search.lang === "uk" ||
      search["lang"] === "de" ||
      search["lang"] === "fr"
        ? search.lang
        : ("en" as const),
  }),
  head: ({ match }) => {
    const meta = {
      ru: [
        "Конфиденциальность — Madeira Mosaic",
        "Как Madeira Mosaic обрабатывает обращения, ссылки на мессенджеры и локально сохранённые настройки.",
      ],
      en: [
        "Privacy — Madeira Mosaic",
        "How Madeira Mosaic handles inquiries, messenger links and locally stored preferences.",
      ],
      de: [
        "Datenschutz — Madeira Mosaic",
        "Wie Madeira Mosaic mit Anfragen, Messenger-Links und lokal gespeicherten Einstellungen umgeht.",
      ],
      fr: [
        "Confidentialité — Madeira Mosaic",
        "Comment Madeira Mosaic traite les demandes, les liens de messagerie et les préférences stockées localement.",
      ],
      be: [
        "Канфідэнцыяльнасць — Madeira Mosaic",
        "Як Madeira Mosaic апрацоўвае запыты, спасылкі на мэсенджары і лакальна захаваныя налады.",
      ],
      uk: [
        "Конфіденційність — Madeira Mosaic",
        "Як Madeira Mosaic обробляє звернення, посилання на месенджери та локально збережені налаштування.",
      ],
    }[match.search.lang];
    return {
      meta: [{ title: meta[0] }, { name: "description", content: meta[1] }],
      links: localizedSeoLinks("/privacy", match.search.lang),
    };
  },
  component: () => <LegalPage kind="privacy" />,
});
