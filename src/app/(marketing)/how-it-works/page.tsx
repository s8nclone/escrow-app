import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Stepper } from '@/components/ui/Stepper';
import { Tabs } from '@/components/ui/Tabs';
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

      <section className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A0A0A]">Your Perspective</h2>
            <p className="text-[#6B7280] mt-4">See how the process looks depending on your role in the transaction.</p>
          </div>
          
          <Tabs 
            tabs={[
              {
                id: 'buyer',
                label: 'I am a Buyer',
                content: (
                  <div className="bg-white p-8 border border-[#E5E5E5] rounded-lg mt-6">
                    <ul className="space-y-6">
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">1. Review Terms</span>
                        <span className="text-[#6B7280]">Review and accept the transaction terms set by the seller, or propose your own.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">2. Fund Escrow</span>
                        <span className="text-[#6B7280]">Pay securely using wire transfer, credit card, or crypto. Your funds are kept safe.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">3. Await Delivery</span>
                        <span className="text-[#6B7280]">Wait for the seller to provide the goods or services. You can track progress on our dashboard.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">4. Inspect & Approve</span>
                        <span className="text-[#6B7280]">Review what you received. You are fully protected if it doesn't match the description.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">5. Transaction Complete</span>
                        <span className="text-[#6B7280]">Once you approve, we release the funds. The transaction is successfully closed.</span>
                      </li>
                    </ul>
                  </div>
                )
              },
              {
                id: 'seller',
                label: 'I am a Seller',
                content: (
                  <div className="bg-white p-8 border border-[#E5E5E5] rounded-lg mt-6">
                    <ul className="space-y-6">
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">1. Set Terms</span>
                        <span className="text-[#6B7280]">Create a transaction, define the scope, price, and inspection period.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">2. Verify Funding</span>
                        <span className="text-[#6B7280]">We notify you when the buyer has fully funded the escrow account. Do not ship before this.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">3. Deliver Goods/Services</span>
                        <span className="text-[#6B7280]">Ship the item or deliver the work. Upload proof of delivery to our platform.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">4. Buyer Inspection</span>
                        <span className="text-[#6B7280]">The buyer inspects the delivery. If they don't respond within the timeframe, funds are automatically released.</span>
                      </li>
                      <li className="flex flex-col">
                        <span className="font-bold text-[#0A0A0A] mb-1">5. Get Paid</span>
                        <span className="text-[#6B7280]">Funds are deposited directly into your bank account securely.</span>
                      </li>
                    </ul>
                  </div>
                )
              }
            ]}
          />
        </div>
      </section>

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
        cta={{ label: "Start an Escrow", href: "/contact" }}
      />
    </main>
  );
}
