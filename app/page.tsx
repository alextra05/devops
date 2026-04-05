import Link from "next/link"
import { ArrowRight, Search, ShoppingBag, Bike } from "lucide-react"
import { Button } from "@/components/ui/button"
import { restaurants } from "@/lib/data"
import { RestaurantCard } from "@/components/restaurant-card"
import { CategoryPills } from "@/components/category-pills"
import { Suspense } from "react"

const steps = [
  {
    icon: Search,
    title: "Browse",
    description: "Explore restaurants and menus near you",
  },
  {
    icon: ShoppingBag,
    title: "Order",
    description: "Add your favorites to cart and checkout",
  },
  {
    icon: Bike,
    title: "Enjoy",
    description: "Track your delivery in real time",
  },
]

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams
  const category =
    typeof resolvedSearchParams.category === "string"
      ? resolvedSearchParams.category
      : undefined

  const filteredRestaurants = category
    ? restaurants.filter((r) => r.categories.includes(category))
    : restaurants

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="border-b-4 border-black bg-orange-500 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h1 className="text-balance text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
              Food you love, delivered fast
            </h1>
            <p className="mt-4 text-pretty text-lg font-medium text-white/90 md:text-xl">
              Order from top local restaurants and get it delivered to your door in minutes. Powered by cloud-native microservices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#restaurants">
                <Button
                  size="lg"
                  className="border-3 border-black bg-white text-black font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-white transition-all"
                >
                  Order Now
                  <ArrowRight className="size-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-3 border-white bg-transparent text-white font-black hover:bg-white/10 hover:text-white"
                >
                  Restaurant Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b-4 border-black bg-orange-50 px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-2xl font-black text-black md:text-3xl">
            How it works
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="flex flex-col items-center gap-3 rounded-xl border-3 border-black bg-white p-6 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="flex size-14 items-center justify-center rounded-full border-3 border-black bg-orange-500 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <step.icon className="size-7" />
                </div>
                <span className="text-sm font-black text-orange-500">
                  {"Step "}{i + 1}
                </span>
                <h3 className="text-xl font-black text-black">{step.title}</h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Pills + Restaurants */}
      <section id="restaurants" className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-black text-black md:text-3xl">
            Popular Restaurants
          </h2>
          <div className="mt-6">
            <Suspense fallback={<div className="h-10 animate-pulse bg-orange-100 rounded-full" />}>
              <CategoryPills />
            </Suspense>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRestaurants.map((restaurant, index) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} priority={index < 3} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
