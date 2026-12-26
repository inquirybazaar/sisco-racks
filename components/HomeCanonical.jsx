"use client"
import { usePathname } from "next/navigation"

// Next 14's metadata API drops the trailing slash from a root-path canonical and og:url.
// The SEO sheet lists the homepage canonical as https://www.siscosteelproducts.com/ (with the slash),
// so the homepage canonical and og:url are rendered here exactly as written. All other pages use alternates.canonical.
export default function HomeCanonical() {
  const pathname = usePathname()
  if (pathname !== "/") return null
  return (
    <>
      <link rel="canonical" href="https://www.siscosteelproducts.com/" />
      <meta property="og:url" content="https://www.siscosteelproducts.com/" />
    </>
  )
}
