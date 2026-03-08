import { Metadata } from "next"
import { TestimonialCard } from "@/components/ui/TestimonialCard"

export const metadata: Metadata = {
    title: "Patient Reviews | ARC Poly Clinic - Dr. VSN Raju",
    description: "Read what patients from across Hyderabad say about their experience and quick recovery with Dr. VSN Raju at ARC Poly Clinic.",
}

export default function ReviewsPage() {
    const allReviews = [
        { quote: "Doctor examined empathetically and treated resulting in quick healing.", author: "Prakash" },
        { quote: "Our family has been consulting Dr VSN Raju for many years.", author: "Sunitha" },
        { quote: "Best orthopedic doctor in Hyderabad.", author: "Rahul M." },
        { quote: "Doctor listened patiently and provided effective treatment.", author: "Meena K." },
        { quote: "Accurate diagnosis and wonderful care. I had a quick recovery after treatment.", author: "Srinivas Reddy" },
        { quote: "Very professional and friendly environment. Trustworthy medical advice.", author: "Lakshmi Narayana" },
    ]

    return (
        <div className="flex flex-col min-h-screen bg-muted">
            <section className="bg-primary text-white py-16 md:py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Patient Reviews</h1>
                    <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                        Hear from our satisfied patients and their recovery journeys.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 text-3xl font-bold text-foreground mb-3">
                            ⭐ 4.9 out of 5
                        </div>
                        <p className="text-lg text-muted-foreground font-medium">
                            Based on 41+ Google Reviews
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allReviews.map((review, index) => (
                            <TestimonialCard key={index} {...review} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
