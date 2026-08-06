import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Collection } from "@/components/collection"
import { BridalCustom } from "@/components/bridal-custom"
import { Reviews } from "@/components/reviews"
import { Heritage } from "@/components/heritage"
import { SiteFooter } from "@/components/site-footer"
import { CartDrawer } from "@/components/cart-drawer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Collection />
        <BridalCustom />
        <Reviews />
        <Heritage />
      </main>
      <SiteFooter />
      <CartDrawer />
    </>
  )
}
