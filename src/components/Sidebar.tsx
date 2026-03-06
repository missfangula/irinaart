"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import config from "@/config/gallery";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (slug: string) => {
    if (slug === config.sections[0]?.slug) {
      return pathname === "/" || pathname === `/${slug}`;
    }
    return pathname === `/${slug}`;
  };

  return (
    <>
      {/* Mobile header */}
      <MobileHeader />

      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col border-r border-border bg-sidebar-bg z-50">
        <div className="px-8 pt-10 pb-6">
          <Link href="/" className="block">
            <h1 className="text-xl font-light tracking-wide text-foreground">
              {config.artistName}
            </h1>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-8 pb-8">
          <ul className="space-y-1.5">
            {config.sections.map((section) => (
              <li key={section.slug}>
                <Link
                  href={section.slug === config.sections[0]?.slug ? "/" : `/${section.slug}`}
                  className={`block text-[13px] transition-colors duration-200 ${
                    isActive(section.slug)
                      ? "text-foreground font-medium"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {section.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-border">
            <ul className="space-y-1.5">
              {config.secondaryNav.map((link) => {
                const isExternal = link.href.startsWith("http");
                const isActive = !isExternal && pathname === link.href;
                const className = `block text-[13px] transition-colors duration-200 ${
                  isActive ? "text-foreground font-medium" : "text-muted hover:text-foreground"
                }`;
                return (
                  <li key={link.href + link.title}>
                    {isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={className}
                      >
                        {link.title}
                      </a>
                    ) : (
                      <Link href={link.href} className={className}>
                        {link.title}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </aside>
    </>
  );
}

function MobileHeader() {
  const pathname = usePathname();

  const isActive = (slug: string) => {
    if (slug === config.sections[0]?.slug) {
      return pathname === "/" || pathname === `/${slug}`;
    }
    return pathname === `/${slug}`;
  };

  return (
    <header className="md:hidden fixed top-0 left-0 right-0 bg-sidebar-bg border-b border-border z-50">
      <details className="group">
        <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
          <h1 className="text-lg font-light tracking-wide">{config.artistName}</h1>
          <span className="text-xs text-muted group-open:rotate-180 transition-transform">
            ▼
          </span>
        </summary>
        <nav className="px-5 pb-4 border-t border-border pt-3">
          <ul className="space-y-1.5">
            {config.sections.map((section) => (
              <li key={section.slug}>
                <Link
                  href={section.slug === config.sections[0]?.slug ? "/" : `/${section.slug}`}
                  className={`block text-[13px] py-0.5 ${
                    isActive(section.slug) ? "text-foreground font-medium" : "text-muted"
                  }`}
                >
                  {section.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-3 border-t border-border">
            <ul className="space-y-1.5">
              {config.secondaryNav.map((link) => {
                const isExternal = link.href.startsWith("http");
                const isActive = !isExternal && pathname === link.href;
                const className = `block text-[13px] py-0.5 ${
                  isActive ? "text-foreground font-medium" : "text-muted"
                }`;
                return (
                  <li key={link.href + link.title}>
                    {isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={className}
                      >
                        {link.title}
                      </a>
                    ) : (
                      <Link href={link.href} className={className}>
                        {link.title}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </details>
    </header>
  );
}
