"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    BarChart3,
    Settings,
    Users,
    Home,
    Layers,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const navItems = [
    { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
    { label: "분석", href: "/dashboard/analytics", icon: BarChart3 },
    { label: "사용자", href: "/dashboard/users", icon: Users },
    { label: "설정", href: "/dashboard/settings", icon: Settings },
]

const quickLinks = [
    { label: "홈", href: "/", icon: Home },
    { label: "쇼케이스", href: "/showcase", icon: Layers },
]

function SidebarItem({
    href,
    icon: Icon,
    label,
}: {
    href: string
    icon: typeof LayoutDashboard
    label: string
}) {
    const pathname = usePathname()
    const isActive = pathname === href

    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
        >
            <Icon className="size-4 shrink-0" />
            {label}
        </Link>
    )
}

export function DashboardSidebar() {
    return (
        <aside className="hidden md:flex w-60 shrink-0 flex-col border-r bg-sidebar">
            <div className="flex h-14 items-center border-b px-4">
                <Link href="/" className="flex items-center gap-2 font-bold">
                    <span className="text-primary">⬡</span>
                    <span>StarterKit</span>
                </Link>
            </div>
            <ScrollArea className="flex-1 px-3 py-4">
                <div className="space-y-1">
                    <p className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        메인
                    </p>
                    {navItems.map((item) => (
                        <SidebarItem key={item.href} {...item} />
                    ))}
                </div>
                <Separator className="my-4" />
                <div className="space-y-1">
                    <p className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        바로가기
                    </p>
                    {quickLinks.map((item) => (
                        <SidebarItem key={item.href} {...item} />
                    ))}
                </div>
            </ScrollArea>
            <div className="border-t p-3">
                <div className="flex items-center gap-3 rounded-lg px-2 py-2">
                    <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            HJ
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <p className="text-sm font-medium leading-none truncate">홍진</p>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                            liant72@hanmail.net
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    )
}
