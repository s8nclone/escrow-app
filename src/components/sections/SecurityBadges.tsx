import React from 'react';
import { Shield, Landmark, Award, UserCheck, Scale, Eye } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export interface SecurityBadgesProps {
  className?: string;
}

const BADGES = [
  {
    icon: Shield,
    title: 'Bank-Level Encryption',
    description: 'All data is encrypted in transit and at rest using AES-256.',
  },
  {
    icon: Landmark,
    title: 'Fund Segregation',
    description: 'Client funds are kept in isolated, top-tier bank accounts.',
  },
  {
    icon: Award,
    title: 'Licensed & Regulated',
    description: 'Fully compliant with financial regulations and regularly audited.',
  },
  {
    icon: UserCheck,
    title: 'KYC/AML Compliant',
    description: 'Strict identity verification ensures legitimate transactions.',
  },
  {
    icon: Scale,
    title: 'Dispute Resolution',
    description: 'Impartial mediation experts available for any transaction conflicts.',
  },
  {
    icon: Eye,
    title: '24/7 Monitoring',
    description: 'Continuous automated tracking detects and prevents fraud.',
  },
];

export function SecurityBadges({ className }: SecurityBadgesProps) {
  return (
    <section className={cn('py-20 px-4 bg-light border-y border-border', className)}>
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-dark mb-4">Enterprise-Grade Security</h2>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-16">
          We implement the highest security standards to ensure your funds and data are protected at all times.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BADGES.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <Card key={index} padding="md" bordered hoverable className="text-left flex flex-col items-start">
                <div className="p-3 bg-primary-light rounded-lg text-primary mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-dark text-lg mb-2">{badge.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{badge.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
