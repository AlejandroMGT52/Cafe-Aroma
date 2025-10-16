"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Minus, Plus } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import type { CartItem } from "@/lib/types"

interface CartItemRowProps {
  item: CartItem & {
    product?: any
    combo?: any
  }
}

export function CartItemRow({ item }: CartItemRowProps) {
  const [quantity, setQuantity] = useState(item.quantity)
  const [isUpdating, setIsUpdating] = useState(false)
  const router = useRouter()

  const itemData = item.product || item.combo
  const itemName = itemData?.name || "Producto"
  const itemPrice = itemData?.price || 0
  const itemImage = itemData?.image_url || "/placeholder.svg?height=200&width=200"
  const itemLink = item.product ? `/products/${item.product.id}` : `/combos`

  const updateQuantity = async (newQuantity: number) => {
    if (newQuantity < 1) return

    setIsUpdating(true)
    setQuantity(newQuantity)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error updating quantity:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const removeItem = async () => {
    setIsUpdating(true)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error removing item:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Link href={itemLink} className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
            <Image src={itemImage || "/placeholder.svg"} alt={itemName} fill className="object-cover" />
          </Link>

          <div className="flex flex-1 flex-col gap-2">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <Link href={itemLink} className="font-semibold hover:text-primary">
                  {itemName}
                </Link>
                {item.combo?.combo_products && (
                  <p className="text-xs text-muted-foreground">
                    Incluye:{" "}
                    {item.combo.combo_products.map((cp: any, idx: number) => (
                      <span key={idx}>
                        {cp.quantity}x {cp.product?.name}
                        {idx < item.combo.combo_products.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                )}
              </div>
              <Button variant="ghost" size="icon" onClick={removeItem} disabled={isUpdating}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  onClick={() => updateQuantity(quantity - 1)}
                  disabled={isUpdating || quantity <= 1}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => {
                    const val = Number.parseInt(e.target.value)
                    if (val > 0) updateQuantity(val)
                  }}
                  className="h-8 w-16 text-center"
                  disabled={isUpdating}
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  onClick={() => updateQuantity(quantity + 1)}
                  disabled={isUpdating}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-lg font-bold text-primary">${(itemPrice * quantity).toFixed(2)}</span>
                <span className="text-xs text-muted-foreground">${itemPrice.toFixed(2)} c/u</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
