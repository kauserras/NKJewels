"use client"

import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { getProduct, formatPrice } from "@/lib/products"

export function CartDrawer() {
  const { items, isOpen, setOpen, setQuantity, removeItem, subtotalInCents, count } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden={!isOpen}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        aria-modal={isOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold/30 px-5 py-4">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-maroon">
            <ShoppingBag className="size-5" /> Your Cart
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-10 text-gold/60" />
            <p className="font-serif text-xl text-maroon">Your cart is empty</p>
            <p className="max-w-xs text-sm font-light text-muted-foreground">
              Explore the collection and add a treasure to begin.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm border border-maroon px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-maroon transition-colors hover:bg-maroon hover:text-primary-foreground"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-4">
                {items.map((item) => {
                  const product = getProduct(item.id)
                  if (!product) return null
                  return (
                    <li key={item.id} className="flex gap-3 border-b border-border pb-4">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="size-20 shrink-0 rounded-sm object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg leading-tight text-foreground">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-muted-foreground transition-colors hover:text-destructive"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <span className="text-sm text-maroon">{formatPrice(product.priceInCents)}</span>

                        <div className="mt-auto flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex size-7 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-maroon"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-6 text-center text-sm tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => setQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex size-7 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-maroon"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="border-t border-gold/30 px-5 py-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-light uppercase tracking-[0.15em] text-muted-foreground">
                  Subtotal ({count})
                </span>
                <span className="font-serif text-2xl text-maroon">{formatPrice(subtotalInCents)}</span>
              </div>
              <p className="mb-4 text-xs font-light text-muted-foreground">
                Taxes and shipping calculated at checkout.
              </p>
              <a
                href="/checkout"
                onClick={() => setOpen(false)}
                className="block rounded-sm bg-maroon py-3.5 text-center text-sm font-medium uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-maroon/90"
              >
                Proceed to Checkout
              </a>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
