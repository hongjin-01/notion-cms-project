"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { MobileMenu } from "@/components/layout/mobile-menu"
import { cn } from "@/lib/utils"

const navLinks = [
    { label: "홈", href: "/" },
    { label: "기능", href: "/#features" },
    { label: "대시보드", href: "/dashboard" },
    { label: "쇼케이스", href: "/showcase" },
]

export function Navbar() {
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10)
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-200",
                scrolled
                    ? "border-b bg-background/80 backdrop-blur-md shadow-xs"
                    : "bg-background/0"
            )}
        >
            <div className="container mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                    <span className="text-primary">⬡</span>
                    <span>StarterKit</span>
                </Link>

                <nav className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button asChild size="sm" className="hidden md:inline-flex">
                        <Link href="/dashboard">시작하기</Link>
                    </Button>
                    <MobileMenu />
                </div>
            </div>
        </header>
    )
}
