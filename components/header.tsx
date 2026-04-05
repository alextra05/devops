"use client"

import Link from "next/link"
import { useState } from "react"
import {
  UtensilsCrossed,
  ShoppingCart,
  Menu,
  X,
  User,
  ClipboardList,
  LayoutDashboard,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useCart } from "@/components/cart-provider"

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/orders", label: "My Orders", icon: ClipboardList },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { getCartItemsCount } = useCart()
  const cartItemCount = getCartItemsCount()

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-md border-2 border-black bg-orange-500 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <UtensilsCrossed className="size-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-tight">
            UAX-Eats
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button
                variant="ghost"
                className="gap-2 font-bold text-black hover:bg-orange-100"
              >
                <link.icon className="size-4" />
                {link.label}
              </Button>
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <Link href="/cart">
            <Button
              variant="outline"
              size="icon"
              className="relative border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            >
              <ShoppingCart className="size-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 size-5 items-center justify-center rounded-full border-2 border-black bg-orange-500 p-0 text-[10px] font-black text-white">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </Badge>
              )}
              <span className="sr-only">Shopping cart</span>
            </Button>
          </Link>

          {/* User avatar (desktop) */}
          <div className="hidden md:block">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            >
              <User className="size-5" />
              <span className="sr-only">Account</span>
            </Button>
          </div>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="outline"
                size="icon"
                className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                {mobileOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-l-4 border-black">
              <SheetHeader>
                <SheetTitle className="text-left font-black">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 border-2 border-black py-6 text-base font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-orange-100"
                    >
                      <link.icon className="size-5" />
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
