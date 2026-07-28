'use client';

import React, { useState } from 'react';
import { useNotifications } from '@/hooks/useNotifications';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs } from '@/components/ui/tabs';
import { Bell, Check, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  const router = useRouter();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [activeTab, setActiveTab] = useState<string>('all');

  const filtered = activeTab === 'all'
    ? notifications
    : notifications.filter((n) => n.type === activeTab);

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Notifications Center</h1>
          <p className="text-sm text-dark-muted">Stay updated on transactions, security, and verification activity.</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={() => markAllAsRead()}>
            <Check className="w-4 h-4 mr-2" /> Mark all as read
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col gap-4">
          <Tabs
            tabs={[
              { id: 'all', label: 'All Notifications' },
              { id: 'transaction', label: 'Transactions' },
              { id: 'verification', label: 'Verification' },
              { id: 'security', label: 'Security' },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          <div className="flex flex-col divide-y divide-border border-t border-border mt-2">
            {filtered.length === 0 ? (
              <p className="text-xs text-dark-muted text-center py-8">No notifications match this category.</p>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    markAsRead(item.id);
                    if (item.link) router.push(item.link);
                  }}
                  className={cn(
                    'py-4 px-3 flex items-start justify-between gap-4 cursor-pointer hover:bg-dark/5 transition-colors rounded-lg',
                    !item.read && 'bg-primary-light/30 font-medium'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <h4 className="text-sm font-bold text-dark">{item.title}</h4>
                      <p className="text-xs text-dark-muted leading-relaxed">{item.message}</p>
                      <span className="text-[10px] text-dark-muted mt-1">{item.createdAt.replace('T', ' ').substring(0, 16)}</span>
                    </div>
                  </div>

                  {item.link && <ExternalLink className="w-4 h-4 text-dark-muted flex-shrink-0" />}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
