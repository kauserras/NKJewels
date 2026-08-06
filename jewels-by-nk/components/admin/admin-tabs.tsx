"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { logout } from "@/app/actions/admin"
import { InquiriesDashboard } from "@/components/admin/inquiries-dashboard"
import { ReviewsModeration } from "@/components/admin/reviews-moderation"

type Inquiry = React.ComponentProps<typeof InquiriesDashboard>["inquiries"][number]
type Review = React.ComponentProps<typeof ReviewsModeration>["reviews"][number]

export function AdminTabs({ inquiries, reviews }: { inquiries: Inquiry[]; reviews: Review[] }) {
  const router = useRouter()
  const [tab, setTab] = useState<"inquiries" | "reviews">("inquiries")

  const pendingReviews = reviews.filter((r) => !r.approved).length

  async function onLogout() {
    await logout()
    router.refresh()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-maroon">Atelier Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage bridal inquiries and customer reviews</p>
        </div>
        <button
          onClick={onLogout}
          className="rounded-sm border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
        >
          Sign out
        </button>
      </div>

      <div className="mt-6 flex gap-1 border-b border-border">
        <TabButton label={`Inquiries (${inquiries.length})`} active={tab === "inquiries"} onClick={() => setTab("inquiries")} />
        <TabButton
          label={`Reviews${pendingReviews > 0 ? ` (${pendingReviews} pending)` : ""}`}
          active={tab === "reviews"}
          onClick={() => setTab("reviews")}
        />
      </div>

      <div className="mt-6">
        {tab === "inquiries" ? (
          <InquiriesDashboard inquiries={inquiries} />
        ) : (
          <ReviewsModeration reviews={reviews} />
        )}
      </div>
    </div>
  )
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
        active ? "border-maroon text-maroon" : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  )
}
