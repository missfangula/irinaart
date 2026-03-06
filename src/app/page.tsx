import Gallery from "@/components/Gallery";
import config from "@/config/gallery";

export default function Home() {
  const section = config.sections[0];
  if (!section) return null;

  return <Gallery paintings={section.paintings} title={section.title} />;
}
