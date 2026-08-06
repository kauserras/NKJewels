export function SiteFooter() {
  return (
    <footer className="bg-maroon text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-12 text-center">
        <div className="flex flex-col leading-none">
          <span className="font-serif text-3xl font-semibold tracking-wide">
            <span className="text-gold">NK</span> Jewels
          </span>
          <span className="mt-1 text-[0.6rem] font-light uppercase tracking-[0.35em] text-primary-foreground/60">
            Hyderabad Jadau
          </span>
        </div>
        <p className="max-w-md text-sm font-light leading-relaxed text-primary-foreground/70">
          Authentic handcrafted Jadau jewellery, sourced with love from the artisans of Hyderabad, India.
        </p>
        <span className="mt-4 h-px w-16 bg-gold/40" />
        <p className="text-xs font-light text-primary-foreground/50">
          &copy; {new Date().getFullYear()} NK Jewels. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
