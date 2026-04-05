import Link from "next/link"
import { UtensilsCrossed } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-black bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md border-2 border-black bg-orange-500">
            <UtensilsCrossed className="size-4 text-white" />
          </div>
          <span className="font-black">UAX-Eats</span>
        </div>

        <nav className="flex gap-6 text-sm font-bold" aria-label="Footer navigation">
          <Link href="/" className="hover:text-orange-500 hover:underline decoration-2 underline-offset-4">
            Home
          </Link>
          <Link href="/orders" className="hover:text-orange-500 hover:underline decoration-2 underline-offset-4">
            My Orders
          </Link>
          <Link href="/dashboard" className="hover:text-orange-500 hover:underline decoration-2 underline-offset-4">
            Dashboard
          </Link>
        </nav>

        <p className="text-sm text-muted-foreground">
          {"UAX-Eats \u00A9 2026. Cloud-Native Delivery."}
        </p>
      </div>
    </footer>
  )
}
