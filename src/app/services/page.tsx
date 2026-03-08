import { Metadata } from "next"
import { ServiceCard } from "@/components/ui/ServiceCard"
import { Bone, Activity, Dumbbell, ShieldPlus, HeartPulse } from "lucide-react"

export const metadata: Metadata = {
    title: "Orthopedic Services | ARC Poly Clinic Hyderabad",
    description: "Explore our specialized orthopedic services including fracture treatment, joint pain management, and sports injury care in ECIL, Hyderabad.",
}

export default function ServicesPage() {
    const servicesList = [
        {
            title: "Orthopedic Consultation",
            description: "Comprehensive, in-depth evaluation of your skeletal and muscular problems. We review your medical history, perform a physical examination, and craft a personalized treatment plan.",
            icon: Activity
        },
        {
            title: "Fracture Treatment",
            description: "Expert casting, splinting, and management of broken bones. We ensure proper alignment and healing to restore maximum function.",
            icon: Bone
        },
        {
            title: "Joint Pain Treatment",
            description: "Advanced medical management for arthritis, chronic joint pain, stiffness, and inflammation using both non-invasive and interventional methods.",
            icon: HeartPulse
        },
        {
            title: "Sports Injury Treatment",
            description: "Specialized rehabilitation and treatment for ligament tears, sprains, strains, and other sports-related injuries. Get back in the game safely and quickly.",
            icon: Dumbbell
        },
        {
            title: "Bone Health Diagnosis",
            description: "Accurate diagnostic services to determine bone density, identify degenerative diseases early, and address the root cause of orthopedic conditions.",
            icon: ShieldPlus
        },
    ]

    return (
        <div className="flex flex-col min-h-screen bg-muted">
            <section className="bg-primary text-white py-16 md:py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
                    <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                        Comprehensive orthopedic care tailored for your effective recovery.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicesList.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
