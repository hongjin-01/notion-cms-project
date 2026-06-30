import Link from "next/link"
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-20 pb-24">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.08),transparent)]" />
            <div className="container mx-auto max-w-4xl px-4 text-center">
                <Badge variant="secondary" className="mb-6 gap-1.5">
                    <Sparkles className="size-3" />
                    v1.0 출시 — Next.js 16 + shadcn/ui
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    모던 웹을 위한
                    <span className="block text-muted-foreground">스타터킷</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                    Next.js App Router, TypeScript, TailwindCSS, shadcn/ui로 구성된
                    프로덕션 레디 스타터킷. 빠르게 시작하고 확장하세요.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button asChild size="lg" className="gap-2">
                        <Link href="/dashboard">
                            대시보드 보기
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="gap-2">
                        <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="size-4" />
                            GitHub
                        </Link>
                    </Button>
                </div>
                <div className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                    <span>✓ TypeScript</span>
                    <span>✓ 다크모드</span>
                    <span>✓ 반응형</span>
                    <span>✓ 접근성</span>
                </div>
            </div>
        </section>
    )
}
