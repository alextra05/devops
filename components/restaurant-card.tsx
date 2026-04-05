import Link from "next/link"
import Image from "next/image"
import { Star, Clock, Truck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Restaurant } from "@/lib/data"

export function RestaurantCard({ restaurant, priority = false }: { restaurant: Restaurant; priority?: boolean }) {
  return (
    <Link href={`/restaurants/${restaurant.id}`}>
      <Card className="group gap-0 overflow-hidden border-3 border-black p-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
        <div className="relative h-44 w-full overflow-hidden">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            priority={priority}
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {restaurant.featured && (
            <Badge className="absolute top-3 left-3 border-2 border-black bg-orange-500 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Featured
            </Badge>
          )}
        </div>
        <CardContent className="flex flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-black leading-tight text-black">{restaurant.name}</h3>
            <div className="flex shrink-0 items-center gap-1 rounded-md border-2 border-black bg-orange-100 px-2 py-0.5">
              <Star className="size-3.5 fill-orange-500 text-orange-500" />
              <span className="text-sm font-bold text-black">{restaurant.rating}</span>
            </div>
          </div>
          <p className="text-sm font-medium text-muted-foreground">
            {restaurant.cuisine}
            {" \u00B7 "}
            {restaurant.reviewCount} reviews
          </p>
          <div className="mt-1 flex items-center gap-3 text-sm font-bold">
            <span className="flex items-center gap-1 text-black">
              <Clock className="size-3.5" />
              {restaurant.deliveryTime}
            </span>
            <span className="flex items-center gap-1 text-black">
              <Truck className="size-3.5" />
              {"$"}{restaurant.deliveryFee.toFixed(2)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
