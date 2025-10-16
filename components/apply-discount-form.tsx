"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Tag } from "lucide-react"

interface ApplyDiscountFormProps {
  subtotal: number
}

export function ApplyDiscountForm({ subtotal }: ApplyDiscountFormProps) {
  const [discountCode, setDiscountCode] = useState("")
  const [appliedDiscount, setAppliedDiscount] = useState<{
    code: string
    percent: number
    amount: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const applyDiscount = async () => {
    if (!discountCode.trim()) return

    setIsLoading(true)
    setError(null)


    try {
        .from("discounts")
        .select("*")
        .eq("code", discountCode.toUpperCase())
        .eq("is_active", true)
        .single()

      if (!discount) {
        setError("Código de descuento inválido")
        return
      }

      const now = new Date()
      const validFrom = new Date(discount.valid_from)
      const validUntil = new Date(discount.valid_until)

      if (now < validFrom || now > validUntil) {
        setError("Este código de descuento ha expirado")
        return
      }

      const discountAmount = (subtotal * discount.discount_percent) / 100

      setAppliedDiscount({
        code: discount.code,
        percent: discount.discount_percent,
        amount: discountAmount,
      })
    } catch (error) {
      console.error("[v0] Error applying discount:", error)
      setError("Error al aplicar el descuento")
    } finally {
      setIsLoading(false)
    }
  }

  const removeDiscount = () => {
    setAppliedDiscount(null)
    setDiscountCode("")
    setError(null)
  }

  return (
    <div className="flex flex-col gap-4 border-t pt-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="discount">Código de Descuento</Label>
        <div className="flex gap-2">
          <Input
            id="discount"
            placeholder="WELCOME10"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
            disabled={isLoading || !!appliedDiscount}
          />
          {appliedDiscount ? (
            <Button variant="outline" onClick={removeDiscount}>
              Quitar
            </Button>
          ) : (
            <Button onClick={applyDiscount} disabled={isLoading || !discountCode.trim()}>
              <Tag className="mr-2 h-4 w-4" />
              Aplicar
            </Button>
          )}
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>

      {appliedDiscount && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Descuento ({appliedDiscount.code} - {appliedDiscount.percent}%)
          </span>
          <span className="font-semibold text-green-600">-${appliedDiscount.amount.toFixed(2)}</span>
        </div>
      )}
    </div>
  )
}
