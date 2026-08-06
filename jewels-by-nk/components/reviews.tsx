import { Star } from "lucide-react"
import { getApprovedReviews } from "@/app/actions/reviews"
import { ReviewForm } from "@/components/review-form"

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex text-gold" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`size-4 ${i < rating ? "fill-gold" : "text-gold/30"}`} />
      ))}
    </div>
  )
}

export async function Reviews() {
  const reviews = await getApprovedReviews()

  return (
    <section id="reviews" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold/50" />
            <span className="text-xs font-light uppercase tracking-[0.35em]">Kind Words</span>
            <span className="h-px w-10 bg-gold/50" />
          </div>
          <h2 className="font-serif text-4xl font-medium text-maroon text-balance md:text-5xl">
            Loved by our patrons
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {reviews.length === 0 ? (
              <p className="col-span-full text-center font-light text-muted-foreground">
                Be the first to share your experience.
              </p>
            ) : (
              reviews.map((review) => (
                <figure
                  key={review.id}
                  className="flex flex-col rounded-sm border border-gold/30 bg-secondary/40 p-6"
                >
                  <Stars rating={review.rating} />
                  <blockquote className="mt-3 flex-1 text-sm font-light italic leading-relaxed text-foreground/85">
                    {`"${review.body}"`}
                  </blockquote>
                  <figcaption className="mt-4 border-t border-gold/20 pt-3">
                    <div className="font-serif text-lg text-maroon">{review.name}</div>
                    {review.location && (
                      <div className="text-xs font-light uppercase tracking-[0.1em] text-muted-foreground">
                        {review.location}
                      </div>
                    )}
                  </figcaption>
                </figure>
              ))
            )}
          </div>

          <ReviewForm />
        </div>
      </div>
    </section>
  )
}
