"use client"

import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface DeleteCategoryButtonProps {
  categoryId: string
}

export function DeleteCategoryButton({ categoryId }: DeleteCategoryButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar esta categoría?")) {
      return
    }

    setIsLoading(true)

    try {
      router.refresh()
    } catch (error) {
      console.error("[v0] Error deleting category:", error)
      alert("Error al eliminar la categoría")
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
