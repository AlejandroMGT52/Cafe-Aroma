"use client"

import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface DeleteDiscountButtonProps {
  discountId: string
}

export function DeleteDiscountButton({ discountId }: DeleteDiscountButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este descuento?")) {
      return
    }

    setIsLoading(true)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error deleting discount:", error)
      alert("Error al eliminar el descuento")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isLoading}>
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}
