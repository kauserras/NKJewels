"use client"

import { Plus, Check } from "lucide-react"
import { useState } from "react"
import { type Product, formatPrice } from "@/lib/products"
import { useCart } from "@/lib/cart-context"

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-shadow duration-300 hover:shadow-xl hover:shadow-maroon/10">
      <div className="relative aspect-square overflow-hidden bg-neutral-900">
        <img
          src={product.images[0] || "/placeholder.svg"}
          alt={product.name}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-background/90 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.15em] text-maroon">
          {product.stone}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-xl font-medium leading-tight text-foreground text-pretty">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm font-light leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-serif text-2xl text-maroon">{formatPrice(product.priceInCents)}</span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className="flex items-center gap-1.5 rounded-sm bg-maroon px-4 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-maroon/90"
          >
            {added ? (
              <>
                <Check className="size-3.5" /> Added
              </>
            ) : (
              <>
                <Plus className="size-3.5" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
