import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { ThemeFromUrl } from "@/entities/restyle";
import { SITE_URL } from "@/server/environment";
import { RestyleNotice } from "@/widgets/restyle-notice";
import { announcerId } from "@/shared/lib/announce";
import { pageMetadata } from "@/shared/lib/page-metadata";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/barlow-condensed/900.css";
import "@fontsource/martian-mono/400.css";
import "@fontsource/caveat/700.css";
import "./styles/global.css";
import "./styles/motion.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ path: "/" }),
  alternates: undefined,
};

const MARK_SCRIPT_RUNNING = `(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
})();`;

const SPECULATION_RULES = JSON.stringify({
  prerender: [
    {
      where: {
        and: [{ href_matches: "/*" }, { not: { href_matches: "/api/*" } }],
      },
      eagerness: "moderate",
    },
  ],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MARK_SCRIPT_RUNNING }} />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: SPECULATION_RULES }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <ThemeFromUrl />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <RestyleNotice />
        </Suspense>
        <p id={announcerId} className="sr-only" role="status" />
        <Analytics />
      </body>
    </html>
  );
}
