"use client"

import { categories } from "@/lib/data"
import { cn } from "@/lib/utils"
import { useRouter, useSearchParams } from "next/navigation"

export function CategoryPills() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const active = searchParams.get("category")

  const setCategory = (categoryId: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (categoryId) {
      params.set("category", categoryId)
    } else {
      params.delete("category")
    }
    const queryString = params.toString()
    router.push(queryString ? `/?${queryString}#restaurants` : `/#restaurants`, { scroll: false })
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => setCategory(null)}
        className={cn(
          "shrink-0 rounded-full border-2 border-black px-4 py-2 text-sm font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]",
          !active
            ? "bg-orange-500 text-white"
            : "bg-white text-black hover:bg-orange-100"
        )}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setCategory(cat.id === active ? null : cat.id)}
          className={cn(
            "shrink-0 rounded-full border-2 border-black px-4 py-2 text-sm font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]",
            active === cat.id
              ? "bg-orange-500 text-white"
              : "bg-white text-black hover:bg-orange-100"
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
