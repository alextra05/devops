import Image from "next/image"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { MenuItem } from "@/lib/data"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { useCart } from "@/components/cart-provider"

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { addToCart } = useCart()
  return (
    <Card
      className={cn(
        "gap-0 overflow-hidden border-3 border-black p-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
        !item.available && "opacity-60"
      )}
    >
      <div className="relative h-40 w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Badge className="border-2 border-white bg-black text-white text-sm font-bold">
              Unavailable
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-black text-black leading-tight">{item.name}</h3>
          <span className="shrink-0 rounded-md border-2 border-black bg-orange-100 px-2 py-0.5 text-sm font-black text-black">
            {"$"}{item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {item.description}
        </p>
        <Button
          disabled={!item.available}
          onClick={() => addToCart(item)}
          className="mt-2 w-full border-2 border-black bg-orange-500 font-bold text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-orange-600 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
        >
          <Plus className="size-4" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  )
}
