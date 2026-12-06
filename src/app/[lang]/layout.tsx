import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import { dictionaries, isLocale, locales, REPO_URL, withBase, type Locale } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() { return locales.map((lang) => ({ lang })); }

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const l: Locale = isLocale(lang) ? lang : "en";
  return {
    title: { default: "OpenHumanity UI", template: "%s · OpenHumanity UI" },
    description: dictionaries[l].home.lead,
    icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M26.2 9.5A12 12 0 1 0 28 16' fill='none' stroke='%230b5d4b' stroke-width='3.4' stroke-linecap='round'/%3E%3Ccircle cx='26.6' cy='10.4' r='3' fill='%23e8b02e'/%3E%3C/svg%3E" },
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://alexitosway199.github.io"),
    alternates: { languages: { en: withBase("/en/"), es: withBase("/es/") } },
  };
}

const themeScript = `try{var t=localStorage.getItem('oh-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = dictionaries[lang];
  return (
    <html lang={lang} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="sr-only-skip rounded-md bg-ink px-4 py-3 font-semibold text-bg">{d.skip}</a>
        <SiteHeader lang={lang} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter brand="OpenHumanity UI" legal={d.footer.legal} columns={[
          { title: d.footer.project, links: [{ label: d.nav.components, href: withBase(`/${lang}/components/`) }, { label: d.nav.templates, href: withBase(`/${lang}/templates/`) }, { label: d.nav.design, href: withBase(`/${lang}/design-system/`) }] },
          { title: d.footer.resources, links: [{ label: d.docs.getting, href: withBase(`/${lang}/docs/getting-started/`) }, { label: d.docs.a11y, href: withBase(`/${lang}/docs/accessibility/`) }, { label: d.docs.changelog, href: withBase(`/${lang}/docs/changelog/`) }] },
          { title: d.footer.community, links: [{ label: d.docs.contributing, href: withBase(`/${lang}/docs/contributing/`) }, { label: d.docs.roadmap, href: withBase(`/${lang}/docs/roadmap/`) }, { label: d.footer.github, href: REPO_URL }] },
        ]} />
      </body>
    </html>
  );
}
