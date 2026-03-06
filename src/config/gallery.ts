/**
 * Gallery config: types and config loaded from gallery.generated.ts.
 * To edit content: change gallery.yaml in the project root (file, title, medium per painting;
 * sections = directories under public/paintings/). Then run: npm run build:config
 */
import config from "./gallery.generated";

export type Painting = {
  src: string;
  title: string;
  medium: string;
};

export type GallerySection = {
  slug: string;
  title: string;
  paintings: Painting[];
};

export type NavLink = {
  title: string;
  href: string;
};

export type SiteConfig = {
  artistName: string;
  description: string;
  sections: GallerySection[];
  secondaryNav: NavLink[];
};

export default config;
