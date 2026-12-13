import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Reflection } from '@/components/Reflection';
import { getDictionary } from '@/i18n/dictionaries';
import { LOCALES, hasLocale } from '@/i18n/config';
import { reflection } from '@/i18n/reflection';

type Props = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: reflection[lang].title,
    description: reflection[lang].intro,
    alternates: { languages: Object.fromEntries(LOCALES.map((locale) => [locale, `/${locale}/reflection`])) }
  };
}

export default async function Page({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [{ from }, dict] = await Promise.all([searchParams, getDictionary(lang)]);
  return <Reflection lang={lang} header={{ theme: dict.theme, language: dict.language }} abcPrompt={from === 'abc-peace'} />;
}
