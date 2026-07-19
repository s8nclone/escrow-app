import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Stepper } from '@/components/ui/Stepper';
import { HowItWorksTabs } from '@/components/sections/HowItWorksTabs';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'How It Works | SecureEscrow',
  description: 'Simple, secure, and transparent escrow process.',
  openGraph: {
    title: 'How It Works | SecureEscrow',
    description: 'Simple, secure, and transparent escrow process.',
  },
};

const GENERAL_STEPS = [
  { title: "Agree to Terms", description: "Either party can initiate the transaction. They specify the goods/services, price, and timeframe." },
  { title: "Secure Payment", description: "The buyer submits payment to our secure holding account. We verify the funds and notify the seller." },
  { title: "Delivery", description: "The seller delivers the goods or services to the buyer. Tracking information or proof of work is provided." },
  { title: "Inspection", description: "The buyer has a set number of days to inspect the goods or review the work and accept it." },
  { title: "Funds Released", description: "Once accepted, we release the funds directly to the seller's account." },
];

export default function HowItWorksPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Simple, secure, and transparent escrow process"
        subtitle="Learn how SecureEscrow protects both buyers and sellers every step of the way."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0A0A0A]">The 5-Step Secure Process</h2>
          </div>
          <Stepper steps={GENERAL_STEPS} />
        </div>
      </section>

      <HowItWorksTabs />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-[#0A0A0A] mb-6">What happens if there's a dispute?</h2>
          <p className="text-lg text-[#6B7280] mb-6">
            If the buyer and seller cannot agree on the final delivery, SecureEscrow provides a formalized dispute resolution process. 
          </p>
          <p className="text-lg text-[#6B7280]">
            Our experienced arbitrators will review the original terms, communication history, and proof of delivery to make a fair, binding decision. Funds remain securely locked until the dispute is resolved.
          </p>
        </div>
      </section>

      <CTASection 
        title="Ready to get started?"
        subtitle="Create an account and start your first secure transaction today."
        primaryCTA={{ text: "Start an Escrow", href: "/contact" }}
      />
    </main>
  );
}
