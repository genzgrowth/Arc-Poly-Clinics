import Link from "next/link"
import { ArrowRight, CheckCircle2, MapPin, Bone, Activity, Dumbbell, ShieldPlus, HeartPulse } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { ServiceCard } from "@/components/ui/ServiceCard"
import { TestimonialCard } from "@/components/ui/TestimonialCard"

export default function Home() {
  const services = [
    { title: "Orthopedic Consultation", description: "Comprehensive evaluation and treatment plan for all your bone and joint problems.", icon: Activity },
    { title: "Fracture Treatment", description: "Expert care for broken bones, dislocations, and associated tissue injuries.", icon: Bone },
    { title: "Joint Pain Treatment", description: "Advanced medical and interventional management for arthritis and chronic joint pain.", icon: HeartPulse },
    { title: "Sports Injury Care", description: "Specialized recovery programs for sports-related injuries to get you back in the game.", icon: Dumbbell },
    { title: "Bone Diagnostics", description: "Accurate diagnostic services to determine the precise cause of orthopedic conditions.", icon: ShieldPlus },
  ]

  const reasons = [
    "Experienced orthopedic specialist",
    "Accurate diagnosis",
    "Patient-focused consultation",
    "Trusted by local families",
    "Effective treatment outcomes"
  ]

  const reviews = [
    { quote: "Doctor examined empathetically and treated resulting in quick healing.", author: "Prakash" },
    { quote: "Our family has been consulting Dr VSN Raju for many years.", author: "Sunitha" },
    { quote: "Best orthopedic doctor in Hyderabad.", author: "Rahul M." }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-muted pt-20 pb-28 md:pt-32 md:pb-40 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Orthopedic Specialist in ECIL, Hyderabad
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              ARC Poly Clinic
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl leading-relaxed">
              Providing expert orthopedic consultation and treatment with compassionate patient care under the guidance of Dr. VSN Raju.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button variant="accent" size="lg" className="w-full sm:w-auto font-bold text-base gap-2">
                  Book Appointment <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="tel:08142277737">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold text-base bg-white">
                  Call Clinic
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-primary text-primary-foreground border-y border-primary-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-2 text-2xl md:text-3xl font-bold text-white mb-3">
            ⭐ 4.9 Google Rating
          </div>
          <p className="text-white/90 text-sm md:text-base font-medium uppercase tracking-wider mb-4">
            41+ Patient Reviews
          </p>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Trusted by patients across Hyderabad for accurate orthopedic diagnosis and compassionate treatment.
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Specializations</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive orthopedic care tailored to your specific needs, ensuring the best possible recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" size="md">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Why Choose ARC Poly Clinic?</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Led by Dr. VSN Raju, our clinic has established a reputation for excellence in orthopedic care. We prioritize your well-being through accurate diagnosis and effective treatment plans.
              </p>
              <ul className="space-y-4">
                {reasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-muted-foreground/10">
              <h3 className="text-2xl font-bold mb-6 border-b pb-4">Clinic Information</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Lead Doctor</h4>
                  <p className="text-lg font-medium">Dr. VSN Raju</p>
                  <p className="text-primary text-sm font-medium">Orthopedic Specialist</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Operating Hours</h4>
                  <p className="text-lg font-medium">Open 24 Hours</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Contact</h4>
                  <p className="text-lg font-medium">081422 77737</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Reviews Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">What Our Patients Say</h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Read what patients from across Hyderabad have to say about their experience with Dr. VSN Raju.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <TestimonialCard key={index} {...review} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/reviews">
              <Button variant="outline" size="md">Read More Reviews</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-muted border-t border-muted-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-md h-[400px] bg-gray-200">
              {/* Google Map Embed */}
              <iframe
                src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=ARC%20Poly%20Clinics,%20ECIL,%20Hyderabad&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ARC Poly Clinic Location Map"
              ></iframe>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Visit Our Clinic</h2>
              <div className="bg-primary/5 border-l-4 border-accent p-4 rounded-r-lg mb-6">
                <p className="text-primary font-bold text-sm uppercase tracking-wide">Important Notice</p>
                <p className="text-foreground font-medium mt-1">We are <span className="font-bold underline decoration-accent decoration-2 underline-offset-2">NOW SHIFTED to</span> a new location.</p>
              </div>
              <div className="flex items-start gap-4 mb-8">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2 text-foreground">ARC Hospital</h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    D-Sector, ECIL, Post<br />
                    Moula Ali<br />
                    Hyderabad, Secunderabad<br />
                    Telangana 500062, India
                  </p>
                  <p className="text-sm text-primary mt-3 font-semibold bg-white inline-block px-3 py-1 rounded-full border border-primary/20 shadow-sm">Plus Code: FH8C+87 Hyderabad, Telangana</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=ARC+Poly+Clinics,+ECIL,+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="lg" className="gap-2 shadow-md hover:shadow-lg">
                  <MapPin className="w-5 h-5" /> Get Directions
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Need Orthopedic Consultation?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:08142277737">
              <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold text-base bg-white text-primary hover:bg-white/90">
                Call Now
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="accent" size="lg" className="w-full sm:w-auto font-bold text-base">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
