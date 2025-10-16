import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Coffee, ShoppingBag, Star, Truck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { UserNav } from "@/components/user-nav"

export default async function HomePage() {
  // Variables para autenticación (Firebase se agregará aquí)
  let user = null
  let profile = null

  // Variables para productos y categorías (se conectarán a Firebase Firestore)
  let categories: any[] = []
  let featuredProducts: any[] = []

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
            <Link href="/combos" className="text-sm font-medium transition-colors hover:text-primary">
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-secondary to-background py-20 md:py-32">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
                El mejor café para tu día
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Descubre nuestra selección de cafés premium, postres artesanales y combos especiales. Calidad y sabor en
                cada taza.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/catalog">Ver Catálogo</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/combos">Ver Combos</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-auto lg:h-[500px]">
              <Image
                src="/warm-coffee-shop.png"
                alt="Cafetería Sweet"
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="rounded-full bg-primary/10 p-3">
                  <Coffee className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Café Premium</h3>
                <p className="text-sm text-muted-foreground">Granos seleccionados de las mejores regiones</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="rounded-full bg-primary/10 p-3">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Calidad Garantizada</h3>
                <p className="text-sm text-muted-foreground">Productos frescos preparados diariamente</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="rounded-full bg-primary/10 p-3">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Entrega Rápida</h3>
                <p className="text-sm text-muted-foreground">Recibe tu pedido en tiempo récord</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="rounded-full bg-primary/10 p-3">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Ofertas Especiales</h3>
                <p className="text-sm text-muted-foreground">Descuentos y combos exclusivos</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories && categories.length > 0 && (
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-balance">Nuestras Categorías</h2>
                <p className="text-muted-foreground text-pretty">Explora nuestra variedad de productos</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((category) => (
                  <Link key={category.id} href={`/catalog?category=${category.id}`}>
                    <Card className="overflow-hidden transition-all hover:shadow-lg">
                      <div className="relative aspect-square">
                        <Image
                          src={category.image_url || "/placeholder.svg?height=300&width=300"}
                          alt={category.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold">{category.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <h2 className="text-3xl font-bold tracking-tight text-balance">Productos Destacados</h2>
                  <p className="text-muted-foreground text-pretty">Los favoritos de nuestros clientes</p>
                </div>
                <Button variant="outline" asChild>
                  <Link href="/catalog">Ver Todos</Link>
                </Button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.map((product) => (
                  <Link key={product.id} href={`/products/${product.id}`}>
                    <Card className="overflow-hidden transition-all hover:shadow-lg">
                      <div className="relative aspect-square">
                        <Image
                          src={product.image_url || "/placeholder.svg?height=400&width=400"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{product.name}</h3>
                            <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                          {product.category && (
                            <span className="text-xs text-muted-foreground">{product.category.name}</span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container">
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              ¿Listo para disfrutar del mejor café?
            </h2>
            <p className="text-lg text-pretty max-w-2xl opacity-90">
              Regístrate ahora y obtén un 10% de descuento en tu primera compra
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/sign-up">Comenzar Ahora</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-secondary/30 py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Coffee className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-primary">Sweet</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Tu cafetería virtual de confianza. Calidad y sabor en cada taza.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-semibold">Productos</h3>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/catalog" className="hover:text-foreground">
                  Catálogo
                </Link>
                <Link href="/combos" className="hover:text-foreground">
                  Combos
                </Link>
              </nav>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-semibold">Empresa</h3>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/about" className="hover:text-foreground">
                  Nosotros
                </Link>
                <Link href="/contact" className="hover:text-foreground">
                  Contacto
                </Link>
              </nav>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-semibold">Legal</h3>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/privacy" className="hover:text-foreground">
                  Privacidad
                </Link>
                <Link href="/terms" className="hover:text-foreground">
                  Términos
                </Link>
              </nav>
            </div>
          </div>

          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Sweet. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}