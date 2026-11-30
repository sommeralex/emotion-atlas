import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { THEME_SCRIPT } from '@/components/themeScript';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])) }
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#07090e' }
  ]
};

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Blockierend vor dem ersten Zeichnen, damit ein gewähltes Farbschema nicht aufblitzt.
            Sicher, weil der Sprachschalter eine echte Seitennavigation ist: Das Root-Layout wird
            im Browser nie neu gezeichnet (sonst Warnung „Encountered a script tag“). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
