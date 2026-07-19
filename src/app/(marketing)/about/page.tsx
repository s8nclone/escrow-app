import { Metadata } from 'next';
import Image from 'next/image';
import { Hero } from '@/components/sections/Hero';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { CTASection } from '@/components/sections/CTASection';
import { Shield, Target, Zap, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About | SecureEscrow',
  description: 'Learn about SecureEscrow mission to make every transaction trustworthy.',
  openGraph: {
    title: 'About | SecureEscrow',
    description: 'Learn about SecureEscrow mission to make every transaction trustworthy.',
  },
};

const TEAM = [
  { name: 'Sarah Jenkins', title: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80' },
  { name: 'Michael Chen', title: 'Chief Technology Officer', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80' },
  { name: 'David Rodriguez', title: 'Head of Operations', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80' },
  { name: 'Emma Wilson', title: 'Chief Security Officer', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80' },
];

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero 
        title="Built to make every transaction trustworthy"
        subtitle="Our mission is to eliminate the trust gap in online transactions by providing a secure, transparent, and reliable escrow service for everyone."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-[#0A0A0A] mb-6">The Trust Gap in Online Transactions</h2>
          <p className="text-lg text-[#6B7280] mb-6">
            In today's digital world, buying and selling online often comes with significant risk. Whether you're purchasing a high-value domain, hiring a freelance developer, or buying real estate, the question remains: who goes first?
          </p>
          <p className="text-lg text-[#6B7280]">
            SecureEscrow solves this fundamental problem. By acting as a neutral third party, we hold funds securely until both parties have fulfilled their obligations. We replace anxiety with assurance.
          </p>
        </div>
      </section>

      <div className="py-20 bg-[#FAFAFA] border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A0A0A]">Our Core Values</h2>
          </div>
          <FeatureGrid className="py-0" features={[
            { title: 'Integrity', description: 'We hold ourselves to the highest ethical standards in every transaction we facilitate.', icon: 'Shield' },
            { title: 'Transparency', description: 'Clear processes, no hidden fees, and honest communication at every step.', icon: 'Target' },
            { title: 'Security', description: 'Bank-level encryption and rigorous protocols to protect your funds and data.', icon: 'Zap' },
            { title: 'Innovation', description: 'Constantly improving our technology to make escrow simpler and faster.', icon: 'Users' },
          ]} />
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A0A0A]">Meet Our Team</h2>
            <p className="text-[#6B7280] mt-4">The experts building the future of secure transactions.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <div className="relative w-48 h-48 mb-4">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover rounded-full border border-[#E5E5E5]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#0A0A0A]">{member.name}</h3>
                <p className="text-[#6B7280] text-sm">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FAFAFA] border-y border-border">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">Licensing & Compliance</h2>
          <p className="text-[#6B7280] leading-relaxed">
            SecureEscrow operates as a licensed financial intermediary in multiple jurisdictions. We maintain strict compliance with all relevant financial regulations, including rigorous KYC (Know Your Customer) and AML (Anti-Money Laundering) procedures to ensure the safety and legality of all transactions processed through our platform.
          </p>
        </div>
      </section>

      <CTASection 
        title="Want to learn more?"
        subtitle="Get in touch with our team to discuss how SecureEscrow can help you."
        primaryCTA={{ text: "Get in Touch", href: "/contact" }}
      />
    </main>
  );
}
