"use client"

import { ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function SiteHeader() {
  const { count, setOpen } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="/" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-wide text-maroon md:text-[1.7rem]">
            <span className="text-gold">NK</span> Jewels
          </span>
          <span className="mt-0.5 text-[0.6rem] font-light uppercase tracking-[0.35em] text-muted-foreground">
            Hyderabad Jadau
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-light uppercase tracking-[0.15em] text-foreground/80 md:flex">
          <a href="#collection" className="transition-colors hover:text-maroon">
            Collection
          </a>
          <a href="#bridal" className="transition-colors hover:text-maroon">
            Bridal
          </a>
          <a href="#reviews" className="transition-colors hover:text-maroon">
            Reviews
          </a>
          <a href="#heritage" className="transition-colors hover:text-maroon">
            Heritage
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          className="relative flex items-center gap-2 rounded-sm border border-gold/50 px-3 py-2 text-sm text-maroon transition-colors hover:bg-gold/10"
        >
          <ShoppingBag className="size-4" />
          <span className="hidden font-light uppercase tracking-[0.15em] sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-maroon text-[0.65rem] font-medium text-primary-foreground">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
