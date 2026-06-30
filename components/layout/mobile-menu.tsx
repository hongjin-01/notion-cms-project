"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Separator } from "@/components/ui/separator"

const navLinks = [
    { label: "홈", href: "/" },
    { label: "기능", href: "/#features" },
    { label: "대시보드", href: "/dashboard" },
    { label: "쇼케이스", href: "/showcase" },
]

export function MobileMenu() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="메뉴 열기">
                    <Menu className="size-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
                <SheetHeader>
                    <SheetTitle asChild>
                        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                            <span className="text-primary">⬡</span>
                            <span>StarterKit</span>
                        </Link>
                    </SheetTitle>
                </SheetHeader>
                <Separator />
                <nav className="flex flex-col gap-1 px-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="mt-auto px-4 pb-4 flex items-center justify-between">
                    <ThemeToggle />
                    <Button asChild size="sm">
                        <Link href="/dashboard">시작하기</Link>
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    )
}
