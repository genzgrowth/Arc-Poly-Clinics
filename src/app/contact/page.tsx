"use client"

import { Clock, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen bg-muted">
            <section className="bg-primary text-white py-16 md:py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact & Appointment</h1>
                    <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                        Get in touch with us to book your consultation with Dr. VSN Raju.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Contact Details */}
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-8">Reach Out To Us</h2>

                            <div className="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-muted-foreground/10 mb-8">
                                <div className="flex items-start gap-4">
                                    <Phone className="w-8 h-8 text-primary shrink-0" />
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">Phone Number</h3>
                                        <p className="text-lg"><a href="tel:08142277737" className="hover:text-primary transition-colors">081422 77737</a></p>
                                        <p className="text-sm text-muted-foreground">Call us to book an appointment directly.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <MapPin className="w-8 h-8 text-accent shrink-0" />
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">Clinic Address</h3>
                                        <div className="bg-primary/5 border-l-4 border-accent p-3 rounded-r-lg mb-3">
                                            <p className="text-primary font-bold text-xs uppercase tracking-wide">Important Notice</p>
                                            <p className="text-foreground font-medium mt-1 text-sm"><span className="font-bold underline decoration-accent decoration-2 underline-offset-2">NOW SHIFTED to</span> a new location.</p>
                                        </div>
                                        <p className="text-base text-muted-foreground mb-3 leading-relaxed">
                                            ARC Hospital<br />
                                            D-Sector, ECIL, Post<br />
                                            Moula Ali<br />
                                            Hyderabad, Secunderabad<br />
                                            Telangana 500062, India
                                        </p>
                                        <a href="https://maps.google.com/?q=ARC+Poly+Clinics,+ECIL,+Hyderabad" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:text-accent transition-colors flex items-center gap-1">
                                            Get Directions &rarr;
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Clock className="w-8 h-8 text-primary shrink-0" />
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">Operating Hours</h3>
                                        <p className="text-lg text-primary font-medium">Open 24 Hours</p>
                                        <p className="text-sm text-muted-foreground">We are always available for emergencies.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Map */}
                            <div className="rounded-2xl overflow-hidden shadow-sm h-64 bg-gray-200 border border-muted-foreground/10">
                                <iframe
                                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=ARC%20Poly%20Clinics,%20ECIL,%20Hyderabad&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Map to ARC Poly Clinic"
                                ></iframe>
                            </div>
                        </div>

                        {/* Appointment Form */}
                        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-muted-foreground/10">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Request Appointment</h2>
                            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Form submitted successfully! We will get back to you shortly.") }}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 rounded-md border border-muted-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-3 rounded-md border border-muted-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">Preferred Date</label>
                                    <input
                                        type="date"
                                        id="date"
                                        className="w-full px-4 py-3 rounded-md border border-muted-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message (Optional)</label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-md border border-muted-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                                        placeholder="Briefly describe your condition..."
                                    ></textarea>
                                </div>
                                <Button type="submit" variant="accent" size="lg" className="w-full font-bold text-base">
                                    Request Appointment
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
