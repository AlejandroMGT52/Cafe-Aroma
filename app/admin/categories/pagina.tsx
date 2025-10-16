import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import { AdminNav } from "@/components/admin-nav"
import { DeleteCategoryButton } from "@/components/delete-category-button"

export default async function AdminCategoriesPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || profile.role !== "admin") {
    redirect("/")
  }


  return (
    <div className="flex min-h-screen flex-col">
      <AdminNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-balance">Gestión de Categorías</h1>
                <p className="text-muted-foreground text-pretty">Administra las categorías de productos</p>
              </div>
              <Button asChild>
                <Link href="/admin/categories/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Nueva Categoría
                </Link>
              </Button>
            </div>

            {categories && categories.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {categories.map((category) => (
                  <Card key={category.id} className="overflow-hidden">
                    <div className="relative aspect-square">
                      <Image
                        src={category.image_url || "/placeholder.svg?height=400&width=400"}
                        alt={category.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-semibold">{category.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                            <Link href={`/admin/categories/${category.id}`}>Editar</Link>
                          </Button>
                          <DeleteCategoryButton categoryId={category.id} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay categorías registradas</p>
                  <Button asChild>
                    <Link href="/admin/categories/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Crear Primera Categoría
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
