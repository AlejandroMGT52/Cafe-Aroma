import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { AdminNav } from "@/components/admin-nav"
import { DeleteDiscountButton } from "@/components/delete-discount-button"

export default async function AdminDiscountsPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || profile.role !== "admin") {
    redirect("/")
  }


  const isDiscountValid = (discount: any) => {
    const now = new Date()
    const validFrom = new Date(discount.valid_from)
    const validUntil = new Date(discount.valid_until)
    return discount.is_active && now >= validFrom && now <= validUntil
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AdminNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-balance">Gestión de Descuentos</h1>
                <p className="text-muted-foreground text-pretty">Administra los códigos de descuento</p>
              </div>
              <Button asChild>
                <Link href="/admin/discounts/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo Descuento
                </Link>
              </Button>
            </div>

            {discounts && discounts.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {discounts.map((discount) => (
                  <Card key={discount.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{discount.code}</CardTitle>
                        {isDiscountValid(discount) ? (
                          <Badge variant="default" className="bg-green-600">
                            Activo
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Inactivo</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-4">
                        <p className="text-sm text-muted-foreground">{discount.description}</p>
                        <div className="flex flex-col gap-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Descuento</span>
                            <span className="font-semibold">{discount.discount_percent}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Válido desde</span>
                            <span>{new Date(discount.valid_from).toLocaleDateString("es-ES")}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Válido hasta</span>
                            <span>{new Date(discount.valid_until).toLocaleDateString("es-ES")}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                            <Link href={`/admin/discounts/${discount.id}`}>Editar</Link>
                          </Button>
                          <DeleteDiscountButton discountId={discount.id} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay descuentos registrados</p>
                  <Button asChild>
                    <Link href="/admin/discounts/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Crear Primer Descuento
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
