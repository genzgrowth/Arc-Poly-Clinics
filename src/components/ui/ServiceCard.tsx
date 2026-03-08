import * as React from "react"
import { LucideIcon } from "lucide-react"

interface ServiceCardProps {
    title: string
    description: string
    icon: LucideIcon
}

export function ServiceCard({ title, description, icon: Icon }: ServiceCardProps) {
    return (
        <div className="bg-background rounded-lg border border-muted-foreground/20 p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
                {description}
            </p>
        </div>
    )
}
