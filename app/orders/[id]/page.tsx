"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, Clock, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getOrder } from "@/lib/data"
import { OrderStatusStepper } from "@/components/order-status-stepper"
import { notFound } from "next/navigation"


export default function OrderTrackingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const order = getOrder(id)

  if (!order) return notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-6">
      {/* Back button */}
      <Link href="/orders">
        <Button
          variant="ghost"
          className="mb-4 gap-2 font-bold hover:bg-orange-100"
        >
          <ArrowLeft className="size-4" />
          Back to Orders
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <h1 className="text-3xl font-black text-black">
          Order {order.id}
        </h1>
        <Badge className="border-2 border-black bg-orange-500 text-white font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          {order.restaurantName}
        </Badge>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Left: Status Stepper */}
        <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader>
            <CardTitle className="font-black">Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <OrderStatusStepper status={order.status} />
          </CardContent>
        </Card>

        {/* Right: Details */}
        <div className="flex flex-col gap-6">
          {/* Map placeholder */}
          <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="flex flex-col items-center justify-center gap-3 py-12">
              <div className="flex size-16 items-center justify-center rounded-full border-3 border-black bg-orange-100">
                <MapPin className="size-8 text-orange-500" />
              </div>
              <p className="text-center text-sm font-bold text-muted-foreground">
                Live map tracking coming soon
              </p>
              <p className="text-center text-xs text-muted-foreground">
                {order.address}
              </p>
            </CardContent>
          </Card>

          {/* Order Details */}
          <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader>
              <CardTitle className="font-black">Order Details</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="font-medium text-muted-foreground">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-bold text-black">
                    {"$"}{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <Separator className="border-t-2 border-dashed border-black" />

              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground">Delivery Fee</span>
                <span className="font-bold text-black">
                  {"$"}{order.deliveryFee.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-black text-black">Total</span>
                <span className="text-lg font-black text-orange-500">
                  {"$"}{order.total.toFixed(2)}
                </span>
              </div>

              <Separator className="border-t-2 border-dashed border-black" />

              <div className="flex items-center gap-2 text-sm">
                <MapPin className="size-4 text-muted-foreground" />
                <span className="font-medium text-muted-foreground">{order.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="size-4 text-muted-foreground" />
                <span className="font-medium text-muted-foreground">
                  Est. {order.estimatedTime}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Package className="size-4 text-muted-foreground" />
                <span className="font-medium text-muted-foreground">
                  {new Date(order.date).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
