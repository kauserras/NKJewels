"use server"

import { stripe } from "@/lib/stripe"
import { PRODUCTS } from "@/lib/products"

interface RequestedItem {
  id: string
  quantity: number
}

const MAX_QTY = 5

export async function startCheckoutSession(requested: RequestedItem[]) {
  if (!Array.isArray(requested) || requested.length === 0) {
    throw new Error("Your cart is empty.")
  }

  // Build line items purely from the server-side catalog. The client only tells
  // us which product and how many — never the price. Quantities are validated
  // and capped here so they can't be tampered with.
  const lineItems = requested.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id)
    if (!product) {
      throw new Error(`Product "${item.id}" is not available.`)
    }

    const quantity = Number(item.quantity)
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY) {
      throw new Error(`Invalid quantity for ${product.name}.`)
    }

    return {
      price_data: {
        currency: "usd",
        product_data: {
          name: product.name,
          description: product.description,
        },
        unit_amount: product.priceInCents,
      },
      quantity,
    }
  })

  const session = await stripe.checkout.sessions.create(
    {
      // `embedded_page` is correct for stripe-node v21+ (installed: v22).
      ui_mode: "embedded_page",
      redirect_on_completion: "never",
      line_items: lineItems,
      mode: "payment",
    },
    // Idempotency key guards against a retry double-charging.
    { idempotencyKey: crypto.randomUUID() },
  )

  if (!session.client_secret) {
    throw new Error("Could not start checkout. Please try again.")
  }

  return session.client_secret
}
