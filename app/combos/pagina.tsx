import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Coffee, ShoppingBag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { UserNav } from "@/components/user-nav"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default async function CombosPage() {

  const {
    data: { user },

  let profile = null
  if (user) {
    profile = data
  }

    .from("combos")
    .select(
      `
      *,
      combo_products (
        quantity,
        product:products (
          id,
          name,
          price
        )
      )
    `,
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false })

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-primary">Sweet</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/catalog" className="text-sm font-medium transition-colors hover:text-primary">
              Catálogo
            </Link>
            <Link href="/combos" className="text-sm font-medium text-primary">
              Combos
            </Link>
            <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">
              Nosotros
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {user && profile ? (
              <>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/cart">
                    <ShoppingBag className="h-5 w-5" />
                  </Link>
                </Button>
                <UserNav profile={profile} />
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/auth/login">Iniciar Sesión</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/sign-up">Registrarse</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">Combos Especiales</h1>
              <p className="text-muted-foreground text-pretty">Ahorra con nuestros combos especialmente diseñados</p>
            </div>

            {combos && combos.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {combos.map((combo) => (
                  <Card key={combo.id} className="overflow-hidden flex flex-col">
                    <div className="relative aspect-square">
                      <Image
                        src={combo.image_url || "/placeholder.svg?height=400&width=400"}
                        alt={combo.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="flex flex-col gap-4 p-4 flex-1">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold line-clamp-1">{combo.name}</h3>
                          <span className="text-lg font-bold text-primary whitespace-nowrap">
                            ${combo.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{combo.description}</p>

                        {combo.combo_products && combo.combo_products.length > 0 && (
                          <div className="mt-2 flex flex-col gap-1">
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
                      </div>
                      <div className="mt-auto">
                        {user ? (
                          <AddToCartButton comboId={combo.id} productId="" />
                        ) : (
                          <Button className="w-full" asChild>
                            <Link href="/auth/login">Iniciar sesión para comprar</Link>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 py-12">
                <p className="text-muted-foreground">No hay combos disponibles en este momento</p>
                <Button variant="outline" asChild>
                  <Link href="/catalog">Ver catálogo de productos</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
