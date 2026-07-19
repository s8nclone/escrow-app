import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Card } from '@/components/ui/Card';
import { Accordion } from '@/components/ui/Accordion';
import { CTASection } from '@/components/sections/CTASection';
import { Check } from 'lucide-react';
import { pricingTiers } from '@/lib/data/pricing';

export const metadata: Metadata = {
  title: 'Pricing | SecureEscrow',
  description: 'Transparent pricing, no hidden fees for your secure transactions.',
  openGraph: {
    title: 'Pricing | SecureEscrow',
    description: 'Transparent pricing, no hidden fees.',
  },
};

const PRICING_FAQ = [
  { title: "Who pays the escrow fee?", content: "The fee can be paid by the buyer, the seller, or split 50/50 between both parties. This is decided during the initial agreement phase." },
  { title: "Are there any hidden fees?", content: "No. Our pricing is completely transparent. The percentage fee shown is the only fee you pay for the escrow service. Standard banking transfer fees may apply depending on your financial institution." },
  { title: "How is the fee calculated?", content: "The fee is calculated as a percentage of the total transaction amount. Larger transactions benefit from lower percentage rates." },
  { title: "What happens to the fee if the transaction is cancelled?", content: "If a transaction is cancelled before funds are secured, no fee is charged. If funds are already in escrow and both parties agree to cancel, the escrow fee is typically non-refundable." },
];

export default function PricingPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Transparent pricing, no hidden fees"
        subtitle="Pay a simple percentage based on your transaction size. The larger the transaction, the lower the rate."
      />

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <Card key={tier.name} className="p-8 border-[#E5E5E5] flex flex-col h-full">
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">{tier.name}</h3>
                <div className="text-sm text-[#6B7280] mb-6 font-medium">{tier.range}</div>
                <div className="text-4xl font-bold text-[#0052FF] mb-8">{tier.percentage}%</div>
                
                <ul className="space-y-4 flex-grow mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-5 h-5 text-[#00C853] mr-3 shrink-0" />
                      <span className="text-[#4B5563] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 px-4 bg-[#0A0A0A] text-white font-medium rounded-md hover:bg-gray-800 transition-colors">
                  Get Started
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A0A0A]">Frequently Asked Questions</h2>
          </div>
          <Accordion items={PRICING_FAQ} />
        </div>
      </section>

      <CTASection 
        title="Have questions about pricing?"
        subtitle="Talk to us to find the best plan for your high-volume or enterprise needs."
        primaryCTA={{ text: "Talk to Sales", href: "/contact" }}
      />
    </main>
  );
}
