"use client"

import { Coffee, LayoutDashboard, Package, ShoppingCart, Tag, Users, Box } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { UserNav } from "@/components/user-nav"
import type { Profile } from "@/lib/types"
import { cn } from "@/lib/utils"

interface AdminNavProps {
  profile: Profile
}

export function AdminNav({ profile }: AdminNavProps) {
  const pathname = usePathname()

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", label: "Productos", icon: Package },
    { href: "/admin/categories", label: "Categorías", icon: Box },
    { href: "/admin/combos", label: "Combos", icon: Coffee },
    { href: "/admin/orders", label: "Pedidos", icon: ShoppingCart },
    { href: "/admin/discounts", label: "Descuentos", icon: Tag },
    { href: "/admin/users", label: "Usuarios", icon: Users },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-primary">Sweet Admin</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <UserNav profile={profile} />
      </div>
    </header>
  )
}
