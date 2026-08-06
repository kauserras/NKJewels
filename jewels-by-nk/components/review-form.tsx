"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { submitReview } from "@/app/actions/reviews"

export function ReviewForm() {
  const [rating, setRating] = useState(5)
  const [hover, setHover] = useState(0)
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setStatus("submitting")
    const formData = new FormData(e.currentTarget)
    formData.set("rating", String(rating))
    const result = await submitReview(formData)
    if (result.ok) {
      setStatus("done")
    } else {
      setError(result.error)
      setStatus("idle")
    }
  }

  if (status === "done") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-sm border border-gold/40 bg-background p-8 text-center">
        <div className="mb-3 flex text-gold">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-gold" />
          ))}
        </div>
        <h3 className="font-serif text-2xl text-maroon">Thank you</h3>
        <p className="mt-2 text-sm font-light leading-relaxed text-foreground/70">
          Your review has been received and will appear here once our atelier approves it.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-gold/40 bg-background p-6 shadow-sm md:p-8"
    >
      <h3 className="font-serif text-2xl text-maroon">Share your experience</h3>
      <p className="mt-1 text-sm font-light text-foreground/70">
        We would love to hear about your NK Jewels piece.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <div>
          <span className="mb-1.5 block text-xs font-light uppercase tracking-[0.15em] text-muted-foreground">
            Your rating
          </span>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => {
              const value = i + 1
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setHover(value)}
                  onMouseLeave={() => setHover(0)}
                  aria-label={`${value} star${value === 1 ? "" : "s"}`}
                  className="p-0.5"
                >
                  <Star
                    className={`size-6 transition-colors ${
                      value <= (hover || rating) ? "fill-gold text-gold" : "text-gold/40"
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-light uppercase tracking-[0.15em] text-muted-foreground">
              Full name
            </span>
            <input
              name="name"
              required
              className="rounded-sm border border-gold/40 bg-secondary/40 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-light uppercase tracking-[0.15em] text-muted-foreground">
              Location <span className="normal-case">(optional)</span>
            </span>
            <input
              name="location"
              placeholder="City, Country"
              className="rounded-sm border border-gold/40 bg-secondary/40 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-light uppercase tracking-[0.15em] text-muted-foreground">
            Your review
          </span>
          <textarea
            name="body"
            required
            rows={4}
            placeholder="Tell us about the piece and your experience..."
            className="resize-none rounded-sm border border-gold/40 bg-secondary/40 px-3 py-2.5 text-sm outline-none focus:border-gold"
          />
        </label>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-1 inline-flex items-center justify-center rounded-sm bg-maroon px-6 py-3 text-sm font-light uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "submitting" ? "Submitting..." : "Submit review"}
        </button>
      </div>
    </form>
  )
}
