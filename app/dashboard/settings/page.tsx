import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/layout/theme-toggle"

export const metadata: Metadata = {
    title: "설정",
}

const notificationItems = [
    { label: "이메일 알림", description: "새 활동에 대한 이메일 수신", enabled: true },
    { label: "마케팅 알림", description: "제품 업데이트 및 뉴스레터", enabled: false },
    { label: "보안 알림", description: "로그인 및 계정 보안 이벤트", enabled: true },
]

export default function SettingsPage() {
    return (
        <div className="flex flex-col gap-6 p-6 max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold">설정</h1>
                <p className="text-sm text-muted-foreground mt-1">계정 및 앱 환경을 관리합니다</p>
            </div>

            {/* 프로필 */}
            <Card>
                <CardHeader>
                    <CardTitle>프로필</CardTitle>
                    <CardDescription>계정 기본 정보</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="size-14">
                            <AvatarFallback className="text-lg bg-primary/10 text-primary">HJ</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">홍진</p>
                            <p className="text-sm text-muted-foreground">liant72@hanmail.net</p>
                        </div>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-muted-foreground">역할</p>
                            <p className="font-medium mt-0.5">관리자</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground">가입일</p>
                            <p className="font-medium mt-0.5">2026년 6월</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* 외관 */}
            <Card>
                <CardHeader>
                    <CardTitle>외관</CardTitle>
                    <CardDescription>테마 및 화면 설정</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium">다크 모드</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                라이트 / 다크 테마를 전환합니다
                            </p>
                        </div>
                        <ThemeToggle />
                    </div>
                </CardContent>
            </Card>

            {/* 알림 */}
            <Card>
                <CardHeader>
                    <CardTitle>알림</CardTitle>
                    <CardDescription>알림 수신 설정</CardDescription>
                </CardHeader>
                <CardContent className="space-y-0">
                    {notificationItems.map((item, index) => (
                        <div key={item.label}>
                            {index > 0 && <Separator className="my-3" />}
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">{item.label}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                                </div>
                                <Badge variant={item.enabled ? "default" : "outline"}>
                                    {item.enabled ? "켜짐" : "꺼짐"}
                                </Badge>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
