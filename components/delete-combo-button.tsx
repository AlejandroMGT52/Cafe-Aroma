"use client"

import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface DeleteComboButtonProps {
  comboId: string
}

export function DeleteComboButton({ comboId }: DeleteComboButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este combo?")) {
      return
    }

    setIsLoading(true)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error deleting combo:", error)
      alert("Error al eliminar el combo")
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
