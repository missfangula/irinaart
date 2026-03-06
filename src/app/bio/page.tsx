import Image from "next/image";

export default function BioCVPage() {
  return (
    <div className="h-screen overflow-y-auto gallery-scroll">
      <div className="max-w-6xl mx-auto px-6 py-10 md:px-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Bio */}
          <div>
            <h1 className="text-lg font-medium uppercase tracking-widest text-muted mb-8 border-b border-border pb-2">
              Bio
            </h1>

            <div className="flex flex-col sm:flex-row items-start gap-6 mb-10">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden shrink-0">
                <Image
                  src="/bio/profile.jpg"
                  alt="Irina Papuc"
                  fill
                  className="object-cover"
                  sizes="128px"
                  priority
                />
              </div>
              <div>
                <h2 className="text-xl font-light tracking-wide mb-3">
                  Hey &mdash; I&rsquo;m Irina.
                </h2>
                <p className="text-sm leading-relaxed text-foreground/80 font-light">
                  I co-founded the award-winning digital marketing agency{" "}
                  <a
                    href="https://www.galacticfed.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-foreground transition-colors"
                  >
                    Galactic Fed
                  </a>
                  . I&rsquo;m also an obsessive artist, curious traveler, and I speak
                  regularly on the Future of SEO &amp; Search.
                </p>
                <p className="text-sm leading-relaxed text-foreground/80 font-light mt-3">
                  In a previous life, I studied physics (briefly at CERN Large Hadron
                  Collider), and anthropology. I love to find ways to weave all these
                  seemingly random things together!
                </p>
              </div>
            </div>

            <section className="mb-10">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Journeys into Art
              </h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/bio/art-1.jpg"
                    alt="Artwork by Irina"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/bio/art-2.jpg"
                    alt="Artwork by Irina"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/bio/art-3.jpg"
                    alt="Artwork by Irina"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-foreground/80 font-light">
                <p>
                  In 2019, a year into settling down in one place after many years of
                  nomadic wanderings, I found myself in a state of deep questioning and
                  introspection. This enduring exercise led me to turn to art as a form
                  of release, and what began with a child&rsquo;s art set and a tiny
                  canvas quickly snowballed into obsession, culminating in over 200
                  paintings, drawings, and sketches depicting an attempt at conveying
                  inner experiences that words cannot reach.
                </p>
                <p>
                  My grandparents are also artists. My mom has an art background, and
                  my uncle&rsquo;s an electronic music artist. Growing up among artists
                  gave me an intimate look at how others turn to art to express stuff,
                  but it would be a long time (until I turned 30), before the artist
                  re-emerged and art became a major part of my life.
                </p>
                <p>
                  I am a Romanian-American self-taught artist whose works explore
                  themes of alienation, freedom, magic, inner worlds, the construction
                  of the self, and the liberation of the self, with inspiration drawn
                  from medieval and renaissance art and fables. Blending my emerging art
                  career with a life of exploration, I have painted the portrait of the
                  leader of Tuvalu, created a public works mural in a tribal land in
                  Vanuatu, and exhibited in London, New York, and Seoul.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Future of SEO &amp; Search
              </h3>
              <div className="space-y-3 text-sm leading-relaxed text-foreground/80 font-light">
                <p>
                  In 2018, I co-founded Galactic Fed, a top 1% digital marketing
                  agency, to bring a scientific approach to how we approach growing
                  online revenue and optimizing products and services for search.
                  Fully-bootstrapped from 0 to 150+ team members, recently celebrated
                  our 600th customer.
                </p>
                <p>
                  I&rsquo;m a digital nomad who greatly values freedom of mobility, so
                  my entire career has been remote, and Galactic Fed is a fully remote
                  company. We&rsquo;re so passionate about the nomadic lifestyle and
                  future of work that my co-founder Zach is writing a book about it!
                </p>
                <p>
                  I am a regular voice in the ongoing conversation surrounding the
                  future of SEO, AI, and search.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Curious Traveler
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/bio/congo.jpg"
                    alt="Congo expedition"
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/bio/travel-1.jpg"
                    alt="Traveling"
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/bio/travel-2.jpg"
                    alt="Traveling"
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/bio/travel-4.jpg"
                    alt="Landscape"
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                </div>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-foreground/80 font-light">
                <p>
                  I was the first Romanian national to reach Lac Tele with my
                  co-founder and best friend Zach. Located in the northern part of the
                  Republic of Congo, and the site of a legendary dinosaur-like cryptid,
                  Lac Tele is one of the most remote lake regions in the world.
                </p>
                <p>
                  I&rsquo;ve explored over 60 countries, and regard travel as a slow,
                  overland pilgrimage, where you show up on the world&rsquo;s doorstep
                  and are sometimes invited in for a glimpse in how other people eat,
                  cook, and live. My life has helped me play with many contradictions
                  &ndash; refugee and successful entrepreneur, scientist and artist,
                  Transylvanian and global citizen.
                </p>
              </div>
            </section>

            <p className="text-sm text-muted font-light">
              For enquiries about my work, please reach out at{" "}
              <a
                href="/contact"
                className="underline underline-offset-2 hover:text-foreground transition-colors"
              >
                contact
              </a>
              .
            </p>
          </div>

          {/* Right: CV */}
          <div>
            <h1 className="text-lg font-medium uppercase tracking-widest text-muted mb-8 border-b border-border pb-2">
              CV
            </h1>
            <h2 className="text-xl font-light tracking-wide mb-2">
              Irina Pana (Papuc)
            </h2>
            <div className="text-xs text-muted font-light mb-8 space-x-3">
              <a
                href="https://www.irinapapuc.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground transition-colors"
              >
                irinapapuc.com
              </a>
              <span>&middot;</span>
              <a
                href="mailto:irina.m.papuc@gmail.com"
                className="underline underline-offset-2 hover:text-foreground transition-colors"
              >
                irina.m.papuc@gmail.com
              </a>
            </div>

            <section className="mb-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Education
              </h3>
              <div className="space-y-3 text-sm font-light">
                <div>
                  <p>B.S., Physics, minor: Architecture</p>
                  <p className="text-muted text-xs mt-0.5">Illinois Institute of Technology</p>
                </div>
                <div>
                  <p>M.S., Cultural Anthropology</p>
                  <p className="text-muted text-xs mt-0.5">University College London</p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Group Exhibitions
              </h3>
              <div className="space-y-3 text-sm font-light">
                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <p>&ldquo;New Media&rdquo; &mdash; CICA Museum</p>
                    <p className="text-muted text-xs mt-0.5">Korea</p>
                  </div>
                  <span className="text-xs text-muted shrink-0">Dec 2025</span>
                </div>
                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <p>&ldquo;Transcendence&rdquo; &mdash; Boomer Gallery</p>
                    <p className="text-muted text-xs mt-0.5">London</p>
                  </div>
                  <span className="text-xs text-muted shrink-0">Mar 2025</span>
                </div>
                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <p>Pop-up &mdash; Greenpoint Gallery</p>
                    <p className="text-muted text-xs mt-0.5">New York</p>
                  </div>
                  <span className="text-xs text-muted shrink-0">May 2025</span>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Talks
              </h3>
              <div className="space-y-3 text-sm font-light">
                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <p>&ldquo;Art in Action&rdquo; &mdash; organized by CICA Museum</p>
                    <p className="text-muted text-xs mt-0.5">New York</p>
                  </div>
                  <span className="text-xs text-muted shrink-0">Dec 2025</span>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Awards
              </h3>
              <div className="space-y-3 text-sm font-light">
                <div className="flex justify-between items-baseline gap-4">
                  <p>Boomer Art Prize</p>
                  <span className="text-xs text-muted shrink-0">2025</span>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Other Relevant Experience
              </h3>
              <div className="space-y-3 text-sm font-light">
                <p>Portrait commissioned for Sir Tofiga Vaevalu Falani, Governor General of Tuvalu</p>
                <p>Public mural in Naraak tribal lands, Tanna Island, Vanuatu</p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted mb-4 border-b border-border pb-2">
                Selected Publications
              </h3>
              <div className="space-y-3 text-sm font-light">
                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <p className="italic">New Media</p>
                    <p className="text-muted text-xs mt-0.5">Printed book</p>
                  </div>
                  <span className="text-xs text-muted shrink-0">2025</span>
                </div>
                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <p className="italic">Transcendence Second Edition</p>
                    <p className="text-muted text-xs mt-0.5">Printed catalogue</p>
                  </div>
                  <span className="text-xs text-muted shrink-0">2025</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
