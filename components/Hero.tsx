// The opening: what the product does, shown as a proof. A real-looking label with one risky claim marked in pen
// and the rule that makes it risky written in the margin. Static copy, no data.
export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-2 pt-8 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,460px)] md:gap-14 md:pt-12 print:hidden" aria-labelledby="hero-title">
      <div>
        <h2 id="hero-title" className="max-w-[18ch] text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
          Proof your label before it goes to print.
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">
          Paste your draft or upload the artwork. ShelfReady marks every risky claim, hidden allergen and missing declaration, names the rule behind each one, and shows
          how to fix it for the US, India and the marketplaces you sell on.
        </p>
        <a
          href="#check"
          className="mt-7 inline-flex rounded-md bg-brand px-5 py-2.5 font-semibold text-brand-ink hover:opacity-90"
        >
          Check a label
        </a>
      </div>

      <figure className="relative md:mb-20" aria-label="Example of a marked-up label">
        <div className="crop rounded-sm border border-line bg-surface p-6 shadow-[0_18px_40px_-22px_rgba(20,26,34,0.45)]">
          <p className="font-display text-2xl font-extrabold leading-tight">Peanut Protein Bar</p>
          <p className="mt-3 text-[17px] leading-8">
            High protein bar that <span className="mark">helps manage diabetes</span>.
          </p>
          <p className="text-[17px] leading-8">Ingredients: oats, whey protein concentrate, dates, almonds.</p>
          <p className="text-[17px] leading-8 text-muted">Net wt 60 g</p>
        </div>
        <figcaption className="mark-note mt-4 border-l-[3px] border-proof bg-surface p-3 text-sm leading-relaxed shadow-md md:absolute md:-bottom-20 md:right-6 md:mt-0 md:w-[240px]">
          <span className="block font-semibold text-high">Disease claim</span>
          A food can&apos;t claim to treat a disease.
          <span className="mt-1 block font-mono text-xs text-muted">21 CFR 101.93</span>
        </figcaption>
      </figure>
    </section>
  );
}
