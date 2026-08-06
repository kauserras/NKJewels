"use client"

import { useCallback, useRef } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { startCheckoutSession } from "@/app/actions/stripe"
import type { CartItem } from "@/lib/cart-context"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export function Checkout({ items }: { items: CartItem[] }) {
  // Snapshot the cart once so the Stripe session is created a single time,
  // even if the cart context re-renders this component.
  const snapshot = useRef(items.map((i) => ({ id: i.id, quantity: i.quantity })))

  const fetchClientSecret = useCallback(() => startCheckoutSession(snapshot.current), [])

  return (
    <div id="checkout" className="rounded-sm bg-white p-1">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
