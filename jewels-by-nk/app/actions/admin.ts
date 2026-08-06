"use server"

import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"
import { desc, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { bridalInquiries, reviews } from "@/lib/db/schema"

const SESSION_COOKIE = "nk_admin"

// Simple password gate. On success we set an httpOnly cookie so the
// admin doesn't have to re-enter the password on every action.
export async function login(password: string): Promise<{ ok: boolean; error?: string }> {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) {
    return { ok: false, error: "Admin password is not configured." }
  }
  if (password !== expected) {
    return { ok: false, error: "Incorrect password." }
  }
  const store = await cookies()
  store.set(SESSION_COOKIE, expected, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  })
  return { ok: true }
}

export async function logout() {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
}

export async function isAuthed(): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return false
  const store = await cookies()
  return store.get(SESSION_COOKIE)?.value === expected
}

async function assertAuthed() {
  if (!(await isAuthed())) throw new Error("Unauthorized")
}

export async function getInquiries() {
  await assertAuthed()
  return db.select().from(bridalInquiries).orderBy(desc(bridalInquiries.createdAt))
}

export async function updateInquiryStatus(id: number, status: string) {
  await assertAuthed()
  await db.update(bridalInquiries).set({ status }).where(eq(bridalInquiries.id, id))
  revalidatePath("/admin")
}

export async function deleteInquiry(id: number) {
  await assertAuthed()
  await db.delete(bridalInquiries).where(eq(bridalInquiries.id, id))
  revalidatePath("/admin")
}

export async function getAllReviews() {
  await assertAuthed()
  return db.select().from(reviews).orderBy(desc(reviews.createdAt))
}

export async function setReviewApproval(id: number, approved: boolean) {
  await assertAuthed()
  await db.update(reviews).set({ approved }).where(eq(reviews.id, id))
  revalidatePath("/admin")
  revalidatePath("/")
}

export async function deleteReview(id: number) {
  await assertAuthed()
  await db.delete(reviews).where(eq(reviews.id, id))
  revalidatePath("/admin")
  revalidatePath("/")
}
