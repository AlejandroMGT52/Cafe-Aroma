"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import type { Profile } from "@/lib/types"

interface UserNavProps {
  profile: Profile
}

export function UserNav({ profile }: UserNavProps) {
  const router = useRouter()

  const handleSignOut = async () => {
    router.push("/")
    router.refresh()
  }

  const getInitials = (name: string | null) => {
    if (!name) return "U"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarFallback>{getInitials(profile.full_name)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium leading-none">{profile.full_name || "Usuario"}</p>
            <p className="text-xs leading-none text-muted-foreground">{profile.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href="/orders">Mis Pedidos</a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href="/cart">Mi Carrito</a>
        </DropdownMenuItem>
        {(profile.role === "admin" || profile.role === "warehouse_editor") && (
          <>
            <DropdownMenuSeparator />
            {profile.role === "admin" && (
              <DropdownMenuItem asChild>
                <a href="/admin">Panel de Administración</a>
              </DropdownMenuItem>
            )}
            {(profile.role === "admin" || profile.role === "warehouse_editor") && (
              <DropdownMenuItem asChild>
                <a href="/warehouse">Gestión de Bodega</a>
              </DropdownMenuItem>
            )}
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut}>Cerrar Sesión</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
