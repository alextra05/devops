import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, RotateCw } from "lucide-react"
import type { Order } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusColors: Record<string, string> = {
  placed: "bg-blue-500 text-white border-black",
  preparing: "bg-yellow-400 text-black border-black",
  ready: "bg-purple-500 text-white border-black",
  "on-the-way": "bg-orange-500 text-white border-black",
  delivered: "bg-green-500 text-white border-black",
}

const statusLabels: Record<string, string> = {
  placed: "Placed",
  preparing: "Preparing",
  ready: "Ready",
  "on-the-way": "On the Way",
  delivered: "Delivered",
}

export function OrderCard({ order }: { order: Order }) {
  const isActive = order.status !== "delivered"

  return (
    <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <CardHeader className="flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="font-black">{order.id}</CardTitle>
          <p className="text-sm font-bold text-muted-foreground">
            {order.restaurantName}
          </p>
        </div>
        <Badge
          className={cn(
            "border-2 font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
            statusColors[order.status]
          )}
        >
          {statusLabels[order.status]}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="text-sm">
          {order.items.map((item, i) => (
            <p key={i} className="font-medium text-muted-foreground">
              {item.quantity}x {item.name}
            </p>
          ))}
        </div>

        <div className="flex items-center justify-between border-t-2 border-dashed border-black pt-3">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            <span className="font-medium">
              {new Date(order.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <span className="font-black text-black">
            {"$"}{order.total.toFixed(2)}
          </span>
        </div>

        <div className="flex gap-2">
          {isActive ? (
            <Link href={`/orders/${order.id}`} className="flex-1">
              <Button className="w-full border-2 border-black bg-orange-500 font-bold text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-orange-600 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                Track Order
              </Button>
            </Link>
          ) : (
            <Button
              variant="outline"
              className="flex-1 gap-2 border-2 border-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-orange-100 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            >
              <RotateCw className="size-4" />
              Reorder
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
