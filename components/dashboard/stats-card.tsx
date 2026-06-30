import { type LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface StatsCardProps {
    title: string
    value: string
    change: string
    changeType: "up" | "down" | "neutral"
    progress: number
    icon: LucideIcon
}

export function StatsCard({
    title,
    value,
    change,
    changeType,
    progress,
    icon: Icon,
}: StatsCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-2xl font-bold">{value}</p>
                <div className="flex items-center gap-2">
                    <Badge
                        variant="secondary"
                        className={cn(
                            "text-xs",
                            changeType === "up" && "text-emerald-600 dark:text-emerald-400",
                            changeType === "down" && "text-red-600 dark:text-red-400"
                        )}
                    >
                        {change}
                    </Badge>
                    <span className="text-xs text-muted-foreground">지난달 대비</span>
                </div>
                <Progress value={progress} className="h-1.5" />
            </CardContent>
        </Card>
    )
}
