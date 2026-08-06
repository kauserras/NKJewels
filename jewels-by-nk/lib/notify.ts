import { Resend } from "resend"

// Where new bridal inquiries are emailed.
const NOTIFY_TO = "kauserras@gmail.com"

type InquiryEmail = {
  name: string
  email: string
  phone?: string | null
  eventDate?: string | null
  budget?: string | null
  vision: string
}

// Sends an email notification for a new bridal inquiry.
// Gracefully no-ops (returns false) if RESEND_API_KEY is not configured,
// so the inquiry is still saved even when email isn't set up yet.
export async function notifyBridalInquiry(inquiry: InquiryEmail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.log("[v0] RESEND_API_KEY not set — skipping email notification.")
    return false
  }

  try {
    const resend = new Resend(apiKey)
    const { name, email, phone, eventDate, budget, vision } = inquiry

    await resend.emails.send({
      // Resend's shared onboarding sender works without domain verification.
      from: "NK Jewels <onboarding@resend.dev>",
      to: NOTIFY_TO,
      replyTo: email,
      subject: `New bridal inquiry from ${name}`,
      html: `
        <div style="font-family: Georgia, serif; color: #2b1a12; line-height: 1.6;">
          <h2 style="color: #6b1f2a;">New Custom Bridal Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
          ${eventDate ? `<p><strong>Event date:</strong> ${escapeHtml(eventDate)}</p>` : ""}
          ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ""}
          <p><strong>Vision:</strong></p>
          <p style="white-space: pre-wrap; background: #f7f2e9; padding: 12px; border-radius: 4px;">${escapeHtml(vision)}</p>
        </div>
      `,
    })
    return true
  } catch (err) {
    console.log("[v0] bridal inquiry email failed:", err instanceof Error ? err.message : err)
    return false
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}
