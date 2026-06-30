import { BarChart3, TrendingUp, Users, DollarSign } from "lucide-react"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ActivityList } from "@/components/dashboard/activity-list"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const statsData = [
    {
        title: "총 사용자",
        value: "12,847",
        change: "+12.5%",
        changeType: "up" as const,
        progress: 68,
        icon: Users,
    },
    {
        title: "월 매출",
        value: "₩8,450,000",
        change: "+8.2%",
        changeType: "up" as const,
        progress: 54,
        icon: DollarSign,
    },
    {
        title: "활성 세션",
        value: "3,241",
        change: "-2.1%",
        changeType: "down" as const,
        progress: 32,
        icon: TrendingUp,
    },
    {
        title: "전환율",
        value: "4.7%",
        change: "+0.3%",
        changeType: "up" as const,
        progress: 47,
        icon: BarChart3,
    },
]

const quickStats = [
    { label: "완료된 작업", value: "142 / 200" , progress: 71 },
    { label: "스토리지 사용량", value: "48.2 GB / 100 GB", progress: 48 },
    { label: "API 호출", value: "98,421 / 100,000", progress: 98 },
    { label: "팀 멤버", value: "8 / 10", progress: 80 },
]

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">대시보드</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        전체 현황을 한눈에 확인하세요
                    </p>
                </div>
                <Button variant="outline" size="sm">
                    리포트 내보내기
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statsData.map((stat) => (
                    <StatsCard key={stat.title} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <ActivityList />

                <Card>
                    <CardHeader>
                        <CardTitle>현황 요약</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        {quickStats.map((stat) => (
                            <div key={stat.label} className="space-y-1.5">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="font-medium">{stat.label}</span>
                                    <span className="text-muted-foreground">{stat.value}</span>
                                </div>
                                <Progress value={stat.progress} className="h-1.5" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
