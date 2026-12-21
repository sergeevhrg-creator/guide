import { GuideStrip } from "@/components/GuideStrip";
import { metricaHit } from "@/lib/yandex-metrica";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { LanguageProvider, langFromSearch } from "../lib/i18n/lang";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CookieConsent } from "../components/CookieConsent";
import { LegalFooter } from "../components/LegalFooter";
import {
  captureAttribution,
  installContactClickTracking,
  trackingBootstrapScript,
} from "../lib/tracking";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      {
        name: "viewport",
        content:
          "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content",
      },
      { title: "Madeira Mosaic — Private Tours" },
      { name: "application-name", content: "Madeira Mosaic" },
      {
        name: "description",
        content: "Private Madeira tours, island experiences and a practical guide.",
      },
      { name: "author", content: "Pavel Sergeev" },
      { name: "google", content: "notranslate" },
      { name: "yandex-verification", content: "530efb4b260bb0b4" },
      { property: "og:title", content: "Madeira Mosaic" },
      { property: "og:site_name", content: "Madeira Mosaic" },
      {
        property: "og:description",
        content: "Private Madeira tours, island experiences and a practical guide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://privateguidemadeira.com/assets/home-coast.webp" },
      { property: "og:image:alt", content: "Madeira coast and Atlantic Ocean" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://privateguidemadeira.com/assets/home-coast.webp",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const search = useRouterState({ select: (state) => state.location.searchStr });
  const lang = langFromSearch(search);
  return (
    <html lang={lang} translate="no" className="notranslate">
      <head>
        <meta charSet="utf-8" />
        {/* Google Tag Manager with Consent Mode v2 defaults: must stay first in <head>. */}
        <script dangerouslySetInnerHTML={{ __html: trackingBootstrapScript }} />
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://privateguidemadeira.com/#website",
                  name: "Madeira Mosaic",
                  alternateName: ["Мадейра Мозаика", "privateguidemadeira.com"],
                  url: "https://privateguidemadeira.com/",
                  inLanguage: ["en", "de", "fr", "ru", "uk", "be"],
                  publisher: {
                    "@id": "https://privateguidemadeira.com/#organization",
                  },
                },
                {
                  "@type": "Organization",
                  "@id": "https://privateguidemadeira.com/#organization",
                  name: "Madeira Mosaic",
                  alternateName: "Мадейра Мозаика",
                  url: "https://privateguidemadeira.com/",
                  logo: "https://privateguidemadeira.com/assets/madeira-mosaic-logo-transparent-v2.png",
                  areaServed: "Madeira, Portugal",
                  sameAs: ["https://www.instagram.com/madeira.mosaic.tours/"],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+351963450111",
                    contactType: "customer service",
                    availableLanguage: ["English", "Russian", "Belarusian"],
                  },
                  description:
                    "Private Madeira tours in Russian, Belarusian, English, French and Portuguese for 1–4 guests, hosted by local guide Pavel Sergeev.",
                  founder: { "@id": "https://privateguidemadeira.com/#pavel" },
                  employee: { "@id": "https://privateguidemadeira.com/#pavel" },
                },
                {
                  "@type": "Person",
                  "@id": "https://privateguidemadeira.com/#pavel",
                  name: "Pavel Sergeev",
                  alternateName: "Павел Сергеев",
                  jobTitle: "Private tour guide on Madeira",
                  description:
                    "Private guide living in Machico, Madeira, who personally hosts small private tours of the island.",
                  homeLocation: { "@type": "Place", name: "Madeira, Portugal" },
                  knowsLanguage: ["ru", "be", "en", "fr", "pt"],
                  worksFor: { "@id": "https://privateguidemadeira.com/#organization" },
                  image: "https://privateguidemadeira.com/assets/pavel-carapuca.jpg",
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const href = useRouterState({ select: (state) => state.location.href });
  useEffect(() => installContactClickTracking(), []);
  useEffect(() => {
    captureAttribution();
    metricaHit(window.location.href);
  }, [href]);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <GuideStrip />
        <Outlet />
        <LegalFooter />
        <CookieConsent />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
