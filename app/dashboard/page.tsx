"use client"

import { useState } from "react"
import { LayoutDashboard } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatsBar } from "@/components/stats-bar"
import { DashboardOrderCard } from "@/components/dashboard-order-card"
import { sampleOrders, menuItems as allMenuItems } from "@/lib/data"
import type { Order, MenuItem } from "@/lib/data"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>(sampleOrders)
  const [menu, setMenu] = useState<MenuItem[]>(
    allMenuItems.filter((m) => m.restaurantId === "bella-napoli")
  )

  const activeOrders = orders.filter(
    (o) => o.status !== "delivered"
  )
  const completedOrders = orders.filter(
    (o) => o.status === "delivered"
  )

  function handleStatusChange(orderId: string, newStatus: string) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: newStatus as Order["status"] }
          : o
      )
    )
    toast.success(`Order ${orderId} updated`)
  }

  function toggleAvailability(itemId: string) {
    setMenu((prev) =>
      prev.map((m) =>
        m.id === itemId ? { ...m, available: !m.available } : m
      )
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h1 className="mb-8 flex items-center gap-3 text-3xl font-black text-black">
        <LayoutDashboard className="size-8" />
        Restaurant Dashboard
      </h1>

      <div className="mb-8">
        <StatsBar />
      </div>

      <Tabs defaultValue="active" className="gap-6">
        <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl border-3 border-black bg-white p-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <TabsTrigger
            value="active"
            className="rounded-lg px-4 py-2 font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:border-2 data-[state=active]:border-black data-[state=active]:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Active Orders ({activeOrders.length})
          </TabsTrigger>
          <TabsTrigger
            value="completed"
            className="rounded-lg px-4 py-2 font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:border-2 data-[state=active]:border-black data-[state=active]:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Completed ({completedOrders.length})
          </TabsTrigger>
          <TabsTrigger
            value="menu"
            className="rounded-lg px-4 py-2 font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:border-2 data-[state=active]:border-black data-[state=active]:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Menu Management
          </TabsTrigger>
        </TabsList>

        {/* Active Orders */}
        <TabsContent value="active">
          {activeOrders.length === 0 ? (
            <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <CardContent className="py-12 text-center">
                <p className="text-lg font-bold text-muted-foreground">
                  No active orders right now
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeOrders.map((order) => (
                <DashboardOrderCard
                  key={order.id}
                  order={order}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Completed Orders */}
        <TabsContent value="completed">
          <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-b-3 border-black bg-orange-50">
                  <TableHead className="font-black text-black">Order</TableHead>
                  <TableHead className="font-black text-black">Customer</TableHead>
                  <TableHead className="font-black text-black">Date</TableHead>
                  <TableHead className="font-black text-black text-right">Total</TableHead>
                  <TableHead className="font-black text-black text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {completedOrders.map((order) => (
                  <TableRow key={order.id} className="border-b-2 border-black">
                    <TableCell className="font-black">{order.id}</TableCell>
                    <TableCell className="font-medium">{order.customerName}</TableCell>
                    <TableCell className="font-medium text-muted-foreground">
                      {new Date(order.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-right font-bold">
                      {"$"}{order.total.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className="border-2 border-black bg-green-500 text-white font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        Delivered
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Menu Management */}
        <TabsContent value="menu">
          <Card className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <CardHeader className="border-b-3 border-black bg-orange-50">
              <CardTitle className="font-black">Bella Napoli Menu</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow className="border-b-3 border-black">
                  <TableHead className="font-black text-black">Item</TableHead>
                  <TableHead className="font-black text-black">Category</TableHead>
                  <TableHead className="font-black text-black text-right">Price</TableHead>
                  <TableHead className="font-black text-black text-center">Available</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {menu.map((item) => (
                  <TableRow
                    key={item.id}
                    className={cn(
                      "border-b-2 border-black",
                      !item.available && "opacity-60"
                    )}
                  >
                    <TableCell>
                      <div>
                        <p className="font-black text-black">{item.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-2 border-black font-bold"
                      >
                        {item.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold">
                      {"$"}{item.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={item.available}
                        onCheckedChange={() => toggleAvailability(item.id)}
                        className="data-[state=checked]:bg-orange-500"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
