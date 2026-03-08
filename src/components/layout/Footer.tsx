import Link from "next/link"
import { MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-muted pt-12 pb-8 border-t border-muted-foreground/10 text-foreground/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1 border-r border-muted-foreground/10 pr-6">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold">
                                +
                            </div>
                            <span className="font-bold text-lg text-primary">
                                ARC Poly Clinic
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Expert orthopedic consultation and treatment in ECIL, Hyderabad. Compassionate care for quick recovery.
                        </p>
                    </div>

                    <div className="md:col-span-1">
                        <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Dr. VSN Raju</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Treatments</Link></li>
                            <li><Link href="/reviews" className="hover:text-primary transition-colors">Patient Reviews</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-1">
                        <h3 className="font-semibold text-foreground mb-4">Contact</h3>
                        <ul className="space-y-4 text-sm mt-2">
                            <li className="flex gap-3">
                                <MapPin className="w-5 h-5 text-accent shrink-0" />
                                <span>
                                    <strong className="block text-primary font-bold mb-1">NOW SHIFTED TO:</strong>
                                    ARC Hospital, D-Sector, ECIL, Post, Moula Ali, Hyderabad, Secunderabad, Telangana 500062
                                </span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <a href="tel:08142277737" className="hover:text-primary transition-colors">081422 77737</a>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-1">
                        <h3 className="font-semibold text-foreground mb-4">Opening Hours</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex gap-3">
                                <Clock className="w-5 h-5 text-primary shrink-0" />
                                <span>
                                    <strong className="block text-foreground pb-1">Open 24 Hours</strong>
                                    Available around the clock for emergency orthopedic care.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-muted-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
                    <p>&copy; {new Date().getFullYear()} ARC Poly Clinic. All rights reserved.</p>
                    <div className="mt-4 md:mt-0">
                        Design & Developed for Healthcare.
                    </div>
                </div>
            </div>
        </footer>
    )
}
