import { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/sections/Hero';
import { Card } from '@/components/ui/Card';
import { CTASection } from '@/components/sections/CTASection';
import { services } from '@/lib/data/services';
import * as LucideIcons from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | SecureEscrow',
  description: 'Escrow solutions for every type of transaction.',
  openGraph: {
    title: 'Services | SecureEscrow',
    description: 'Escrow solutions for every type of transaction.',
  },
};

export default function ServicesPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Escrow solutions for every type of transaction"
        subtitle="Discover how SecureEscrow protects your investments, whether you're buying a digital asset or hiring a contractor."
      />

      <section className="py-16 md:py-24 bg-[#FAFAFA] border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = (LucideIcons as any)[service.icon] || LucideIcons.HelpCircle;
              return (
                <Link key={service.slug} href={`/services/${service.slug}`} className="block h-full group">
                  <Card className="h-full p-8 transition-shadow hover:shadow-lg border-[#E5E5E5] flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-[#E8EFFF] flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-[#0052FF]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0A0A0A] mb-3">{service.title}</h3>
                    <p className="text-[#6B7280] mb-6 flex-grow">{service.shortDescription}</p>
                    <div className="text-[#0052FF] font-semibold flex items-center group-hover:underline">
                      Learn More <span className="ml-2">→</span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection 
        title="Need a custom escrow solution?"
        subtitle="Talk to our team about tailored setups for high-volume or complex transactions."
        primaryCTA={{ text: "Talk to Sales", href: "/contact" }}
      />
    </main>
  );
}
