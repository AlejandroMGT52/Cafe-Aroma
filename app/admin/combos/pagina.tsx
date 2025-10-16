import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import { AdminNav } from "@/components/admin-nav"
import { DeleteComboButton } from "@/components/delete-combo-button"

export default async function AdminCombosPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || profile.role !== "admin") {
    redirect("/")
  }

    .from("combos")
    .select(
      `
      *,
      combo_products (
        quantity,
        product:products (name)
      )
    `,
    )
    .order("created_at", { ascending: false })

  return (
    <div className="flex min-h-screen flex-col">
      <AdminNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-balance">Gestión de Combos</h1>
                <p className="text-muted-foreground text-pretty">Administra los combos especiales</p>
              </div>
              <Button asChild>
                <Link href="/admin/combos/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo Combo
                </Link>
              </Button>
            </div>

            {combos && combos.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {combos.map((combo) => (
                  <Card key={combo.id} className="overflow-hidden">
                    <div className="relative aspect-square">
                      <Image
                        src={combo.image_url || "/placeholder.svg?height=400&width=400"}
                        alt={combo.name}
                        fill
                        className="object-cover"
                      />
                      {!combo.is_active && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="destructive">Inactivo</Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-semibold">{combo.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{combo.description}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">${combo.price.toFixed(2)}</span>
                        </div>
                        {combo.combo_products && combo.combo_products.length > 0 && (
                          <div className="flex flex-col gap-1">
                            <p className="text-xs font-semibold text-muted-foreground">Incluye:</p>
                            <ul className="text-xs text-muted-foreground space-y-1">
                              {combo.combo_products.map((cp: any, idx: number) => (
                                <li key={idx}>
                                  {cp.quantity}x {cp.product?.name}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                            <Link href={`/admin/combos/${combo.id}`}>Editar</Link>
                          </Button>
                          <DeleteComboButton comboId={combo.id} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay combos registrados</p>
                  <Button asChild>
                    <Link href="/admin/combos/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Crear Primer Combo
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
