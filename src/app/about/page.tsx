import { Metadata } from "next"

export const metadata: Metadata = {
    title: "About Us | Dr. VSN Raju - ARC Poly Clinic",
    description: "Learn about Dr. VSN Raju, a trusted orthopedic specialist providing compassionate care and accurate diagnosis at ARC Poly Clinic, ECIL, Hyderabad.",
}

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-muted">
            <section className="bg-primary text-white py-16 md:py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">About ARC Poly Clinic</h1>
                    <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                        Providing reliable orthopedic care with compassionate patient service.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-muted-foreground/10 mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Clinic Overview</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            ARC Poly Clinic provides expert orthopedic consultation and treatment services for patients in ECIL, Moula Ali, and surrounding areas of Hyderabad. We are committed to utilizing advanced diagnostic techniques to ensure that every patient receives the most effective care tailored to their individual needs.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-muted-foreground/10 mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Doctor Profile</h2>
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="w-32 h-32 md:w-48 md:h-48 bg-muted rounded-2xl flex items-center justify-center shrink-0 border border-muted-foreground/20">
                                <span className="text-muted-foreground text-sm font-medium">Photo placeholder</span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-primary mb-2">Dr. VSN Raju</h3>
                                <p className="text-lg font-medium text-foreground mb-4">Lead Orthopedic Specialist</p>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    An experienced orthopedic specialist known for patient-centered treatment and accurate diagnosis. Over the years, Dr. Raju has built a reputation among local families for his empathetic consultations and effective treatment outcomes resulting in quick healing.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-muted-foreground/10">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Provide reliable orthopedic care with compassionate patient service. We aim to support our patients through every step of their recovery journey, prioritizing their comfort, understanding, and long-term joint and bone health.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}
