"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus, Minus } from "lucide-react"

interface UpdateStockFormProps {
  productId: string
  currentStock: number
}

export function UpdateStockForm({ productId, currentStock }: UpdateStockFormProps) {
  const [stock, setStock] = useState(currentStock)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleUpdate = async () => {
    setIsLoading(true)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error updating stock:", error)
      alert("Error al actualizar el stock")
    } finally {
      setIsLoading(false)
    }
  }

  const adjustStock = (amount: number) => {
    const newStock = Math.max(0, stock + amount)
    setStock(newStock)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="stock">Cantidad en Stock</Label>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => adjustStock(-10)} disabled={isLoading}>
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            id="stock"
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(Number.parseInt(e.target.value) || 0)}
            className="text-center"
          />
          <Button variant="outline" size="icon" onClick={() => adjustStock(10)} disabled={isLoading}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={() => adjustStock(-1)}
          disabled={isLoading}
          className="flex-1 bg-transparent"
        >
          -1
        </Button>
        <Button variant="outline" onClick={() => adjustStock(1)} disabled={isLoading} className="flex-1 bg-transparent">
          +1
        </Button>
        <Button variant="outline" onClick={() => adjustStock(5)} disabled={isLoading} className="flex-1 bg-transparent">
          +5
        </Button>
      </div>

      <Button onClick={handleUpdate} disabled={isLoading || stock === currentStock} className="w-full">
        {isLoading ? "Actualizando..." : "Actualizar Stock"}
      </Button>
    </div>
  )
}
