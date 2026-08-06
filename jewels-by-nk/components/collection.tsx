"use client"

import { useMemo, useState } from "react"
import { PRODUCTS } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

const CATEGORIES = ["All", "Necklace Sets", "Earrings"] as const
const COLORS = ["All", "Red", "Green", "Turquoise", "Pearl White", "Multicolor", "Purple"] as const

export function Collection() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All")
  const [color, setColor] = useState<(typeof COLORS)[number]>("All")

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catOk = category === "All" || p.category === category
      const colorOk = color === "All" || p.color === color
      return catOk && colorOk
    })
  }, [category, color])

  return (
    <section id="collection" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-24">
      <div className="mb-3 flex items-center justify-center gap-3 text-gold">
        <span className="h-px w-10 bg-gold/50" />
        <span className="text-xs font-light uppercase tracking-[0.35em]">The Collection</span>
        <span className="h-px w-10 bg-gold/50" />
      </div>
      <h2 className="text-center font-serif text-4xl font-medium text-maroon text-balance md:text-5xl">
        Curated Jadau Treasures
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-center text-sm font-light leading-relaxed text-muted-foreground">
        Every ornament below is one we have personally sourced from Hyderabad&apos;s finest artisans.
      </p>

      {/* Filters */}
      <div className="mt-10 flex flex-col items-center gap-4">
        <FilterRow label="Type" options={CATEGORIES} active={category} onSelect={setCategory} />
        <FilterRow label="Color" options={COLORS} active={color} onSelect={setColor} />
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center font-light text-muted-foreground">
          No pieces match this combination just yet — please check back soon.
        </p>
      )}
    </section>
  )
}

function FilterRow<T extends string>({
  label,
  options,
  active,
  onSelect,
}: {
  label: string
  options: readonly T[]
  active: T
  onSelect: (value: T) => void
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="mr-1 text-[0.65rem] font-light uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onSelect(option)}
          className={`rounded-sm border px-3.5 py-1.5 text-xs font-light uppercase tracking-[0.12em] transition-colors ${
            active === option
              ? "border-maroon bg-maroon text-primary-foreground"
              : "border-border bg-background text-foreground/70 hover:border-gold hover:text-maroon"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
