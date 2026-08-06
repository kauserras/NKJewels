"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { deleteInquiry, updateInquiryStatus } from "@/app/actions/admin"

type Inquiry = {
  id: number
  name: string
  email: string
  phone: string | null
  eventDate: string | null
  budget: string | null
  vision: string
  status: string
  createdAt: Date
}

const STATUSES = ["new", "in progress", "quoted", "confirmed", "closed"] as const

const STATUS_STYLES: Record<string, string> = {
  new: "bg-gold/20 text-maroon border-gold/40",
  "in progress": "bg-blue-100 text-blue-800 border-blue-200",
  quoted: "bg-purple-100 text-purple-800 border-purple-200",
  confirmed: "bg-emerald/15 text-emerald border-emerald/30",
  closed: "bg-muted text-muted-foreground border-border",
}

export function InquiriesDashboard({ inquiries }: { inquiries: Inquiry[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [filter, setFilter] = useState<string>("all")

  const filtered = filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter)

  const counts = inquiries.reduce<Record<string, number>>((acc, i) => {
    acc[i.status] = (acc[i.status] ?? 0) + 1
    return acc
  }, {})

  function setStatus(id: number, status: string) {
    startTransition(async () => {
      await updateInquiryStatus(id, status)
      router.refresh()
    })
  }

  function remove(id: number) {
    if (!confirm("Delete this inquiry permanently?")) return
    startTransition(async () => {
      await deleteInquiry(id)
      router.refresh()
    })
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <FilterChip label={`All (${inquiries.length})`} active={filter === "all"} onClick={() => setFilter("all")} />
        {STATUSES.map((s) => (
          <FilterChip
            key={s}
            label={`${s} (${counts[s] ?? 0})`}
            active={filter === s}
            onClick={() => setFilter(s)}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">No inquiries in this view.</p>
      ) : (
        <div className="mt-6 grid gap-4">
          {filtered.map((inq) => (
            <article
              key={inq.id}
              className="rounded-sm border border-border bg-card p-5 shadow-sm md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl text-foreground">{inq.name}</h2>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <a href={`mailto:${inq.email}`} className="hover:text-maroon">
                      {inq.email}
                    </a>
                    {inq.phone ? <span>{inq.phone}</span> : null}
                  </div>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                    STATUS_STYLES[inq.status] ?? STATUS_STYLES.new
                  }`}
                >
                  {inq.status}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                {inq.eventDate ? (
                  <span>
                    <span className="text-muted-foreground">Event: </span>
                    {inq.eventDate}
                  </span>
                ) : null}
                {inq.budget ? (
                  <span>
                    <span className="text-muted-foreground">Budget: </span>
                    {inq.budget}
                  </span>
                ) : null}
                <span>
                  <span className="text-muted-foreground">Received: </span>
                  {new Date(inq.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-sm bg-secondary/50 p-4 text-sm leading-relaxed text-foreground">
                {inq.vision}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor={`status-${inq.id}`} className="text-sm text-muted-foreground">
                    Status
                  </label>
                  <select
                    id={`status-${inq.id}`}
                    value={inq.status}
                    disabled={isPending}
                    onChange={(e) => setStatus(inq.id, e.target.value)}
                    className="rounded-sm border border-input bg-background px-2 py-1.5 text-sm capitalize outline-none focus:border-gold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="capitalize">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => remove(inq.id)}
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

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
        active ? "border-maroon bg-maroon text-primary-foreground" : "border-border bg-card text-foreground hover:bg-secondary"
      }`}
    >
      {label}
    </button>
  )
}
