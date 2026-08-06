"use client"

import { ArrowLeft } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { getProduct, formatPrice } from "@/lib/products"
import { Checkout } from "@/components/checkout"

export default function CheckoutPage() {
  const { items, subtotalInCents, count } = useCart()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-gold/30 bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/" className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-semibold tracking-wide text-maroon">
              <span className="text-gold">NK</span> Jewels
            </span>
          </a>
          <a
            href="/"
            className="flex items-center gap-1.5 text-sm font-light uppercase tracking-[0.15em] text-maroon transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-4" /> Continue shopping
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="font-serif text-4xl font-medium text-maroon md:text-5xl">Checkout</h1>

        {count === 0 ? (
          <div className="mt-10 rounded-sm border border-border bg-card p-10 text-center">
            <p className="font-serif text-2xl text-maroon">Your cart is empty</p>
            <p className="mt-2 text-sm font-light text-muted-foreground">
              Add a piece from the collection before checking out.
            </p>
            <a
              href="/"
              className="mt-6 inline-block rounded-sm bg-maroon px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-maroon/90"
            >
              Back to Collection
            </a>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            {/* Order summary */}
            <section>
              <h2 className="mb-4 font-serif text-2xl text-maroon">Order Summary</h2>
              <ul className="flex flex-col gap-4">
                {items.map((item) => {
                  const product = getProduct(item.id)
                  if (!product) return null
                  return (
                    <li key={item.id} className="flex gap-3 border-b border-border pb-4">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="size-16 shrink-0 rounded-sm object-cover"
                      />
                      <div className="flex flex-1 items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-lg leading-tight text-foreground">
                            {product.name}
                          </h3>
                          <span className="text-xs font-light uppercase tracking-[0.1em] text-muted-foreground">
                            Qty {item.quantity}
                          </span>
                        </div>
                        <span className="text-sm text-maroon">
                          {formatPrice(product.priceInCents * item.quantity)}
                        </span>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-light uppercase tracking-[0.15em] text-muted-foreground">
                  Subtotal
                </span>
                <span className="font-serif text-2xl text-maroon">{formatPrice(subtotalInCents)}</span>
              </div>
            </section>

            {/* Stripe embedded checkout */}
            <section>
              <h2 className="mb-4 font-serif text-2xl text-maroon">Payment</h2>
              <Checkout items={items} />
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
