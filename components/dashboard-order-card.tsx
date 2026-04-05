import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, User } from "lucide-react"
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

const nextAction: Record<string, { label: string; next: string } | null> = {
  placed: { label: "Accept Order", next: "preparing" },
  preparing: { label: "Mark Ready", next: "ready" },
  ready: { label: "Ready for Pickup", next: "on-the-way" },
  "on-the-way": null,
  delivered: null,
}

interface DashboardOrderCardProps {
  order: Order
  onStatusChange?: (orderId: string, newStatus: string) => void
}

export function DashboardOrderCard({
  order,
  onStatusChange,
}: DashboardOrderCardProps) {
  const action = nextAction[order.status]

  return (
    <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <CardHeader className="flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="font-black">{order.id}</CardTitle>
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <User className="size-3.5" />
            <span className="font-bold">{order.customerName}</span>
          </div>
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
            <Clock className="size-3.5" />
            <span className="font-medium">
              {new Date(order.date).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <span className="font-black text-black">
            {"$"}{order.total.toFixed(2)}
          </span>
        </div>

        {action && onStatusChange && (
          <Button
            onClick={() => onStatusChange(order.id, action.next)}
            className="w-full border-2 border-black bg-orange-500 font-bold text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-orange-600 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
          >
            {action.label}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
