"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShoppingCart, ArrowLeft, Tag, PackageOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { CartItemRow } from "@/components/cart-item-row"
import { menuItems } from "@/lib/data"
import type { CartItem } from "@/lib/data"
import { toast } from "sonner"
import { useCart } from "@/components/cart-provider"

export default function CartPage() {
  const router = useRouter()
  const { cart, increment, decrement, remove, clearCart, getSubtotal } = useCart()
  const deliveryFee = 2.99

  const subtotal = getSubtotal()
  const total = subtotal > 0 ? subtotal + deliveryFee : 0

  function placeOrder() {
    toast.success("Order placed successfully!")
    clearCart()
    router.push("/orders/UAX-1042")
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-20 text-center">
        <div className="flex size-24 items-center justify-center rounded-full border-4 border-black bg-orange-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <PackageOpen className="size-12 text-orange-500" />
        </div>
        <h1 className="text-3xl font-black text-black">Your cart is empty</h1>
        <p className="text-muted-foreground font-medium">
          Looks like you haven{"'"}t added anything yet. Browse restaurants and add items to get started.
        </p>
        <Link href="/">
          <Button className="border-3 border-black bg-orange-500 font-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-orange-600 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            Browse Restaurants
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <Link href="/">
        <Button
          variant="ghost"
          className="mb-4 gap-2 font-bold hover:bg-orange-100"
        >
          <ArrowLeft className="size-4" />
          Continue Shopping
        </Button>
      </Link>

      <h1 className="mb-8 flex items-center gap-3 text-3xl font-black text-black">
        <ShoppingCart className="size-8" />
        Your Cart
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {cart.map((item) => (
            <CartItemRow
              key={item.menuItem.id}
              item={item}
              onIncrement={() => increment(item.menuItem.id)}
              onDecrement={() => decrement(item.menuItem.id)}
              onRemove={() => remove(item.menuItem.id)}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader>
              <CardTitle className="text-xl font-black">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground">Subtotal</span>
                <span className="font-bold text-black">{"$"}{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground">Delivery Fee</span>
                <span className="font-bold text-black">{"$"}{deliveryFee.toFixed(2)}</span>
              </div>
              <Separator className="border-t-2 border-dashed border-black" />
              <div className="flex items-center justify-between">
                <span className="text-lg font-black text-black">Total</span>
                <span className="text-lg font-black text-orange-500">
                  {"$"}{total.toFixed(2)}
                </span>
              </div>

              {/* Promo code */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Promo code"
                    disabled
                    className="border-2 border-black pl-9 font-medium"
                  />
                </div>
                <Button
                  variant="outline"
                  disabled
                  className="border-2 border-black font-bold"
                >
                  Apply
                </Button>
              </div>

              <Button
                onClick={placeOrder}
                className="mt-2 w-full border-3 border-black bg-orange-500 py-6 text-base font-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-orange-600 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
