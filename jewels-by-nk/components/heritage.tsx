export function Heritage() {
  return (
    <section id="heritage" className="scroll-mt-20 border-y border-gold/30 bg-secondary/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="relative order-2 md:order-1">
          <div className="aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm border border-gold/40 shadow-xl md:mx-0">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8612015b-bdc9-427d-a630-0f22e2c63677-jMvX7iuXCCymL5kxzn4fMnUNGhUqgS.jpeg"
              alt="Navratna chandbali earrings with the nine auspicious gemstones"
              className="size-full object-cover"
            />
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="mb-3 flex items-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold/50" />
            <span className="text-xs font-light uppercase tracking-[0.35em]">Our Heritage</span>
          </div>
          <h2 className="font-serif text-4xl font-medium text-maroon text-balance md:text-5xl">
            The art of Jadau, kept alive
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-foreground/80">
            Jadau is the crown of Hyderabadi jewellery-making — a technique brought by the Mughals and
            perfected under the Nizams. Uncut stones and pearls are hand-set into a lustrous gold-polished
            base entirely by hand, with no glue and no shortcuts.
          </p>
          <p className="mt-4 text-base font-light leading-relaxed text-foreground/80">
            At NK Jewels, we work directly with these family workshops in the old city, so every piece you
            wear carries the fingerprints of generations of craft.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "100%", v: "Handcrafted" },
              { k: "Hyderabad", v: "Sourced direct" },
              { k: "Jadau", v: "Traditional craft" },
            ].map((stat) => (
              <div key={stat.v} className="border-l-2 border-gold pl-3">
                <dt className="font-serif text-2xl text-maroon">{stat.k}</dt>
                <dd className="text-xs font-light uppercase tracking-[0.1em] text-muted-foreground">
                  {stat.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
