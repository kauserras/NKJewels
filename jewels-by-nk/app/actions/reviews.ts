"use server"

import { desc, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { reviews } from "@/lib/db/schema"

export type ReviewResult = { ok: true } | { ok: false; error: string }

// Public: only approved reviews are ever returned to the storefront.
export async function getApprovedReviews() {
  return db.select().from(reviews).where(eq(reviews.approved, true)).orderBy(desc(reviews.createdAt))
}

export async function submitReview(formData: FormData): Promise<ReviewResult> {
  const name = String(formData.get("name") ?? "").trim()
  const location = String(formData.get("location") ?? "").trim()
  const ratingRaw = Number(formData.get("rating") ?? 5)
  const body = String(formData.get("body") ?? "").trim()

  // Server-side validation
  if (name.length < 2) return { ok: false, error: "Please enter your name." }
  const rating = Number.isInteger(ratingRaw) ? Math.min(5, Math.max(1, ratingRaw)) : 5
  if (body.length < 10) return { ok: false, error: "Please share a little more about your experience." }

  try {
    // New reviews start unapproved; the atelier approves them before they show.
    await db.insert(reviews).values({
      name,
      location: location || null,
      rating,
      body,
      approved: false,
    })
    return { ok: true }
  } catch (err) {
    console.log("[v0] review insert failed:", err instanceof Error ? err.message : err)
    return { ok: false, error: "Something went wrong saving your review. Please try again." }
  }
}
