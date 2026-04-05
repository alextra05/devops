import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CartItem } from "@/lib/data"

interface CartItemRowProps {
  item: CartItem
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border-3 border-black bg-white p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border-2 border-black">
        <Image
          src={item.menuItem.image}
          alt={item.menuItem.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <h3 className="font-black text-black truncate">{item.menuItem.name}</h3>
        <p className="text-sm font-bold text-muted-foreground">
          {"$"}{item.menuItem.price.toFixed(2)} each
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={onDecrement}
          className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
        >
          <Minus className="size-3" />
          <span className="sr-only">Decrease quantity</span>
        </Button>
        <span className="w-8 text-center font-black">{item.quantity}</span>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={onIncrement}
          className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
        >
          <Plus className="size-3" />
          <span className="sr-only">Increase quantity</span>
        </Button>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="font-black text-black">
          {"$"}{(item.menuItem.price * item.quantity).toFixed(2)}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onRemove}
          className="text-red-500 hover:bg-red-100 hover:text-red-600"
        >
          <Trash2 className="size-4" />
          <span className="sr-only">Remove item</span>
        </Button>
      </div>
    </div>
  )
}
