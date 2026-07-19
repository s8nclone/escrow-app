"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type WhoPays = 'buyer' | 'seller' | 'split';

export function FeeCalculator() {
  const [amountInput, setAmountInput] = useState<string>('500,000');
  const [amount, setAmount] = useState<number>(500000);
  const [whoPays, setWhoPays] = useState<WhoPays>('split');

  // Format number with commas
  const formatWithCommas = (value: number) => {
    return value.toLocaleString('en-NG');
  };

  // Parse formatted string back to number
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, '');
    if (rawValue === '') {
      setAmountInput('');
      setAmount(0);
      return;
    }
    const parsed = parseInt(rawValue, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      setAmountInput(formatWithCommas(parsed));
      setAmount(parsed);
    }
  };

  const setQuickAmount = (val: number) => {
    setAmount(val);
    setAmountInput(formatWithCommas(val));
  };

  // Determine fee rate and amount
  const isEnterprise = amount >= 100000000;
  const feeRate = amount > 1000000 ? 1.0 : 1.5;
  const totalFee = isEnterprise ? 0 : Math.round(amount * (feeRate / 100));

  // Calculate shares
  let buyerShare = 0;
  let sellerShare = 0;

  if (whoPays === 'buyer') {
    buyerShare = totalFee;
    sellerShare = 0;
  } else if (whoPays === 'seller') {
    buyerShare = 0;
    sellerShare = totalFee;
  } else {
    buyerShare = Math.round(totalFee / 2);
    sellerShare = Math.round(totalFee / 2);
  }

  const buyerTotal = amount + buyerShare;
  const sellerTotal = amount - sellerShare;

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] border-t border-b border-[#E5E5E5]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Calculate Your Escrow Fees</h2>
          <p className="text-lg text-muted max-w-xl mx-auto">
            Input your transaction details to see exactly who pays what, with no hidden surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Input Panel */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <Card padding="lg" className="border-[#E5E5E5] bg-white h-full flex flex-col justify-between">
              <div>
                <label className="block text-sm font-semibold text-dark mb-3">
                  Transaction Amount (₦)
                </label>
                <div className="relative mb-4">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-dark">₦</span>
                  <input
                    type="text"
                    value={amountInput}
                    onChange={handleAmountChange}
                    className="w-full bg-white text-dark text-xl font-bold pl-10 pr-4 py-3.5 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="Enter amount"
                  />
                </div>

                {/* Quick select amounts */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {[100000, 500000, 1000000, 5000000, 10000000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setQuickAmount(val)}
                      className={`text-xs font-semibold px-3.5 py-2 rounded-lg border transition-all ${
                        amount === val
                          ? 'bg-dark text-white border-dark'
                          : 'bg-light text-muted border-border hover:bg-gray-100 hover:text-dark'
                      }`}
                    >
                      ₦{val >= 1000000 ? `${val / 1000000}M` : `${val / 1000}k`}
                    </button>
                  ))}
                </div>

                {/* Who pays */}
                <label className="block text-sm font-semibold text-dark mb-3">
                  Who pays the fee?
                </label>
                <div className="grid grid-cols-3 gap-2 bg-[#FAFAFA] p-1.5 rounded-xl border border-[#E5E5E5] mb-6">
                  {(['buyer', 'seller', 'split'] as WhoPays[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setWhoPays(mode)}
                      className={`py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all capitalize ${
                        whoPays === mode
                          ? 'bg-white text-dark shadow-sm border border-[#E5E5E5]'
                          : 'text-muted hover:text-dark'
                      }`}
                    >
                      {mode === 'split' ? 'Shared (50/50)' : `${mode} Pays`}
                    </button>
                  ))}
                </div>
              </div>

              {isEnterprise && (
                <div className="p-4 bg-primary-light border border-primary/10 rounded-lg">
                  <p className="text-xs text-primary leading-normal">
                    💡 Transactions of ₦100M+ are eligible for bespoke enterprise rates and dedicated escrow officers. Please reach out to our team.
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Result Panel */}
          <div className="md:col-span-5">
            <Card padding="lg" className="bg-dark text-white border-none h-full flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-6">Calculation Summary</h3>

                {isEnterprise ? (
                  <div className="py-8 text-center flex flex-col justify-center items-center h-full">
                    <span className="text-3xl font-extrabold mb-3">Enterprise Tier</span>
                    <p className="text-gray-400 text-xs leading-relaxed mb-6">
                      For large-scale transactions above ₦100M, we customize rates, operational terms, and legal structures.
                    </p>
                    <Button href="/contact" className="w-full bg-white text-dark hover:bg-white/90">
                      Contact Operations
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm border-b border-gray-800 pb-3">
                      <span className="text-gray-400">Escrow Fee Rate</span>
                      <span className="font-semibold">{feeRate.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-gray-800 pb-3">
                      <span className="text-gray-400">Total Fee Amount</span>
                      <span className="font-bold text-[#00C853]">₦{formatWithCommas(totalFee)}</span>
                    </div>

                    <div className="pt-4 space-y-4">
                      <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                        <div className="flex justify-between items-center text-sm mb-1">
                          <span className="text-gray-400">Buyer Pays</span>
                          <span className="font-bold text-white">₦{formatWithCommas(buyerTotal)}</span>
                        </div>
                        <p className="text-[10px] text-gray-500">
                          {whoPays === 'buyer' 
                            ? 'Principal + 100% Escrow Fee' 
                            : whoPays === 'split' 
                            ? 'Principal + 50% Escrow Fee' 
                            : 'Principal only'}
                        </p>
                      </div>

                      <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                        <div className="flex justify-between items-center text-sm mb-1">
                          <span className="text-gray-400">Seller Receives</span>
                          <span className="font-bold text-white">₦{formatWithCommas(sellerTotal)}</span>
                        </div>
                        <p className="text-[10px] text-gray-500">
                          {whoPays === 'seller' 
                            ? 'Principal - 100% Escrow Fee' 
                            : whoPays === 'split' 
                            ? 'Principal - 50% Escrow Fee' 
                            : 'Principal only'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {!isEnterprise && (
                <div className="mt-8 pt-6 border-t border-gray-800">
                  <Button href="/contact" className="w-full bg-primary text-white hover:bg-primary/95 border-none">
                    Start Escrow Now
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
