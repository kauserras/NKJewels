export function Hero() {
  return (
    <section className="relative overflow-hidden bg-maroon text-primary-foreground">
      {/* subtle gold hairline frame */}
      <div className="pointer-events-none absolute inset-3 border border-gold/25 md:inset-5" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="relative">
          <p className="mb-5 text-xs font-light uppercase tracking-[0.4em] text-gold">
            Sourced from Hyderabad, India
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.05] text-balance md:text-6xl">
            Heirloom Jadau, <span className="text-gold">worn like royalty.</span>
          </h1>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-primary-foreground/80">
            Each piece is hand-set by master karigars in the old city of Hyderabad — uncut stones, seed
            pearls and a rich gold-polished finish, in the centuries-old Jadau tradition of the Nizams.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className="rounded-sm bg-gold px-7 py-3 text-sm font-medium uppercase tracking-[0.15em] text-gold-foreground transition-colors hover:bg-gold/85"
            >
              Explore the Collection
            </a>
            <a
              href="#heritage"
              className="text-sm font-light uppercase tracking-[0.15em] text-primary-foreground/70 underline-offset-8 transition-colors hover:text-gold hover:underline"
            >
              Our Heritage
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm border border-gold/40 shadow-2xl shadow-black/40">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6e6cab9f-23c9-4116-b324-706a269c8189-NKsjm4V2bv8P2KGkDWLzrrEXqYM6ll.jpeg"
              alt="Handcrafted ruby and polki Jadau necklace set from Hyderabad"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
