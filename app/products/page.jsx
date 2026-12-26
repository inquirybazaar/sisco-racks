import CTA from "@/components/Cta"
import ProductGrid from "@/components/ProductGrid"
import ProductHead from "@/components/ProductHead"
import { pageSeo } from "@/lib/seo"
import { pageOg } from "@/lib/og"

// Meta for /products; category views (/products/slotted-angle-racks, mezzanine-floors, supermarket-racks, heavy-duty-racks) use their own.
export const metadata = {
  title: pageSeo.products.title,
  description: pageSeo.products.description,
  alternates: { canonical: "https://www.siscosteelproducts.com/products" },
  openGraph: pageOg.products,
}

export default function Products() {
  return (
    <>
      <ProductHead title="All Products" text="Filter by type, then send us the models you want and your bay sizes for a fixed quote." />
      <ProductGrid />
      <CTA/>
    </>
  )
}