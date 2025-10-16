import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { redirect } from "next/navigation"
import { WarehouseNav } from "@/components/warehouse-nav"
import Link from "next/link"

export default async function WarehouseLowStockPage() {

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
    .lte("stock", 10)
    .eq("is_active", true)
    .order("stock", { ascending: true })

  return (
    <div className="flex min-h-screen flex-col">
      <WarehouseNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">Productos con Stock Bajo</h1>
              <p className="text-muted-foreground text-pretty">Productos que necesitan reabastecimiento (stock ≤ 10)</p>
            </div>

            {lowStockProducts && lowStockProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {lowStockProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden border-destructive">
                    <div className="relative aspect-square">
                      <Image
                        src={product.image_url || "/placeholder.svg?height=400&width=400"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge variant="destructive">¡Stock Bajo!</Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                          <Badge variant="destructive">Stock: {product.stock}</Badge>
                        </div>
                        {product.category && (
                          <Badge variant="outline" className="w-fit">
                            {product.category.name}
                          </Badge>
                        )}
                        <Button variant="default" size="sm" className="w-full" asChild>
                          <Link href={`/warehouse/inventory/${product.id}`}>Reabastecer Ahora</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay productos con stock bajo</p>
                  <p className="text-sm text-muted-foreground">Todos los productos tienen stock suficiente</p>
                  <Button variant="outline" asChild>
                    <Link href="/warehouse/inventory">Ver Inventario Completo</Link>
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
