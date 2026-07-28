'use client';

import React, { useState } from 'react';
import { Tabs } from '@/components/ui/tabs';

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
          <h2 className="text-3xl font-bold text-foreground">Your Perspective</h2>
          <p className="text-muted mt-4">See how the process looks depending on your role in the transaction.</p>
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
          <div className="bg-white p-8 border border-border rounded-lg">
            <ul className="space-y-6">
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">1. Review Terms</span>
                <span className="text-muted">Review and accept the transaction terms set by the seller, or propose your own.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">2. Fund Escrow</span>
                <span className="text-muted">Pay securely using wire transfer, credit card, or crypto. Your funds are kept safe.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">3. Await Delivery</span>
                <span className="text-muted">Wait for the seller to provide the goods or services. You can track progress on our dashboard.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">4. Inspect & Approve</span>
                <span className="text-muted">Review what you received. You are fully protected if it doesn&apos;t match the description.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">5. Transaction Complete</span>
                <span className="text-muted">Once you approve, we release the funds. The transaction is successfully closed.</span>
              </li>
            </ul>
          </div>
        ) : (
          <div className="bg-white p-8 border border-border rounded-lg">
            <ul className="space-y-6">
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">1. Set Terms</span>
                <span className="text-muted">Create a transaction, define the scope, price, and inspection period.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">2. Verify Funding</span>
                <span className="text-muted">We notify you when the buyer has fully funded the escrow account. Do not ship before this.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">3. Deliver Goods/Services</span>
                <span className="text-muted">Ship the item or deliver the work. Upload proof of delivery to our platform.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">4. Buyer Inspection</span>
                <span className="text-muted">The buyer inspects the delivery. If they don&apos;t respond within the timeframe, funds are automatically released.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-foreground mb-1">5. Get Paid</span>
                <span className="text-muted">Funds are deposited directly into your bank account securely.</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
