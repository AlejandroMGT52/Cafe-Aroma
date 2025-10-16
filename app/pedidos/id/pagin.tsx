import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { redirect } from "next/navigation"
import { AdminNav } from "@/components/admin-nav"
import { Button } from "@/components/ui/button"

export default async function AdminOrdersPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || profile.role !== "admin") {
    redirect("/")
  }

    .from("orders")
    .select(
      `
      *,
      order_items (
        *,
        product:products (*),
        combo:combos (*)
      ),
      user:profiles!orders_user_id_fkey (
        full_name,
        email
      )
    `,
    )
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
      <AdminNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">Gestión de Pedidos</h1>
              <p className="text-muted-foreground text-pretty">Administra todos los pedidos de los clientes</p>
            </div>

            {orders && orders.length > 0 ? (
              <div className="flex flex-col gap-4">
                {orders.map((order: any) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-1">
                          <CardTitle className="text-base">Pedido #{order.id.slice(0, 8).toUpperCase()}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Cliente: {order.user?.full_name || "Usuario"} ({order.user?.email})
                          </p>
                          <p className="text-sm text-muted-foreground">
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
                          <Link href={`/admin/orders/${order.id}`}>Ver y Gestionar</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay pedidos registrados</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
