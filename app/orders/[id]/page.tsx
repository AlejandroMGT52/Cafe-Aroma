import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Coffee, ShoppingBag, ArrowLeft, Download } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { redirect, notFound } from "next/navigation"

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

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
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (!order) {
    notFound()
  }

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

  const getStatusMessage = (status: string) => {
    switch (status) {
      case "pending":
        return "Tu pedido ha sido recibido y está pendiente de confirmación."
      case "processing":
        return "Tu pedido está siendo preparado."
      case "completed":
        return "Tu pedido ha sido completado y entregado."
      case "cancelled":
        return "Este pedido ha sido cancelado."
      default:
        return ""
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
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/orders">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Mis Pedidos
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            {/* Order Details */}
            <div className="flex flex-col gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col gap-2">
                      <CardTitle>Pedido #{order.id.slice(0, 8).toUpperCase()}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Realizado el{" "}
                        {new Date(order.created_at).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    {getStatusBadge(order.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm">{getStatusMessage(order.status)}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Productos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    {order.order_items?.map((item: any) => (
                      <div key={item.id} className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium">{item.product?.name || item.combo?.name}</span>
                          <span className="text-sm text-muted-foreground">
                            Cantidad: {item.quantity} × ${item.unit_price.toFixed(2)}
                          </span>
                        </div>
                        <span className="font-semibold">${item.subtotal.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Información de Entrega</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium">Cliente</span>
                      <span className="text-sm text-muted-foreground">{profile?.full_name || "Usuario"}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium">Correo Electrónico</span>
                      <span className="text-sm text-muted-foreground">{profile?.email}</span>
                    </div>
                    {profile?.phone && (
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium">Teléfono</span>
                        <span className="text-sm text-muted-foreground">{profile.phone}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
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
                    <span className="font-semibold">${order.total.toFixed(2)}</span>
                  </div>

                  {order.discount_amount > 0 && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Descuento</span>
                        <span className="font-semibold text-green-600">-${order.discount_amount.toFixed(2)}</span>
                      </div>
                      {order.discount_code && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Código aplicado</span>
                          <Badge variant="secondary">{order.discount_code}</Badge>
                        </div>
                      )}
                    </>
                  )}

                  <Separator />

                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${order.final_total.toFixed(2)}</span>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar Factura
                  </Button>
                </CardContent>
              </Card>

              {order.status === "pending" && (
                <Card className="mt-4">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground text-center">
                      ¿Necesitas ayuda con tu pedido? Contáctanos a través de nuestro correo o teléfono.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
