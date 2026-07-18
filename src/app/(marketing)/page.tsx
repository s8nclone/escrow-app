import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { StatsStrip } from '@/components/sections/StatsStrip';
import { SecurityBadges } from '@/components/sections/SecurityBadges';
import { CTASection } from '@/components/sections/CTASection';
import { TestimonialCard } from '@/components/ui/TestimonialCard';
import { services } from '@/lib/data/services';
import { testimonials } from '@/lib/data/testimonials';

export const metadata: Metadata = {
  title: 'SecureEscrow | Your money stays safe until both sides deliver',
  description: 'SecureEscrow protects buyers and sellers in every transaction — from freelance projects to real estate deals.',
  openGraph: {
    title: 'SecureEscrow | Your money stays safe until both sides deliver',
    description: 'SecureEscrow protects buyers and sellers in every transaction.',
  },
};

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Your money stays safe until both sides deliver"
        subtitle="SecureEscrow protects buyers and sellers in every transaction — from freelance projects to real estate deals."
        primaryCTA={{ label: "Start an Escrow", href: "/contact" }}
        secondaryCTA={{ label: "See How It Works", href: "/how-it-works" }}
      />
      
      <TrustBar />

      <HowItWorks 
        steps={[
          { title: "Buyer & Seller Agree", description: "Both parties agree on terms, price, and delivery timeline." },
          { title: "Buyer Deposits Funds", description: "The buyer deposits payment into a secure escrow account." },
          { title: "Seller Delivers", description: "The seller ships goods or completes the agreed service." },
          { title: "Funds Released", description: "Once the buyer confirms delivery, funds are released to the seller." }
        ]}
      />

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] mb-4">Escrow Solutions for Every Need</h2>
            <p className="text-lg text-[#6B7280]">Secure transactions tailored to your specific industry.</p>
          </div>
          <FeatureGrid features={services.slice(0, 5).map(service => ({
            title: service.title,
            description: service.shortDescription,
            icon: service.icon,
            href: `/services/${service.slug}`
          }))} />
        </div>
      </section>

      {/* Illustrative figures for demonstration */}
      <StatsStrip 
        stats={[
          { value: "$2.5B+", label: "Transactions Secured" },
          { value: "150,000+", label: "Happy Customers" },
          { value: "50+", label: "Countries Served" },
          { value: "99.9%", label: "Uptime" }
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <SecurityBadges 
            title="Bank-Level Security You Can Trust"
            subtitle="We implement the highest security standards to ensure your funds and data are always protected."
          />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] mb-4">Trusted by Thousands</h2>
            <p className="text-lg text-[#6B7280]">See what our customers have to say about their experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <TestimonialCard key={i} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <CTASection 
        title="Ready to transact with confidence?"
        subtitle="Join thousands of businesses and individuals who trust SecureEscrow."
        cta={{ label: "Start an Escrow", href: "/contact" }}
      />
    </main>
  );
}
