import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { UserPlus } from "lucide-react"

export const metadata: Metadata = {
    title: "사용자",
}

const users = [
    { id: 1, name: "김지수", email: "jisu@example.com", role: "관리자", status: "활성", initials: "KJ" },
    { id: 2, name: "이민준", email: "minjun@example.com", role: "편집자", status: "활성", initials: "LM" },
    { id: 3, name: "박서연", email: "seoyeon@example.com", role: "뷰어", status: "활성", initials: "PS" },
    { id: 4, name: "최도현", email: "dohyun@example.com", role: "편집자", status: "비활성", initials: "CD" },
    { id: 5, name: "정수아", email: "sua@example.com", role: "뷰어", status: "검토중", initials: "JS" },
    { id: 6, name: "한예진", email: "yejin@example.com", role: "뷰어", status: "활성", initials: "HY" },
]

const statusVariant: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
    활성: "secondary",
    비활성: "outline",
    검토중: "default",
}

const roleColor: Record<string, string> = {
    관리자: "text-violet-600 dark:text-violet-400",
    편집자: "text-blue-600 dark:text-blue-400",
    뷰어: "text-muted-foreground",
}

export default function UsersPage() {
    return (
        <div className="flex flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">사용자</h1>
                    <p className="text-sm text-muted-foreground mt-1">팀 멤버 관리</p>
                </div>
                <Button size="sm" className="gap-1.5">
                    <UserPlus className="size-4" />
                    팀원 초대
                </Button>
            </div>

            {/* 요약 통계 */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: "전체 사용자", value: users.length },
                    { label: "활성", value: users.filter((u) => u.status === "활성").length },
                    { label: "이번 달 신규", value: 2 },
                ].map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="pt-5 text-center">
                            <p className="text-3xl font-bold">{stat.value}</p>
                            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* 사용자 목록 */}
            <Card>
                <CardHeader>
                    <CardTitle>전체 목록</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    {users.map((user, index) => (
                        <div key={user.id}>
                            {index > 0 && <Separator />}
                            <div className="flex items-center gap-4 px-6 py-3">
                                <Avatar className="size-9 shrink-0">
                                    <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium leading-none">{user.name}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{user.email}</p>
                                </div>
                                <span className={`text-xs font-medium ${roleColor[user.role] ?? ""}`}>
                                    {user.role}
                                </span>
                                <Badge variant={statusVariant[user.status] ?? "outline"} className="text-xs">
                                    {user.status}
                                </Badge>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
