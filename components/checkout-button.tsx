"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { CartItem } from "@/lib/types"

interface CheckoutButtonProps {
  cartItems: CartItem[]
  subtotal: number
}

export function CheckoutButton({ cartItems, subtotal }: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleCheckout = async () => {
    setIsLoading(true)

    try {
      const {
        data: { user },

      if (!user) {
        router.push("/auth/login")
        return
      }

      // Create order
        .from("orders")
        .insert({
          user_id: user.id,
          total: subtotal,
          discount_amount: 0,
          final_total: subtotal,
          status: "pending",
        })
        .select()
        .single()

      if (orderError) throw orderError

      // Create order items
      const orderItems = cartItems.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        combo_id: item.combo_id,
        quantity: item.quantity,
        unit_price: item.product?.price || item.combo?.price || 0,
        subtotal: (item.product?.price || item.combo?.price || 0) * item.quantity,
      }))


      if (itemsError) throw itemsError

      // Clear cart

      // Redirect to order confirmation
      router.push(`/orders/${order.id}`)
    } catch (error) {
      console.error("[v0] Error during checkout:", error)
      alert("Hubo un error al procesar tu pedido. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button onClick={handleCheckout} disabled={isLoading || cartItems.length === 0} className="w-full" size="lg">
      {isLoading ? "Procesando..." : "Proceder al Pago"}
    </Button>
  )
}
