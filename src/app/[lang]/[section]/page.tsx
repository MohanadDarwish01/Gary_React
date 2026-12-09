import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
const sections = ["projects", "units", "developers", "offerings", "about"] as const;
export function generateStaticParams() { return ["ar", "en"].flatMap(lang => sections.map(section => ({lang, section}))); }
export default async function SectionPage({ params }: PageProps<"/[lang]/[section]">) {
 const { lang, section } = await params;
 if (!isLocale(lang) || !sections.some(s => s === section)) notFound();
 const d = getDictionary(lang);
 const label = d.nav[section as (typeof sections)[number]];
 return <section className="container-page min-h-[55vh] py-24"><div className="max-w-2xl"><span className="text-sm font-bold text-primary">JARY</span><h1 className="mt-4 text-4xl font-black">{label}</h1><p className="mt-5 leading-8 text-ink-soft">{d.home.exploreDescription}</p><Link href={`/${lang}`} className="mt-7 inline-flex font-bold text-primary underline underline-offset-4">{d.nav.home}</Link></div></section>;
}
