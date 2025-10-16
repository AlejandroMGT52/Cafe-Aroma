import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coffee, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { redirect } from "next/navigation"

export default async function OrdersPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


    .from("orders")
    .select(
      `
      *,
      order_items (
        *,
        product:products (*),
        combo:combos (*)
      )
    `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pendiente</Badge>
      case "processing":
        return <Badge variant="default">En Proceso</Badge>
      case "completed":
        return (
          <Badge variant="default" className="bg-green-600">
            Completado
          </Badge>
        )
      case "cancelled":
        return <Badge variant="destructive">Cancelado</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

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
              <h1 className="text-3xl font-bold tracking-tight text-balance">Mis Pedidos</h1>
              <p className="text-muted-foreground text-pretty">Historial de tus pedidos realizados</p>
            </div>

            {orders && orders.length > 0 ? (
              <div className="flex flex-col gap-4">
                {orders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">Pedido #{order.id.slice(0, 8)}</CardTitle>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                          {order.order_items?.map((item: any) => (
                            <div key={item.id} className="flex items-center justify-between text-sm">
                              <span>
                                {item.quantity}x {item.product?.name || item.combo?.name}
                              </span>
                              <span className="font-semibold">${item.subtotal.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t pt-4 flex items-center justify-between">
                          <span className="font-semibold">Total</span>
                          <span className="text-lg font-bold text-primary">${order.final_total.toFixed(2)}</span>
                        </div>
                        <Button variant="outline" asChild>
                          <Link href={`/orders/${order.id}`}>Ver Detalles</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <ShoppingBag className="h-16 w-16 text-muted-foreground" />
                  <div className="flex flex-col items-center gap-2 text-center">
                    <h3 className="text-lg font-semibold">No tienes pedidos aún</h3>
                    <p className="text-sm text-muted-foreground">Realiza tu primer pedido para verlo aquí</p>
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
