"use server"

import { db } from "@/lib/db"
import { bridalInquiries } from "@/lib/db/schema"
import { notifyBridalInquiry } from "@/lib/notify"

export type BridalInquiryResult = { ok: true } | { ok: false; error: string }

export async function submitBridalInquiry(formData: FormData): Promise<BridalInquiryResult> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const eventDate = String(formData.get("eventDate") ?? "").trim()
  const budget = String(formData.get("budget") ?? "").trim()
  const vision = String(formData.get("vision") ?? "").trim()

  // Server-side validation
  if (name.length < 2) return { ok: false, error: "Please enter your name." }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." }
  if (vision.length < 10) {
    return { ok: false, error: "Please share a little more about the design you have in mind." }
  }

  try {
    await db.insert(bridalInquiries).values({
      name,
      email,
      phone: phone || null,
      eventDate: eventDate || null,
      budget: budget || null,
      vision,
    })

    // Email the atelier. Never block the customer on email delivery —
    // the inquiry is already safely saved above.
    await notifyBridalInquiry({ name, email, phone, eventDate, budget, vision })

    return { ok: true }
  } catch (err) {
    console.log("[v0] bridal inquiry insert failed:", err instanceof Error ? err.message : err)
    return { ok: false, error: "Something went wrong saving your request. Please try again." }
  }
}
