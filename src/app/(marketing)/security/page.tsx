import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { SecurityBadges } from '@/components/sections/SecurityBadges';
import { CTASection } from '@/components/sections/CTASection';
import { Shield, Lock, Server, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Security | SecureEscrow',
  description: 'Your security is our foundation. Learn about our bank-level protection.',
  openGraph: {
    title: 'Security | SecureEscrow',
    description: 'Your security is our foundation.',
  },
};

export default function SecurityPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Your security is our foundation"
        subtitle="We employ military-grade encryption, rigorous compliance standards, and robust operational protocols to ensure every dollar is safe."
      />

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4">
          <SecurityBadges 
            title="Comprehensive Protection"
            subtitle="Security isn't an afterthought—it's built into every layer of our platform."
          />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-12 h-12 bg-[#E8EFFF] rounded-full flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-[#0052FF]" />
              </div>
              <h2 className="text-3xl font-bold text-[#0A0A0A] mb-4">Encryption & Data Protection</h2>
              <p className="text-[#6B7280] mb-4">
                All data transmitted to and from SecureEscrow is encrypted using AES-256 bit encryption and TLS 1.3 protocols. This is the same level of security used by top financial institutions globally.
              </p>
              <p className="text-[#6B7280]">
                Sensitive information such as identity documents and financial details are tokenized and stored in heavily guarded, distributed databases with strict access controls.
              </p>
            </div>
            <div className="bg-[#FAFAFA] p-8 border border-[#E5E5E5] rounded-lg">
              <ul className="space-y-4">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> AES-256 Encryption</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> TLS 1.3 Transit Security</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> Data Tokenization</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> Regular Penetration Testing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-row-reverse">
            <div className="order-2 md:order-1 bg-white p-8 border border-[#E5E5E5] rounded-lg">
              <ul className="space-y-4">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> Dedicated Trust Accounts</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> Non-Commingled Funds</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> FDIC Insured Partner Banks</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#00C853] mr-3" /> Daily Reconciliation</li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <div className="w-12 h-12 bg-[#E8EFFF] rounded-full flex items-center justify-center mb-6">
                <Server className="w-6 h-6 text-[#0052FF]" />
              </div>
              <h2 className="text-3xl font-bold text-[#0A0A0A] mb-4">Fund Segregation</h2>
              <p className="text-[#6B7280] mb-4">
                Client funds are never commingled with our operating capital. All escrowed money is held securely in dedicated, non-interest-bearing trust accounts at top-tier, insured partner banks.
              </p>
              <p className="text-[#6B7280]">
                This absolute segregation ensures that your money is protected and immediately available for release the moment transaction terms are met.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="w-12 h-12 bg-[#E8EFFF] rounded-full flex items-center justify-center mb-6 mx-auto">
            <Shield className="w-6 h-6 text-[#0052FF]" />
          </div>
          <h2 className="text-3xl font-bold text-[#0A0A0A] mb-6">Licensing & Compliance</h2>
          <p className="text-lg text-[#6B7280] mb-8">
            SecureEscrow is a fully licensed and regulated escrow service provider. We adhere strictly to local and international financial regulations, including rigorous KYC (Know Your Customer) and AML (Anti-Money Laundering) checks to prevent fraud and illegal activities.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 border border-[#E5E5E5] rounded bg-[#FAFAFA]">
              <div className="font-bold text-[#0A0A0A]">SOC 2 Type II</div>
              <div className="text-sm text-[#6B7280] mt-1">Certified Compliant</div>
            </div>
            <div className="p-4 border border-[#E5E5E5] rounded bg-[#FAFAFA]">
              <div className="font-bold text-[#0A0A0A]">PCI-DSS</div>
              <div className="text-sm text-[#6B7280] mt-1">Level 1 Service Provider</div>
            </div>
            <div className="p-4 border border-[#E5E5E5] rounded bg-[#FAFAFA]">
              <div className="font-bold text-[#0A0A0A]">ISO 27001</div>
              <div className="text-sm text-[#6B7280] mt-1">Information Security</div>
            </div>
          </div>
        </div>
      </section>

      <CTASection 
        title="Questions about security?"
        subtitle="Our security team is ready to provide any additional documentation or answer your specific compliance questions."
        cta={{ label: "Contact Security Team", href: "/contact" }}
      />
    </main>
  );
}
