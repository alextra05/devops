"use client"

import Image from "next/image"
import Link from "next/link"
import { use } from "react"
import { Star, Clock, Truck, ArrowLeft, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { getRestaurant, getMenuItems, getMenuCategories } from "@/lib/data"
import { MenuItemCard } from "@/components/menu-item-card"
import { notFound } from "next/navigation"
import { useCart } from "@/components/cart-provider"


export default function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const restaurant = getRestaurant(id)
  const { getCartItemsCount } = useCart()

  if (!restaurant) return notFound()

  const items = getMenuItems(id)
  const menuCategories = getMenuCategories(id)

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <div className="relative h-56 w-full border-b-4 border-black md:h-72">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <Link href="/">
              <Button
                variant="outline"
                size="sm"
                className="mb-3 border-2 border-white bg-white/20 text-white font-bold backdrop-blur-sm hover:bg-white/30 hover:text-white"
              >
                <ArrowLeft className="size-4" />
                Back
              </Button>
            </Link>
            <h1 className="text-3xl font-black text-white md:text-4xl">
              {restaurant.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Badge className="border-2 border-black bg-orange-500 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="size-3 fill-white" />
                {restaurant.rating} ({restaurant.reviewCount})
              </Badge>
              <Badge variant="outline" className="border-2 border-white bg-white/20 text-white backdrop-blur-sm">
                <Clock className="size-3" />
                {restaurant.deliveryTime}
              </Badge>
              <Badge variant="outline" className="border-2 border-white bg-white/20 text-white backdrop-blur-sm">
                <Truck className="size-3" />
                {"$"}{restaurant.deliveryFee.toFixed(2)} delivery
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Tabs */}
      <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
        <Tabs defaultValue={menuCategories[0]} className="gap-6">
          <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl border-3 border-black bg-white p-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            {menuCategories.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="rounded-lg px-4 py-2 font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:border-2 data-[state=active]:border-black data-[state=active]:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((cat) => (
            <TabsContent key={cat} value={cat}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items
                  .filter((item) => item.category === cat)
                  .map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Sticky mobile cart bar */}
      {getCartItemsCount() > 0 && (
        <div className="sticky bottom-0 border-t-4 border-black bg-white p-4 md:hidden">
          <Link href="/cart" className="block">
            <Button className="w-full border-3 border-black bg-orange-500 py-6 text-base font-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-orange-600 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ShoppingCart className="size-5" />
              View Cart ({getCartItemsCount()} items)
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
