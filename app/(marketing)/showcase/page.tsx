import type { Metadata } from "next"
import {
    Bell,
    Check,
    ChevronDown,
    Download,
    ExternalLink,
    Heart,
    Plus,
    Settings,
    Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

export const metadata: Metadata = {
    title: "컴포넌트 쇼케이스",
}

function ShowcaseRow({
    title,
    children,
}: {
    title: string
    children: React.ReactNode
}) {
    return (
        <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {title}
            </h3>
            <div className="flex flex-wrap items-center gap-2">{children}</div>
        </div>
    )
}

export default function ShowcasePage() {
    return (
        <div className="container mx-auto max-w-5xl px-4 py-12">
            <div className="mb-10">
                <h1 className="text-3xl font-bold">컴포넌트 쇼케이스</h1>
                <p className="mt-2 text-muted-foreground">
                    shadcn/ui 기반의 컴포넌트 컬렉션. 각 컴포넌트의 variant와 크기를 확인하세요.
                </p>
            </div>

            <Tabs defaultValue="buttons">
                <TabsList className="mb-6">
                    <TabsTrigger value="buttons">버튼</TabsTrigger>
                    <TabsTrigger value="cards">카드</TabsTrigger>
                    <TabsTrigger value="status">상태</TabsTrigger>
                    <TabsTrigger value="misc">기타</TabsTrigger>
                </TabsList>

                {/* 버튼 탭 */}
                <TabsContent value="buttons" className="space-y-8">
                    <ShowcaseRow title="Variants">
                        <Button variant="default">Default</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="ghost">Ghost</Button>
                        <Button variant="destructive">Destructive</Button>
                        <Button variant="link">Link</Button>
                    </ShowcaseRow>
                    <Separator />
                    <ShowcaseRow title="Sizes">
                        <Button size="lg">Large</Button>
                        <Button size="default">Default</Button>
                        <Button size="sm">Small</Button>
                        <Button size="xs">XSmall</Button>
                    </ShowcaseRow>
                    <Separator />
                    <ShowcaseRow title="아이콘 포함">
                        <Button className="gap-1.5">
                            <Plus className="size-4" />
                            새로 만들기
                        </Button>
                        <Button variant="outline" className="gap-1.5">
                            <Download className="size-4" />
                            다운로드
                        </Button>
                        <Button variant="secondary" className="gap-1.5">
                            <ExternalLink className="size-4" />
                            링크
                        </Button>
                        <Button variant="destructive" className="gap-1.5">
                            <Trash2 className="size-4" />
                            삭제
                        </Button>
                    </ShowcaseRow>
                    <Separator />
                    <ShowcaseRow title="아이콘 버튼">
                        <Button size="icon-lg" variant="default"><Bell /></Button>
                        <Button size="icon" variant="outline"><Settings /></Button>
                        <Button size="icon-sm" variant="ghost"><Heart /></Button>
                        <Button size="icon-xs" variant="secondary"><Check /></Button>
                    </ShowcaseRow>
                    <Separator />
                    <ShowcaseRow title="상태">
                        <Button disabled>비활성화</Button>
                        <Button variant="outline" disabled>비활성화 아웃라인</Button>
                        <Button className="gap-1.5">
                            <ChevronDown className="size-4" />
                            드롭다운
                        </Button>
                    </ShowcaseRow>
                </TabsContent>

                {/* 카드 탭 */}
                <TabsContent value="cards" className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>기본 카드</CardTitle>
                                <CardDescription>
                                    기본 Card 컴포넌트입니다. 헤더, 컨텐츠, 푸터로 구성됩니다.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    카드 본문 내용이 여기에 들어갑니다.
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline" size="sm">취소</Button>
                                <Button size="sm" className="ml-2">확인</Button>
                            </CardFooter>
                        </Card>

                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>통계 카드</CardTitle>
                                    <Badge variant="secondary">+12.5%</Badge>
                                </div>
                                <CardDescription>이번 달 사용자 수</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold">12,847</p>
                                <Progress value={68} className="mt-3 h-1.5" />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarFallback>KJ</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-base">김지수</CardTitle>
                                        <CardDescription>프론트엔드 개발자</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    Next.js와 TypeScript를 주로 사용하는 프론트엔드 개발자입니다.
                                </p>
                            </CardContent>
                        </Card>

                        <Card size="sm">
                            <CardHeader>
                                <CardTitle>Small 카드</CardTitle>
                                <CardDescription>size="sm" 옵션으로 더 작은 패딩을 사용합니다.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">컴팩트한 레이아웃에 적합합니다.</p>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* 상태 탭 */}
                <TabsContent value="status" className="space-y-8">
                    <ShowcaseRow title="Badge Variants">
                        <Badge variant="default">Default</Badge>
                        <Badge variant="secondary">Secondary</Badge>
                        <Badge variant="outline">Outline</Badge>
                        <Badge variant="destructive">Destructive</Badge>
                        <Badge variant="ghost">Ghost</Badge>
                    </ShowcaseRow>
                    <Separator />
                    <ShowcaseRow title="상태 배지">
                        <Badge variant="secondary" className="text-emerald-600 dark:text-emerald-400">완료</Badge>
                        <Badge variant="default">진행중</Badge>
                        <Badge variant="outline">검토중</Badge>
                        <Badge variant="destructive">오류</Badge>
                    </ShowcaseRow>
                    <Separator />
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                            Avatar
                        </h3>
                        <div className="flex items-center gap-3">
                            <Avatar className="size-12">
                                <AvatarFallback className="text-base">김지</AvatarFallback>
                            </Avatar>
                            <Avatar>
                                <AvatarFallback>LM</AvatarFallback>
                            </Avatar>
                            <Avatar className="size-8">
                                <AvatarFallback className="text-xs">PS</AvatarFallback>
                            </Avatar>
                            <Avatar className="size-6">
                                <AvatarFallback className="text-xs">CD</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </TabsContent>

                {/* 기타 탭 */}
                <TabsContent value="misc" className="space-y-8">
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                            Progress
                        </h3>
                        <div className="space-y-3 max-w-md">
                            <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>완료된 작업</span>
                                    <span className="text-muted-foreground">71%</span>
                                </div>
                                <Progress value={71} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>스토리지 사용량</span>
                                    <span className="text-muted-foreground">48%</span>
                                </div>
                                <Progress value={48} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>API 호출</span>
                                    <span className="text-muted-foreground text-red-500">98%</span>
                                </div>
                                <Progress value={98} />
                            </div>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                            Separator
                        </h3>
                        <div className="space-y-2 max-w-md">
                            <p className="text-sm">위 섹션</p>
                            <Separator />
                            <p className="text-sm">아래 섹션</p>
                        </div>
                        <div className="flex h-8 items-center gap-3">
                            <span className="text-sm">왼쪽</span>
                            <Separator orientation="vertical" />
                            <span className="text-sm">가운데</span>
                            <Separator orientation="vertical" />
                            <span className="text-sm">오른쪽</span>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
