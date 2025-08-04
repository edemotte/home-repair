import LeadForm from "@/components/LeadForm";
import GetQuoteButton from "@/components/GetQuoteButton";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "FixIt Pro – Trusted Home Repair Services",
  description: "Affordable and reliable home repair services near you. Book a trusted professional today.",
  openGraph: {
    title: "FixIt Pro – Trusted Home Repair Services",
    description: "Book a trusted home repair professional. Plumbing, electrical, roofing, and more.",
    url: "https://your-domain.com",
    siteName: "FixIt Pro",
    images: [
      {
        url: "https://your-domain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FixIt Pro Home Repair",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Fast, Reliable <span className="text-blue-600">Home Repairs</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Trusted professionals for plumbing, electrical, roofing, and more. Book a service today and let us handle the rest.
        </p>
        <div className="mt-8 flex justify-center gap-4">
           <GetQuoteButton />

          <Button variant="outline" className="text-base px-6 py-3">Learn More</Button>
        </div>
      </section>
      <section id="quote-form" className="px-6 py-12">
        <LeadForm />
      </section>
    </main>
  );
}
