"use client"

import { MessageCircle, Phone } from "lucide-react"

export function FloatingButtons() {
    return (
        <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
            <a
                href="https://wa.me/9108142277737"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#20bd5a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-7 h-7" />
            </a>
            <a
                href="tel:08142277737"
                className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Call Clinic"
            >
                <Phone className="w-7 h-7" />
            </a>
        </div>
    )
}
