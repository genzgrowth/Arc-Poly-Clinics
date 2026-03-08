import * as React from "react"
import { Star } from "lucide-react"

interface TestimonialCardProps {
    quote: string
    author?: string
}

export function TestimonialCard({ quote, author }: TestimonialCardProps) {
    return (
        <div className="bg-white rounded-xl border border-muted p-6 shadow-sm h-full flex flex-col">
            <div className="flex gap-1 mb-4 text-[#FABB05]">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                ))}
            </div>
            <p className="text-foreground/80 italic text-base flex-grow mb-4">
                "{quote}"
            </p>
            {author && (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                        {author.charAt(0)}
                    </div>
                    <div>
                        <p className="text-sm font-semibold">{author}</p>
                        <p className="text-xs text-muted-foreground">Google Review</p>
                    </div>
                </div>
            )}
        </div>
    )
}
