"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Star } from "lucide-react"
import { deleteReview, setReviewApproval } from "@/app/actions/admin"

type Review = {
  id: number
  name: string
  location: string | null
  rating: number
  body: string
  approved: boolean
  createdAt: Date
}

export function ReviewsModeration({ reviews }: { reviews: Review[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all")

  const pendingCount = reviews.filter((r) => !r.approved).length
  const approvedCount = reviews.filter((r) => r.approved).length
  const filtered =
    filter === "all" ? reviews : filter === "pending" ? reviews.filter((r) => !r.approved) : reviews.filter((r) => r.approved)

  function approve(id: number, approved: boolean) {
    startTransition(async () => {
      await setReviewApproval(id, approved)
      router.refresh()
    })
  }

  function remove(id: number) {
    if (!confirm("Delete this review permanently?")) return
    startTransition(async () => {
      await deleteReview(id)
      router.refresh()
    })
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Chip label={`All (${reviews.length})`} active={filter === "all"} onClick={() => setFilter("all")} />
        <Chip label={`Pending (${pendingCount})`} active={filter === "pending"} onClick={() => setFilter("pending")} />
        <Chip label={`Approved (${approvedCount})`} active={filter === "approved"} onClick={() => setFilter("approved")} />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">No reviews in this view.</p>
      ) : (
        <div className="mt-6 grid gap-4">
          {filtered.map((review) => (
            <article key={review.id} className="rounded-sm border border-border bg-card p-5 shadow-sm md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl text-foreground">{review.name}</h2>
                  {review.location && <p className="text-sm text-muted-foreground">{review.location}</p>}
                  <div className="mt-1 flex text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`size-4 ${i < review.rating ? "fill-gold" : "text-gold/30"}`} />
                    ))}
                  </div>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    review.approved
                      ? "border-emerald/30 bg-emerald/15 text-emerald"
                      : "border-gold/40 bg-gold/20 text-maroon"
                  }`}
                >
                  {review.approved ? "Approved" : "Pending"}
                </span>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-sm bg-secondary/50 p-4 text-sm leading-relaxed text-foreground">
                {review.body}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {review.approved ? (
                  <button
                    onClick={() => approve(review.id, false)}
                    disabled={isPending}
                    className="rounded-sm border border-border px-4 py-2 text-sm transition-colors hover:bg-secondary disabled:opacity-60"
                  >
                    Unpublish
                  </button>
                ) : (
                  <button
                    onClick={() => approve(review.id, true)}
                    disabled={isPending}
                    className="rounded-sm bg-emerald px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    Approve &amp; publish
                  </button>
                )}
                <button
                  onClick={() => remove(review.id)}
                  disabled={isPending}
                  className="text-sm text-destructive transition-colors hover:underline disabled:opacity-60"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "border-maroon bg-maroon text-primary-foreground"
          : "border-border bg-card text-foreground hover:bg-secondary"
      }`}
    >
      {label}
    </button>
  )
}
