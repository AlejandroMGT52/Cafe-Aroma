import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { redirect } from "next/navigation"
import { AdminNav } from "@/components/admin-nav"

export default async function AdminUsersPage() {

  const {
    data: { user },

  if (!user) {
    redirect("/auth/login")
  }


  if (!profile || profile.role !== "admin") {
    redirect("/")
  }


  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge variant="destructive">Administrador</Badge>
      case "warehouse_editor":
        return <Badge variant="default">Editor de Bodega</Badge>
      case "user":
        return <Badge variant="secondary">Usuario</Badge>
      default:
        return <Badge>{role}</Badge>
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AdminNav profile={profile} />

      <main className="flex-1">
        <div className="container py-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">Gestión de Usuarios</h1>
              <p className="text-muted-foreground text-pretty">Administra los usuarios del sistema</p>
            </div>

            {users && users.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {users.map((userProfile) => (
                  <Card key={userProfile.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-base">{userProfile.full_name || "Usuario"}</CardTitle>
                        {getRoleBadge(userProfile.role)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-2 text-sm">
                        <div className="flex flex-col gap-1">
                          <span className="text-muted-foreground">Email</span>
                          <span className="font-medium">{userProfile.email}</span>
                        </div>
                        {userProfile.phone && (
                          <div className="flex flex-col gap-1">
                            <span className="text-muted-foreground">Teléfono</span>
                            <span className="font-medium">{userProfile.phone}</span>
                          </div>
                        )}
                        <div className="flex flex-col gap-1">
                          <span className="text-muted-foreground">Registrado</span>
                          <span>{new Date(userProfile.created_at).toLocaleDateString("es-ES")}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
                  <p className="text-muted-foreground">No hay usuarios registrados</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
