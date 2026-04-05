import { Package, DollarSign, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  { label: "Today's Orders", value: "24", icon: Package, color: "bg-orange-500" },
  { label: "Revenue", value: "$1,247", icon: DollarSign, color: "bg-green-500" },
  { label: "Avg. Prep Time", value: "18 min", icon: Clock, color: "bg-blue-500" },
  { label: "Growth", value: "+12%", icon: TrendingUp, color: "bg-purple-500" },
]

export function StatsBar() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <CardContent className="flex items-center gap-4 p-4">
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-lg border-2 border-black ${stat.color} text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}
            >
              <stat.icon className="size-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
              <p className="text-2xl font-black text-black">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
