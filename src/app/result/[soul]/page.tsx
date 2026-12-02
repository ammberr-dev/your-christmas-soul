import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResultView } from "@/components/ResultView";
import { SOUL_BY_ID, SOUL_IDS } from "@/content/souls";
import type { SoulId } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return SOUL_IDS.map((soul) => ({ soul }));
}

const isSoulId = (value: string): value is SoulId =>
  Object.prototype.hasOwnProperty.call(SOUL_BY_ID, value);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ soul: string }>;
}): Promise<Metadata> {
  const { soul: id } = await params;
  if (!isSoulId(id)) return {};
  const soul = SOUL_BY_ID[id];

  const title = `${soul.emoji} ${soul.name.en} — Your Christmas Soul`;
  const description = `${soul.tagline.en}. ${soul.description[0].en}`.slice(0, 158);

  return {
    title,
    description,
    alternates: { canonical: `/result/${id}/` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "th_TH",
      alternateLocale: "en_US",
      url: `/result/${id}/`,
      images: [
        {
          url: `/og/${id}.png`,
          width: 1200,
          height: 630,
          alt: `${soul.name.en} — ${soul.tagline.en}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/og/${id}.png`],
    },
  };
}

export default async function ResultPage({
  params,
}: {
  params: Promise<{ soul: string }>;
}) {
  const { soul } = await params;
  if (!isSoulId(soul)) notFound();
  return <ResultView soulId={soul} />;
}
