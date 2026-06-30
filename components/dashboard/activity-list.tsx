import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
    {
        id: 1,
        user: "김지수",
        initials: "KJ",
        action: "새 프로젝트를 생성했습니다",
        time: "2분 전",
        status: "완료",
    },
    {
        id: 2,
        user: "이민준",
        initials: "LM",
        action: "대시보드 설정을 변경했습니다",
        time: "15분 전",
        status: "진행중",
    },
    {
        id: 3,
        user: "박서연",
        initials: "PS",
        action: "팀원을 초대했습니다",
        time: "1시간 전",
        status: "완료",
    },
    {
        id: 4,
        user: "최도현",
        initials: "CD",
        action: "리포트를 내보냈습니다",
        time: "3시간 전",
        status: "완료",
    },
    {
        id: 5,
        user: "정수아",
        initials: "JS",
        action: "API 키를 재발급했습니다",
        time: "1일 전",
        status: "검토중",
    },
]

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
    완료: "secondary",
    진행중: "default",
    검토중: "outline",
}

export function ActivityList() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>최근 활동</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3">
                            <Avatar className="size-8 shrink-0">
                                <AvatarFallback className="text-xs">{activity.initials}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm">
                                    <span className="font-medium">{activity.user}</span>
                                    {" "}
                                    <span className="text-muted-foreground">{activity.action}</span>
                                </p>
                                <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                            </div>
                            <Badge variant={statusVariant[activity.status] ?? "secondary"} className="shrink-0 text-xs">
                                {activity.status}
                            </Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
