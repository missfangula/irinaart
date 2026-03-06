import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import config from "@/config/gallery";

export function generateStaticParams() {
  return config.sections.map((section) => ({
    slug: section.slug,
  }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = config.sections.find((s) => s.slug === slug);

  if (!section) return notFound();

  return <Gallery paintings={section.paintings} title={section.title} />;
}
