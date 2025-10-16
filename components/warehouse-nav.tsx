"use client"

import { Coffee, LayoutDashboard, Package, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { UserNav } from "@/components/user-nav"
import type { Profile } from "@/lib/types"
import { cn } from "@/lib/utils"

interface WarehouseNavProps {
  profile: Profile
}

export function WarehouseNav({ profile }: WarehouseNavProps) {
  const pathname = usePathname()

  const navItems = [
    { href: "/warehouse", label: "Dashboard", icon: LayoutDashboard },
    { href: "/warehouse/inventory", label: "Inventario", icon: Package },
    { href: "/warehouse/low-stock", label: "Stock Bajo", icon: AlertTriangle },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-primary">Sweet Bodega</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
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
