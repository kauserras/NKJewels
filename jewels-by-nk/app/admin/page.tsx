import { AdminLogin } from "@/components/admin/admin-login"
import { AdminTabs } from "@/components/admin/admin-tabs"
import { getAllReviews, getInquiries, isAuthed } from "@/app/actions/admin"

export const metadata = {
  title: "Atelier Admin | NK Jewels",
  robots: { index: false, follow: false },
}

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const authed = await isAuthed()

  if (!authed) {
    return (
      <main className="min-h-screen bg-background">
        <AdminLogin />
      </main>
    )
  }

  const [inquiries, reviews] = await Promise.all([getInquiries(), getAllReviews()])

  return (
    <main className="min-h-screen bg-background">
      <AdminTabs inquiries={inquiries} reviews={reviews} />
    </main>
  )
}
