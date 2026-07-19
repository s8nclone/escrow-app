'use client';

import React, { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';

export function HowItWorksTabs() {
  const [activeTab, setActiveTab] = useState('buyer');

  const tabs = [
    { label: 'I am a Buyer', value: 'buyer' },
    { label: 'I am a Seller', value: 'seller' },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0A0A0A]">Your Perspective</h2>
          <p className="text-[#6B7280] mt-4">See how the process looks depending on your role in the transaction.</p>
        </div>
        
        <div className="flex justify-center mb-8">
          <Tabs 
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
            className="max-w-xs"
          />
        </div>

        {activeTab === 'buyer' ? (
          <div className="bg-white p-8 border border-[#E5E5E5] rounded-lg">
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
        ) : (
          <div className="bg-white p-8 border border-[#E5E5E5] rounded-lg">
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
        )}
      </div>
    </section>
  );
}
