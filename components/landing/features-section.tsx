import {
    Zap,
    Palette,
    Shield,
    Smartphone,
    Code2,
    LayoutDashboard,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const features = [
    {
        icon: Zap,
        title: "빠른 성능",
        description:
            "Next.js App Router와 React Server Components로 최적의 성능을 제공합니다.",
    },
    {
        icon: Palette,
        title: "완성도 높은 디자인",
        description:
            "shadcn/ui와 TailwindCSS로 구성된 아름다운 컴포넌트 시스템을 활용하세요.",
    },
    {
        icon: Shield,
        title: "타입 안전성",
        description:
            "TypeScript로 전체 코드베이스의 타입 안전성을 보장합니다.",
    },
    {
        icon: Smartphone,
        title: "완전 반응형",
        description:
            "모바일부터 데스크탑까지 모든 화면 크기에 완벽하게 대응합니다.",
    },
    {
        icon: Code2,
        title: "개발자 경험",
        description:
            "ESLint, 절대 경로 임포트, 핫 리로드 등 최고의 개발 경험을 제공합니다.",
    },
    {
        icon: LayoutDashboard,
        title: "대시보드 포함",
        description:
            "사이드바, 통계 카드, 활동 피드가 포함된 완성된 대시보드를 제공합니다.",
    },
]

export function FeaturesSection() {
    return (
        <section id="features" className="py-20">
            <div className="container mx-auto max-w-6xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        모든 것이 준비되어 있습니다
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        프로덕션에 필요한 모든 요소를 미리 갖춰두었습니다.
                        바로 비즈니스 로직에 집중하세요.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => {
                        const Icon = feature.icon
                        return (
                            <Card key={feature.title} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="size-5" />
                                    </div>
                                    <CardTitle className="text-base">{feature.title}</CardTitle>
                                    <CardDescription>{feature.description}</CardDescription>
                                </CardHeader>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
