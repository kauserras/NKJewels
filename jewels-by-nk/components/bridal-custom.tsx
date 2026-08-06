"use client"

import { useState } from "react"
import { Gem, CalendarClock, Sparkles, Check, Loader2 } from "lucide-react"
import { submitBridalInquiry } from "@/app/actions/bridal"

const STEPS = [
  {
    icon: Sparkles,
    title: "Share your vision",
    body: "Tell us your colours, stones and the pieces you dream of — necklace, jhoomar, maang tikka, chooda and more.",
  },
  {
    icon: Gem,
    title: "Handcrafted to order",
    body: "Our karigars in Hyderabad hand-set every uncut stone and pearl into your one-of-a-kind bridal set.",
  },
  {
    icon: CalendarClock,
    title: "Reserved with advance notice",
    body: "Bespoke bridal sets need 8–12 weeks. Book early so your set is ready well before the big day.",
  },
]

export function BridalCustom() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setStatus("submitting")

    const formData = new FormData(e.currentTarget)
    const result = await submitBridalInquiry(formData)

    if (result.ok) {
      setStatus("success")
    } else {
      setError(result.error)
      setStatus("idle")
    }
  }

  return (
    <section id="bridal" className="scroll-mt-20 bg-maroon text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="mb-3 flex items-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-xs font-light uppercase tracking-[0.35em]">Bespoke Bridal</span>
          </div>
          <h2 className="font-serif text-4xl font-medium text-balance md:text-5xl">
            Your bridal set, designed just for you
          </h2>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-primary-foreground/80">
            For the bride who wants something entirely her own, we craft complete Jadau bridal sets to order.
            Because each piece is made by hand in Hyderabad, we ask for advance notice so your heirloom is
            ready in time.
          </p>

          <ul className="mt-10 space-y-6">
            {STEPS.map((step) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
                  <step.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-gold">{step.title}</h3>
                  <p className="mt-1 text-sm font-light leading-relaxed text-primary-foreground/75">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-sm border border-gold/30 bg-background/95 p-7 text-foreground shadow-2xl md:p-9">
          {status === "success" ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <span className="flex size-16 items-center justify-center rounded-full border border-gold text-gold">
                <Check className="size-8" />
              </span>
              <h3 className="mt-6 font-serif text-2xl text-maroon">Thank you</h3>
              <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-muted-foreground">
                Your commission request has been received. Our atelier will reach out shortly to begin
                designing your bridal set.
              </p>
            </div>
          ) : (
            <>
              <h3 className="font-serif text-2xl text-maroon">Begin your commission</h3>
              <p className="mt-2 text-sm font-light text-muted-foreground">
                Share a few details and our atelier will reach out to design your set.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
                <Field label="Full name">
                  <input
                    required
                    name="name"
                    className="w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="Your name"
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email">
                    <input
                      required
                      type="email"
                      name="email"
                      className="w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                      placeholder="you@email.com"
                    />
                  </Field>
                  <Field label="Phone (optional)">
                    <input
                      type="tel"
                      name="phone"
                      className="w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                      placeholder="+1 …"
                    />
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Wedding / event date">
                    <input
                      type="date"
                      name="eventDate"
                      className="w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    />
                  </Field>
                  <Field label="Budget (optional)">
                    <input
                      name="budget"
                      className="w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                      placeholder="e.g. $2,000–$5,000"
                    />
                  </Field>
                </div>
                <Field label="Describe your dream set">
                  <textarea
                    required
                    rows={4}
                    name="vision"
                    className="w-full resize-none rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="Colours, stones, pieces you'd like (necklace, jhoomar, tikka, chooda)…"
                  />
                </Field>

                {error && <p className="text-sm font-light text-destructive">{error}</p>}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-1 flex items-center justify-center gap-2 rounded-sm bg-maroon px-5 py-3 text-sm font-light uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-maroon/90 disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send inquiry"
                  )}
                </button>

                <p className="flex items-center gap-2 text-xs font-light text-muted-foreground">
                  <Check className="size-3.5 text-gold" />
                  We recommend booking 8–12 weeks before your event.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}
