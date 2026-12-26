import { pageOg } from "@/lib/og"

// page.jsx is a client component and cannot export metadata, so the canonical lives here.
export const metadata = { alternates: { canonical: "https://www.siscosteelproducts.com/terms-and-conditions" }, openGraph: pageOg.terms }

export default function TermsLayout({ children }) {
  return children
}
