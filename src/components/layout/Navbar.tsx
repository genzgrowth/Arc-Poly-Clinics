"use client"

import Link from "next/link"
import { Phone, Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const links = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Reviews", href: "/reviews" },
        { name: "Contact", href: "/contact" },
    ]

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-muted-foreground/10 bg-white/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.03)] supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <div className="flex items-center gap-3">
                        {/* Logo placeholder */}
                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent text-white font-bold text-2xl shadow-sm">
                            +
                        </div>
                        <Link href="/" className="flex flex-col justify-center">
                            <span className="font-bold sm:inline-block text-xl text-foreground tracking-tight leading-tight">
                                ARC Poly Clinic
                            </span>
                            <span className="text-xs font-medium text-accent-dark tracking-wide uppercase">Dr. VSN Raju</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex gap-6 items-center">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex items-center gap-2 ml-4">
                            <a href="tel:08142277737" className="hidden lg:flex items-center text-sm font-medium hover:text-primary transition-colors">
                                <Phone className="w-4 h-4 mr-2" />
                                081422 77737
                            </a>
                            <Link href="/contact">
                                <Button variant="accent" size="sm" className="font-bold">Book Appointment</Button>
                            </Link>
                        </div>
                    </div>

                    <div className="md:hidden flex items-center gap-4">
                        <Link href="/contact">
                            <Button variant="accent" size="sm" className="font-bold">Book</Button>
                        </Link>
                        <button
                            className="text-foreground focus:outline-none"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden border-t py-4 bg-background">
                    <div className="container mx-auto px-4 flex flex-col space-y-4">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-foreground hover:text-primary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a href="tel:08142277737" className="flex items-center text-sm font-medium pt-4 border-t">
                            <Phone className="w-4 h-4 mr-2" />
                            081422 77737
                        </a>
                    </div>
                </div>
            )}
        </nav>
    )
}
