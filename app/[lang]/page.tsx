import { notFound } from 'next/navigation';
import { LOCALES, hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Story } from '@/components/Story';

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  // Anker je Sprache, damit der Sprachschalter im selben Kapitel landet
  const all = await Promise.all(LOCALES.map(async (l) => [l, (await getDictionary(l)).story.chapters.map((c) => c.slug)] as const));
  return <Story dict={dict} lang={lang} slugsByLocale={Object.fromEntries(all)} />;
}
