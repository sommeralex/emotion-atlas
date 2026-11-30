import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Atlas } from '@/components/Atlas';

export async function generateMetadata({ params }: PageProps<'/[lang]/atlas'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.nav.atlasTitle,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/atlas`])) }
  };
}

export default async function Page({ params }: PageProps<'/[lang]/atlas'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return <Atlas dict={dict} lang={lang} />;
}
