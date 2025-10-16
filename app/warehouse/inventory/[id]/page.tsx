import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { redirect, notFound } from "next/navigation"
import { WarehouseNav } from "@/components/warehouse-nav"
import { Button } from "@/components/ui/button"
import { UpdateStockForm } from "@/components/update-stock-form"

export default async function WarehouseProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || (profile.role !== "warehouse_editor" && profile.role !== "admin")) {
    redirect("/")
  }


  if (!product) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <WarehouseNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/warehouse/inventory">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Inventario
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="flex flex-col gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle>{product.name}</CardTitle>
                    {product.is_active ? (
                      <Badge variant="default">Activo</Badge>
                    ) : (
                      <Badge variant="destructive">Inactivo</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    <div className="relative aspect-video overflow-hidden rounded-lg">
                      <Image
                        src={product.image_url || "/placeholder.svg?height=600&width=800"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-semibold">Descripción</h3>
                      <p className="text-sm text-muted-foreground">{product.description}</p>
                    </div>
                    {product.category && (
                      <div className="flex flex-col gap-2">
                        <h3 className="font-semibold">Categoría</h3>
                        <Badge variant="outline" className="w-fit">
                          {product.category.name}
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:sticky lg:top-24 h-fit flex flex-col gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información del Producto</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Precio</span>
                    <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Stock Actual</span>
                    <Badge
                      variant={product.stock <= 10 ? "destructive" : product.stock <= 20 ? "secondary" : "default"}
                    >
                      {product.stock} unidades
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Actualizar Stock</CardTitle>
                </CardHeader>
                <CardContent>
                  <UpdateStockForm productId={product.id} currentStock={product.stock} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
