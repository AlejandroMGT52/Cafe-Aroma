"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { OrderStatus } from "@/lib/types"

interface UpdateOrderStatusFormProps {
  orderId: string
  currentStatus: OrderStatus
}

export function UpdateOrderStatusForm({ orderId, currentStatus }: UpdateOrderStatusFormProps) {
  const [status, setStatus] = useState<OrderStatus>(currentStatus)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleUpdate = async () => {
    setIsLoading(true)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error updating order status:", error)
      alert("Error al actualizar el estado del pedido")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="status">Estado del Pedido</Label>
        <Select value={status} onValueChange={(value) => setStatus(value as OrderStatus)}>
          <SelectTrigger id="status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pendiente</SelectItem>
            <SelectItem value="processing">En Proceso</SelectItem>
            <SelectItem value="completed">Completado</SelectItem>
            <SelectItem value="cancelled">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button onClick={handleUpdate} disabled={isLoading || status === currentStatus}>
        {isLoading ? "Actualizando..." : "Actualizar Estado"}
      </Button>
    </div>
  )
}
