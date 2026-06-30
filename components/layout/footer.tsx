import Link from "next/link"
import { Separator } from "@/components/ui/separator"

const footerLinks = [
    {
        title: "제품",
        links: [
            { label: "기능", href: "/#features" },
            { label: "대시보드", href: "/dashboard" },
            { label: "컴포넌트", href: "/showcase" },
        ],
    },
    {
        title: "개발",
        links: [
            { label: "Next.js", href: "https://nextjs.org" },
            { label: "shadcn/ui", href: "https://ui.shadcn.com" },
            { label: "Tailwind CSS", href: "https://tailwindcss.com" },
        ],
    },
    {
        title: "커뮤니티",
        links: [
            { label: "GitHub", href: "https://github.com" },
            { label: "Discord", href: "#" },
            { label: "Twitter", href: "#" },
        ],
    },
]

export function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="container mx-auto max-w-6xl px-4 py-12">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                            <span className="text-primary">⬡</span>
                            <span>StarterKit</span>
                        </Link>
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                            Next.js, TypeScript, TailwindCSS, shadcn/ui 기반의 모던 웹 스타터킷
                        </p>
                    </div>
                    {footerLinks.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-sm mb-3">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <Separator className="my-8" />
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <p className="text-sm text-muted-foreground">
                        © 2026 StarterKit. MIT 라이선스.
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Next.js App Router + shadcn/ui 스타터킷
                    </p>
                </div>
            </div>
        </footer>
    )
}
