"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface AddToCartButtonProps {
  productId: string
  comboId?: string
}

export function AddToCartButton({ productId, comboId }: AddToCartButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleAddToCart = async () => {
    setIsLoading(true)

    try {
      const {
        data: { user },

      if (!user) {
        router.push("/auth/login")
        return
      }

      // Check if item already exists in cart
        .from("cart_items")
        .select("*")
        .eq("user_id", user.id)
        .eq(productId ? "product_id" : "combo_id", productId || comboId)
        .single()

      if (existingItem) {
        // Update quantity
          .from("cart_items")
          .update({ quantity: existingItem.quantity + 1 })
          .eq("id", existingItem.id)
      } else {
        // Insert new item
          user_id: user.id,
          product_id: productId || null,
          combo_id: comboId || null,
          quantity: 1,
        })
      }

      router.refresh()
    } catch (error) {
      console.error("[v0] Error adding to cart:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button onClick={handleAddToCart} disabled={isLoading} className="w-full">
      <ShoppingCart className="mr-2 h-4 w-4" />
      {isLoading ? "Agregando..." : "Agregar al Carrito"}
    </Button>
  )
}
