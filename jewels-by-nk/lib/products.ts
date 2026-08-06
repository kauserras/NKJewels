export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  category: "Necklace Sets" | "Earrings"
  stone: "Ruby" | "Emerald" | "Pearl" | "Turquoise" | "Navratna" | "Polki" | "Amethyst"
  color: "Red" | "Green" | "Turquoise" | "Pearl White" | "Multicolor" | "Gold" | "Purple"
  images: string[]
}

// Source of truth for the NK Jewels catalog. All product UI reads from here,
// and checkout looks up prices from this array server-side so they can't be tampered with.
export const PRODUCTS: Product[] = [
  {
    id: "gulnar-ruby-necklace-set",
    name: "Gulnar Ruby Blossom Set",
    description:
      "A regal Jadau necklace with floral motifs set in rubies and seed pearls, finished with faceted ruby bead drops. Includes matching drop earrings.",
    priceInCents: 1000,
    category: "Necklace Sets",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/36efec76-3e4c-4b27-9c9e-5c0684445f00-1Y3hME5URFEMT2raQFsu5UGUb38lIW.jpeg",
    ],
  },
  {
    id: "moti-pearl-blossom-set",
    name: "Moti Pearl Blossom Set",
    description:
      "Delicate gold flowers cradle clusters of tiny river pearls, trailing into a soft pearl fringe. A timeless bridal Jadau set with matching earrings.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Pearl",
    color: "Pearl White",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a4360b8d-a1cb-42cc-b532-17b9c46b4bcd-iBXQyz5WePHbXaW1rpz6Xk7YylxacZ.jpeg",
    ],
  },
  {
    id: "firoza-chandbali-earrings",
    name: "Firoza Chandbali Earrings",
    description:
      "Teardrop chandbali earrings in filigree gold, hand-set with carved turquoise and encircled by seed pearls, finished with a pearl and gold ghungroo fringe.",
    priceInCents: 2000,
    category: "Earrings",
    stone: "Turquoise",
    color: "Turquoise",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2c713d24-bcd0-4847-b921-0138ff0d57e5-muvfXhYiYNOo3QP8PXFkTt1wELrIjj.jpeg",
    ],
  },
  {
    id: "zamurrud-chandbali-earrings",
    name: "Zamurrud Chandbali Earrings",
    description:
      "Layered chand-shaped earrings alive with emerald-green stones and seed pearls, cascading into faceted green bead drops. A statement of Hyderabadi craft.",
    priceInCents: 1000,
    category: "Earrings",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cdcbbaf8-500c-4b59-87b9-9f8c7a0fa855-Mhw4Leh3gutQsxNyRrJeNZJf7hIONo.jpeg",
    ],
  },
  {
    id: "shahi-ruby-polki-set",
    name: "Shahi Ruby Polki Set",
    description:
      "Paisley links studded with uncut polki and rubies, hung with ruby bead drops, paired with a grand chandbali pendant. Truly a set fit for royalty.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Polki",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6e6cab9f-23c9-4116-b324-706a269c8189-NKsjm4V2bv8P2KGkDWLzrrEXqYM6ll.jpeg",
    ],
  },
  {
    id: "navratna-chandbali-earrings",
    name: "Navratna Chandbali Earrings",
    description:
      "The nine auspicious stones — ruby, emerald, sapphire and more — set across a tiered chandbali, framed by pearls and a lush pearl fringe.",
    priceInCents: 2000,
    category: "Earrings",
    stone: "Navratna",
    color: "Multicolor",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8612015b-bdc9-427d-a630-0f22e2c63677-jMvX7iuXCCymL5kxzn4fMnUNGhUqgS.jpeg",
    ],
  },
  {
    id: "zamurrud-blossom-necklace-set",
    name: "Zamurrud Blossom Set",
    description:
      "Open gold flowers set with emerald-green stones and pearls, dropping into faceted green beads. A fresh, elegant Jadau set with matching earrings.",
    priceInCents: 1000,
    category: "Necklace Sets",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cca753be-6b70-4b6e-b502-967bd962b7ff-m5IMnWuUyxOIH0AGuqQPWiUrZzGUIe.jpeg",
    ],
  },
  {
    id: "navratna-blossom-necklace-set",
    name: "Navratna Blossom Set",
    description:
      "A joyful multi-stone necklace where every flower blooms in a different gem, finished with pearl drops. Includes matching tiered earrings.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Navratna",
    color: "Multicolor",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/351ed37d-dd1e-4f23-946c-45517fcdcc73-U56tKgga30ao7BCEIQ5QLVf3poxEoF.jpeg",
    ],
  },
  {
    id: "noor-polki-necklace-set",
    name: "Noor Polki Necklace Set",
    description:
      "Radiant uncut polki stones set in paisley gold links, edged with a fine pearl fringe and paired with grand chandbali earrings.",
    priceInCents: 2000,
    category: "Necklace Sets",
    stone: "Polki",
    color: "Pearl White",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1152f5e4-cc3e-48ab-bee6-cce50bd62062-5UJczq59hG4oyih2Mbsz4SGo2RpQ8l.jpeg",
    ],
  },
  {
    id: "moti-teardrop-earrings",
    name: "Moti Teardrop Earrings",
    description:
      "Hollow teardrop earrings in polished gold, scattered with seed pearls around a pear-shaped centre, finished with a full pearl ghungroo fringe.",
    priceInCents: 1000,
    category: "Earrings",
    stone: "Pearl",
    color: "Pearl White",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1fd72ebe-417b-44d1-a64a-1c9dc803b510-uMPPZ7dIR8fRYYY28ACBspi8BrkWrW.jpeg",
    ],
  },
  {
    id: "zamurrud-teardrop-earrings",
    name: "Zamurrud Teardrop Earrings",
    description:
      "Teardrop earrings in filigree gold set with emerald-green stones and pearls, trailing faceted green bead drops. Light to wear, rich to behold.",
    priceInCents: 1500,
    category: "Earrings",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8e24bdeb-5825-4377-8e79-8f606250592d-QGb4NUYmSWlyDGcqRuIzgxeUv8aUdk.jpeg",
    ],
  },
  {
    id: "firoza-grand-chandbali",
    name: "Firoza Grand Chandbali",
    description:
      "Double-tiered chandbali earrings in openwork gold, dotted with turquoise and seed pearls, finished with a generous pearl drop fringe.",
    priceInCents: 2000,
    category: "Earrings",
    stone: "Turquoise",
    color: "Turquoise",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/60ad92bf-1675-452f-988b-4330dec9bd58-nhWY9tgGI1p5Tq4HL98VMvoQkqJWOk.jpeg",
    ],
  },
  {
    id: "zamurrud-emerald-choker-set",
    name: "Zamurrud Emerald Choker Set",
    description:
      "A rich emerald-and-crystal choker of paisley links dripping with green bead drops, paired with grand chandbali earrings. Adjustable dori closure.",
    priceInCents: 1000,
    category: "Necklace Sets",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/29e1813f-3a65-4771-8e06-e1c55a4acb31-1YGoUXYKP26GL17td5ERBhQWmlesb2.jpeg",
    ],
  },
  {
    id: "moti-jadau-chandbali",
    name: "Moti Jadau Chandbali",
    description:
      "Grand double-crescent chandbali earrings entirely encrusted with seed pearls and finished with a lavish pearl fringe. Bridal-worthy statement pieces.",
    priceInCents: 1500,
    category: "Earrings",
    stone: "Pearl",
    color: "Pearl White",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/beabb480-66d5-4eb9-b506-521860b9ec93-hHUeAZYZshu7HIExKpKul9eDS11Uh4.jpeg",
    ],
  },
  {
    id: "zeenat-emerald-pearl-set",
    name: "Zeenat Emerald Pearl Set",
    description:
      "A dainty emerald-and-crystal cluster necklace strung on a fine pearl chain with pearl drops, paired with petite matching earrings. Everyday elegance.",
    priceInCents: 2000,
    category: "Necklace Sets",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ebb80d10-2163-480f-8dbc-682223fc135b-i7blIYGtcIceP85NTFsIsheIdccijI.jpeg",
    ],
  },
  {
    id: "laali-ruby-chandbali-tikka-set",
    name: "Laali Ruby Chandbali & Tikka Set",
    description:
      "A matched maang-tikka and chandbali earrings hand-set with rubies and uncut stones, framed by seed pearls and finished with ruby bead and pearl drops.",
    priceInCents: 1000,
    category: "Earrings",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/22813fde-69ce-43dd-8659-77adfe0aed55-rjYT3BiewUeuoNELXYX0GaMlwxo7O7.jpeg",
    ],
  },
  {
    id: "navratna-moti-choker-set",
    name: "Navratna Moti Choker Set",
    description:
      "A regal choker of nine-gem flowers laid over multi-strand pearls, dripping with pearl fringe, paired with grand navratna chandbali earrings.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Navratna",
    color: "Multicolor",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/724851ba-67ec-41a4-be74-4e29f5b5d1a5-p0MnUGpZKFvJIQg0tI6Vmyf0Gu9fJH.jpeg",
    ],
  },
  {
    id: "zamurrud-bead-choker-set",
    name: "Zamurrud Bead Choker Set",
    description:
      "Multi-strand emerald-green beads anchored by an ornate polki flower, with a chandbali drop pendant and matching statement earrings. Adjustable dori.",
    priceInCents: 2000,
    category: "Necklace Sets",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9e6017fa-6f68-49e1-897b-058ec5d325de-DCiaHNsGgtov0p7TU4Uah5bSNits0j.jpeg",
    ],
  },
  {
    id: "zamurrud-crescent-earrings",
    name: "Zamurrud Crescent Earrings",
    description:
      "Double-crescent chandbali earrings set with emerald-green stones and uncut polki, finished with green bead drops and a pearl fringe.",
    priceInCents: 1000,
    category: "Earrings",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/0c9901e8-87a1-447a-89c7-3acace6d4d02-qQzFePbTKDSEvpojSNoh1XGJ4fQur4.jpeg",
    ],
  },
  {
    id: "gulzar-ruby-emerald-chandbali",
    name: "Gulzar Ruby & Emerald Chandbali",
    description:
      "Bold floral chandbali earrings alive with ruby and emerald stones, hung with emerald and ruby beads and a delicate pearl fringe. A true statement pair.",
    priceInCents: 1500,
    category: "Earrings",
    stone: "Navratna",
    color: "Multicolor",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6f493443-3c68-4db5-9bb2-5ce50bd0a348-6lc04BiKmb5zMt5V5qrSDDrtEZx91h.jpeg",
    ],
  },
  {
    id: "laali-ruby-polki-chandbali",
    name: "Laali Ruby Polki Chandbali",
    description:
      "Grand double-crescent chandbali earrings set with rubies and uncut polki, finished with ruby bead drops and clusters of seed pearls.",
    priceInCents: 2000,
    category: "Earrings",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6074449d-965b-454c-8293-4a6e0d047a16-4rSYgEux3Xs0E25fGpEyNEjaJAXZqF.jpeg",
    ],
  },
  {
    id: "zamurrud-bead-rani-haar-set",
    name: "Zamurrud Bead Rani Haar Set",
    description:
      "A long emerald-bead haar with an ornate polki flower and chandbali drop, paired with matching cascading earrings. Opulent green-and-gold grandeur.",
    priceInCents: 1000,
    category: "Necklace Sets",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3602fc5d-c2df-41db-8f46-bdc83aabeb80-U6NYeVZRmNylMK2rIuJaMOyx6hBTMv.jpeg",
    ],
  },
  {
    id: "shahi-navratna-bridal-collection",
    name: "Shahi Navratna Bridal Collection",
    description:
      "A curated bridal grouping of chandbali earrings and matching maang-tikka in ruby, emerald and uncut stones, all edged with lavish pearl and bead fringes.",
    priceInCents: 1500,
    category: "Earrings",
    stone: "Navratna",
    color: "Multicolor",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3b709720-6f36-41ea-9e62-258226a83a91-8VV0Xso7pzYru7zx9agcO0CO9BNzGl.jpeg",
    ],
  },
  {
    id: "laali-ruby-blossom-pearl-set",
    name: "Laali Ruby Blossom Pearl Set",
    description:
      "Ruby-and-crystal flower clusters strung on a fine pearl chain with pearl drops, paired with matching two-flower earrings. Graceful and light to wear.",
    priceInCents: 2000,
    category: "Necklace Sets",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/31e2b592-a6cb-4058-9d62-9143eb349ce7-EykOE9DCOgzVyKL3wddwxIHUpCU7cy.jpeg",
    ],
  },
  {
    id: "banafsha-amethyst-chandbali",
    name: "Banafsha Amethyst Chandbali",
    description:
      "Rare double-crescent chandbali earrings set with violet amethyst and uncut stones, finished with amethyst bead drops and clusters of seed pearls.",
    priceInCents: 1000,
    category: "Earrings",
    stone: "Amethyst",
    color: "Purple",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2a247e7d-a5c7-4c45-92bd-b76a7c8d69f1-40ZHAkmBREhhVrDTwKaXb1vDnwuwKO.jpeg",
    ],
  },
  {
    id: "noor-polki-choker-tikka-set",
    name: "Noor Polki Choker & Tikka Set",
    description:
      "A luminous uncut-polki choker with a pearl-drop fringe, complete with matching chandbali earrings and maang-tikka. A classic white-and-gold bridal set.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Polki",
    color: "Pearl White",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/16cc0596-56b2-4f5a-bbb5-19710022037b-fyXxFZF6BqioMkgjFU7hfCqAPC1Sj0.jpeg",
    ],
  },
  {
    id: "noor-polki-chandbali-tikka",
    name: "Noor Polki Chandbali & Tikka",
    description:
      "Champagne-toned uncut polki chandbali earrings with a matching maang-tikka, each framed by faceted stones and finished with soft pearl drops.",
    priceInCents: 2000,
    category: "Earrings",
    stone: "Polki",
    color: "Gold",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/b325a5ec-6ba0-451c-9637-b76e276535bd-PFhMoYMhKgGwe0Dy3gBHGjC3SNTGqN.jpeg",
    ],
  },
  {
    id: "laali-ruby-crescent-chandbali",
    name: "Laali Ruby Crescent Chandbali",
    description:
      "Double-crescent chandbali earrings encrusted with rubies and uncut polki, cascading into ruby bead drops and clusters of river pearls.",
    priceInCents: 1000,
    category: "Earrings",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fa9f495c-137b-4a29-8ecf-6f23f7bde8f4-8fpy1oPhomPRSjitZ2EGhtVLUYkRr6.jpeg",
    ],
  },
  {
    id: "noor-uncut-pearl-chain-set",
    name: "Noor Uncut Pearl Chain Set",
    description:
      "Uncut-stone flower clusters strung on a fine pearl chain with pearl-bunch drops, paired with matching two-flower earrings. Understated bridal shine.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Polki",
    color: "Pearl White",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/f67666d6-0db8-414b-843e-9e461caeec62-XHuc7zEpZv8fagZx8mQpw03Zet3vK6.jpeg",
    ],
  },
  {
    id: "laali-ruby-bead-choker-set",
    name: "Laali Ruby Bead Choker Set",
    description:
      "Multi-strand deep-red ruby beads anchored by an ornate polki flower with a chandbali drop, paired with grand matching earrings. Adjustable dori closure.",
    priceInCents: 2000,
    category: "Necklace Sets",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/85db9936-a06c-4d72-a6fb-c33ba435596b-foewvXyWfZokz180TlnXsTB6VYawz8.jpeg",
    ],
  },
  {
    id: "navratna-triple-layer-set",
    name: "Navratna Triple Layer Set",
    description:
      "A three-tiered flower necklace blending emerald, ruby and uncut stones over pearl strands with a full pearl fringe, paired with matching stud earrings.",
    priceInCents: 1000,
    category: "Necklace Sets",
    stone: "Navratna",
    color: "Multicolor",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30f02c8e-3c3f-44cb-8493-ae02d5f4804b-guAnyCYo04SrGEk7lLcFYIs63zU7r1.jpeg",
    ],
  },
  {
    id: "laali-ruby-rani-haar-set",
    name: "Laali Ruby Rani Haar Set",
    description:
      "A long ruby-and-polki rani haar edged with ruby bead and pearl fringe, complete with matching chandbali earrings and maang-tikka. A full bridal statement.",
    priceInCents: 1500,
    category: "Necklace Sets",
    stone: "Ruby",
    color: "Red",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/744abadb-030c-45da-b2a2-15317e6a6288-BRmxmxAkaAvSrC67h0Jxbbuc3GL9ga.jpeg",
    ],
  },
  {
    id: "zamurrud-grand-chandbali",
    name: "Zamurrud Grand Chandbali",
    description:
      "Grand double-crescent chandbali earrings set with emerald-green stones and uncut polki, finished with oval green bead drops and a pearl fringe.",
    priceInCents: 2000,
    category: "Earrings",
    stone: "Emerald",
    color: "Green",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2e86ec33-a4cf-4fce-8539-afd3ee004751-GvHYb466CjSk2SD21r458UqYrryq2t.jpeg",
    ],
  },
]

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(priceInCents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(priceInCents / 100)
}
