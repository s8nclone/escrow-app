'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useDisputes } from '@/hooks/useDisputes';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, FileText } from 'lucide-react';

export default function DisputeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { disputes } = useDisputes();

  const dispute = disputes.find((d) => d.id === id);

  if (!dispute) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <h2 className="text-xl font-bold text-dark">Dispute Case Not Found</h2>
        <Button variant="outline">
          <Link href="/dashboard/disputes">
            Back to Disputes
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Link href="/dashboard/disputes" className="inline-flex items-center gap-2 text-xs font-semibold text-dark-muted hover:text-dark">
        <ArrowLeft className="w-4 h-4" />
        Back to Disputes List
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-border">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-dark">Dispute #{dispute.id}</h1>
            <Badge variant="warning" className="uppercase">{dispute.status.replace('_', ' ')}</Badge>
          </div>
          <p className="text-xs text-dark-muted mt-1">Transaction: {dispute.transactionTitle} (₦{dispute.amount.toLocaleString()})</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Claim Description & Reason</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <div className="font-semibold text-dark">Reason: {dispute.reason}</div>
              <p className="text-dark-muted leading-relaxed">{dispute.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Mediation Resolution Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {dispute.timeline.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-1 border-l-2 border-primary pl-4">
                    <span className="font-bold text-dark text-sm">{item.title}</span>
                    <p className="text-xs text-dark-muted">{item.text}</p>
                    <span className="text-[10px] text-dark-muted font-mono">{item.timestamp}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Evidence Files</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 text-xs">
              {dispute.evidenceFiles.map((ev) => (
                <div key={ev.id} className="flex items-center justify-between p-2.5 bg-dark/5 rounded-lg border border-border">
                  <span className="font-medium text-dark flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    {ev.name}
                  </span>
                  <span className="text-primary font-bold hover:underline cursor-pointer">View</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
