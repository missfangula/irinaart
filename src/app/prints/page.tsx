export default function PrintsPage() {
  return (
    <div className="h-screen overflow-y-auto gallery-scroll">
      <div className="max-w-3xl mx-auto px-8 py-12 md:px-12 md:py-16">
        <h1 className="text-2xl font-light tracking-wide mb-6">Prints</h1>
        <p className="text-sm font-light text-foreground/80 leading-relaxed">
          Limited edition prints coming soon. For enquiries about available prints, please{" "}
          <a
            href="/contact"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            get in touch
          </a>
          .
        </p>
      </div>
    </div>
  );
}
