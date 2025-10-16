import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { redirect } from "next/navigation"
import { WarehouseNav } from "@/components/warehouse-nav"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function WarehouseInventoryPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || (profile.role !== "warehouse_editor" && profile.role !== "admin")) {
    redirect("/")
  }

    .from("products")
    .select("*, category:categories(*)")
    .order("name", { ascending: true })

  return (
    <div className="flex min-h-screen flex-col">
      <WarehouseNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">Gestión de Inventario</h1>
              <p className="text-muted-foreground text-pretty">Actualiza el stock de los productos</p>
            </div>

            {products && products.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <Card key={product.id} className="overflow-hidden">
                    <div className="relative aspect-square">
                      <Image
                        src={product.image_url || "/placeholder.svg?height=400&width=400"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      {!product.is_active && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="destructive">Inactivo</Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                          <Badge
                            variant={
                              product.stock <= 10 ? "destructive" : product.stock <= 20 ? "secondary" : "default"
                            }
                          >
                            Stock: {product.stock}
                          </Badge>
                        </div>
                        {product.category && (
                          <Badge variant="outline" className="w-fit">
                            {product.category.name}
                          </Badge>
                        )}
                        <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                          <Link href={`/warehouse/inventory/${product.id}`}>Actualizar Stock</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay productos en el inventario</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
