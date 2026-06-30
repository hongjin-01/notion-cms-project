import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
    return (
        <section className="py-24">
            <div className="container mx-auto max-w-3xl px-4 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    지금 바로 시작하세요
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    설치는 이미 완료되어 있습니다. 코드를 열고 나만의 프로젝트를 만들어보세요.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button asChild size="lg" className="gap-2">
                        <Link href="/dashboard">
                            대시보드 탐색하기
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/showcase">컴포넌트 보기</Link>
                    </Button>
                </div>
                <div className="mt-10 rounded-xl border bg-muted/50 p-4 font-mono text-sm text-muted-foreground">
                    <span className="text-green-500 dark:text-green-400">$</span>{" "}
                    git clone https://github.com/your-org/starterkit && cd starterkit && npm install
                </div>
            </div>
        </section>
    )
}
