import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Coffee, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { redirect } from "next/navigation"
import { CartItemRow } from "@/components/cart-item-row"
import { ApplyDiscountForm } from "@/components/apply-discount-form"
import { CheckoutButton } from "@/components/checkout-button"

export default async function CartPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


    .from("cart_items")
    .select(
      `
      *,
      product:products (*),
      combo:combos (
        *,
        combo_products (
          quantity,
          product:products (name)
        )
      )
    `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const calculateSubtotal = () => {
    if (!cartItems) return 0
    return cartItems.reduce((total, item) => {
      const price = item.product?.price || item.combo?.price || 0
      return total + price * item.quantity
    }, 0)
  }

  const subtotal = calculateSubtotal()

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
            <Button variant="ghost" size="icon" asChild>
              <Link href="/cart">
                <ShoppingBag className="h-5 w-5" />
              </Link>
            </Button>
            {profile && <UserNav profile={profile} />}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">Mi Carrito</h1>
              <p className="text-muted-foreground text-pretty">Revisa tus productos antes de realizar el pedido</p>
            </div>

            {cartItems && cartItems.length > 0 ? (
              <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                {/* Cart Items */}
                <div className="flex flex-col gap-4">
                  {cartItems.map((item) => (
                    <CartItemRow key={item.id} item={item} />
                  ))}
                </div>

                {/* Order Summary */}
                <div className="lg:sticky lg:top-24 h-fit">
                  <Card>
                    <CardHeader>
                      <CardTitle>Resumen del Pedido</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-semibold">${subtotal.toFixed(2)}</span>
                      </div>

                      <ApplyDiscountForm subtotal={subtotal} />

                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between text-lg font-bold">
                          <span>Total</span>
                          <span className="text-primary">${subtotal.toFixed(2)}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <CheckoutButton cartItems={cartItems} subtotal={subtotal} />
                    </CardFooter>
                  </Card>
                </div>
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <ShoppingBag className="h-16 w-16 text-muted-foreground" />
                  <div className="flex flex-col items-center gap-2 text-center">
                    <h3 className="text-lg font-semibold">Tu carrito está vacío</h3>
                    <p className="text-sm text-muted-foreground">Agrega productos para comenzar tu pedido</p>
                  </div>
                  <Button asChild>
                    <Link href="/catalog">Explorar Productos</Link>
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
