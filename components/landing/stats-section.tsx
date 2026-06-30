const stats = [
    { value: "16+", label: "UI 컴포넌트" },
    { value: "3", label: "예제 페이지" },
    { value: "100%", label: "TypeScript" },
    { value: "A11y", label: "접근성 준수" },
]

export function StatsSection() {
    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto max-w-4xl px-4">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-4xl font-bold tracking-tight">{stat.value}</p>
                            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
