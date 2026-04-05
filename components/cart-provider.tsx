"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import type { CartItem, MenuItem } from "@/lib/data"
import { toast } from "sonner"

interface CartContextType {
    cart: CartItem[]
    addToCart: (menuItem: MenuItem) => void
    increment: (id: string) => void
    decrement: (id: string) => void
    remove: (id: string) => void
    clearCart: () => void
    getCartItemsCount: () => number
    getSubtotal: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([])
    const [mounted, setMounted] = useState(false)

    // Load cart from local storage on mount
    useEffect(() => {
        try {
            const storedCart = localStorage.getItem("uax-eats-cart")
            if (storedCart) {
                setCart(JSON.parse(storedCart))
            }
        } catch (error) {
            console.error("Failed to parse cart from local storage", error)
        }
        setMounted(true)
    }, [])

    // Save cart to local storage on changes
    useEffect(() => {
        if (mounted) {
            localStorage.setItem("uax-eats-cart", JSON.stringify(cart))
        }
    }, [cart, mounted])

    const addToCart = (menuItem: MenuItem) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.menuItem.id === menuItem.id)
            if (existing) {
                return prev.map((item) =>
                    item.menuItem.id === menuItem.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...prev, { menuItem, quantity: 1 }]
        })
        toast.success(`Added ${menuItem.name} to cart`)
    }

    function increment(id: string) {
        setCart((prev) =>
            prev.map((item) =>
                item.menuItem.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        )
    }

    function decrement(id: string) {
        setCart((prev) =>
            prev
                .map((item) =>
                    item.menuItem.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        )
    }

    function remove(id: string) {
        setCart((prev) => prev.filter((item) => item.menuItem.id !== id))
    }

    function clearCart() {
        setCart([])
    }

    function getCartItemsCount() {
        return cart.reduce((total, item) => total + item.quantity, 0)
    }

    function getSubtotal() {
        return cart.reduce((total, item) => total + item.menuItem.price * item.quantity, 0)
    }

    // Prevent hydration mismatch by not rendering until mounted
    // or return default values. We just return the provider,
    // but consumers will use mounted flag if needed.

    return (
        <CartContext.Provider
            value={{
                cart: mounted ? cart : [],
                addToCart,
                increment,
                decrement,
                remove,
                clearCart,
                getCartItemsCount,
                getSubtotal
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}
