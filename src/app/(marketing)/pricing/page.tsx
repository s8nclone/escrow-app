import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Card } from '@/components/ui/Card';
import { Accordion } from '@/components/ui/Accordion';
import { CTASection } from '@/components/sections/CTASection';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { pricingTiers } from '@/lib/data/pricing';
import { FeeCalculator } from '@/components/sections/FeeCalculator';

export const metadata: Metadata = {
  title: 'Pricing | SecureEscrow',
  description: 'Transparent pricing, no hidden fees for your secure transactions.',
  openGraph: {
    title: 'Pricing | SecureEscrow',
    description: 'Transparent pricing, no hidden fees.',
  },
};

const PRICING_FAQ = [
  { title: "Who pays the escrow fee?", content: "The fee can be paid by the buyer, the seller, or split 50/50 between both parties. You can choose your preference when starting the transaction." },
  { title: "Are there any hidden fees?", content: "No. Our pricing is completely transparent. The percentage fee calculated is the only fee you pay for the escrow service. Standard banking transfer fees may apply depending on your financial institution." },
  { title: "How is the fee calculated?", content: "The fee is calculated as a percentage of the total transaction amount. Transactions above ₦1,000,000 benefit from a lower 1.0% rate, and standard transactions are charged at 1.5%." },
  { title: "What happens to the fee if the transaction is cancelled?", content: "If a transaction is cancelled before funds are secured, no fee is charged. If funds are already in escrow and both parties agree to cancel, the escrow fee is typically non-refundable." },
];

export default function PricingPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Transparent pricing, no hidden fees"
        subtitle="Simple, tier-based pricing in Naira. The larger the transaction, the lower the rate."
      />

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <Card key={tier.name} className="p-8 border-[#E5E5E5] flex flex-col h-full bg-white">
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">{tier.name}</h3>
                <div className="text-sm text-[#6B7280] mb-6 font-medium">{tier.range}</div>
                <div className="text-4xl font-bold text-[#0052FF] mb-8">
                  {tier.percentage > 0 ? `${tier.percentage}%` : 'Custom'}
                </div>
                
                <ul className="space-y-4 flex-grow mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-5 h-5 text-[#00C853] mr-3 shrink-0" />
                      <span className="text-[#4B5563] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  href="/contact" 
                  variant={tier.name === 'Premium' ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  {tier.percentage > 0 ? 'Get Started' : 'Contact Sales'}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FeeCalculator />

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
