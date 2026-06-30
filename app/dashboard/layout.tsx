import type { Metadata } from "next"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

export const metadata: Metadata = {
    title: "대시보드",
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-1">
            <DashboardSidebar />
            <main className="flex-1 overflow-auto">{children}</main>
        </div>
    )
}
