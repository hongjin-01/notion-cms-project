import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
    title: "분석",
}

const periods = ["7일", "30일", "90일"]

const channelData = [
    { label: "자연 검색", value: 42, color: "text-blue-600 dark:text-blue-400" },
    { label: "직접 방문", value: 28, color: "text-emerald-600 dark:text-emerald-400" },
    { label: "소셜 미디어", value: 18, color: "text-violet-600 dark:text-violet-400" },
    { label: "이메일", value: 12, color: "text-amber-600 dark:text-amber-400" },
]

const weeklyData = [
    { day: "월", visitors: 1240 },
    { day: "화", visitors: 980 },
    { day: "수", visitors: 1560 },
    { day: "목", visitors: 1380 },
    { day: "금", visitors: 1720 },
    { day: "토", visitors: 890 },
    { day: "일", visitors: 760 },
]

const maxVisitors = Math.max(...weeklyData.map((d) => d.visitors))

export default function AnalyticsPage() {
    return (
        <div className="flex flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">분석</h1>
                    <p className="text-sm text-muted-foreground mt-1">트래픽 및 전환율 현황</p>
                </div>
                <div className="flex gap-1.5">
                    {periods.map((p, i) => (
                        <Badge key={p} variant={i === 1 ? "default" : "outline"}>
                            {p}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* 주간 방문자 */}
                <Card>
                    <CardHeader>
                        <CardTitle>주간 방문자</CardTitle>
                        <CardDescription>최근 7일 일별 방문자 수</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end gap-2 h-32">
                            {weeklyData.map((d) => (
                                <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                                    <div
                                        className="w-full rounded-t-sm bg-primary/80 transition-all"
                                        style={{ height: `${(d.visitors / maxVisitors) * 100}%` }}
                                    />
                                    <span className="text-xs text-muted-foreground">{d.day}</span>
                                </div>
                            ))}
                        </div>
                        <Separator className="my-4" />
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">이번 주 합계</span>
                            <span className="font-semibold">
                                {weeklyData.reduce((s, d) => s + d.visitors, 0).toLocaleString()}
                            </span>
                        </div>
                    </CardContent>
                </Card>

                {/* 채널별 트래픽 */}
                <Card>
                    <CardHeader>
                        <CardTitle>채널별 트래픽</CardTitle>
                        <CardDescription>유입 경로 비율 분석</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {channelData.map((ch) => (
                            <div key={ch.label} className="space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">{ch.label}</span>
                                    <span className={ch.color}>{ch.value}%</span>
                                </div>
                                <Progress value={ch.value} className="h-1.5" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* 전환율 요약 */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                    { label: "페이지뷰", value: "98,421", change: "+14.2%" },
                    { label: "고유 방문자", value: "12,847", change: "+8.5%" },
                    { label: "전환율", value: "4.7%", change: "+0.3%" },
                ].map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="pt-5">
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                            <p className="text-2xl font-bold mt-1">{stat.value}</p>
                            <Badge variant="secondary" className="mt-2 text-emerald-600 dark:text-emerald-400">
                                {stat.change}
                            </Badge>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
