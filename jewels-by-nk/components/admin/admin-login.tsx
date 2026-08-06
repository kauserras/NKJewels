"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { login } from "@/app/actions/admin"

export function AdminLogin() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPending(true)
    setError(null)
    const res = await login(password)
    setPending(false)
    if (res.ok) {
      router.refresh()
    } else {
      setError(res.error ?? "Something went wrong.")
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-sm border border-border bg-card p-8 shadow-sm"
      >
        <h1 className="font-serif text-2xl text-maroon">Atelier Access</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Enter the admin password to view bridal commission inquiries.
        </p>
        <label htmlFor="admin-password" className="mt-6 block text-sm font-medium text-foreground">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
          required
        />
        {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-sm bg-maroon px-4 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-maroon/90 disabled:opacity-60"
        >
          {pending ? "Verifying…" : "Enter"}
        </button>
      </form>
    </div>
  )
}
