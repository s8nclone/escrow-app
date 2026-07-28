'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useUIStore } from '@/store/useUIStore';
import { useNotifications } from '@/hooks/useNotifications';
import { Avatar } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuItem, DropdownMenuDivider } from '@/components/ui/dropdown-menu';
import { Popover } from '@/components/ui/popover';
import { Sheet } from '@/components/ui/sheet';
import { VerificationStatusBadge } from '@/components/verification/VerificationModal';
import {
  LayoutDashboard,
  ArrowLeftRight,
  PlusCircle,
  Wallet,
  ShieldAlert,
  Bell,
  Settings,
  LogOut,
  Menu,
  WifiOff,
  Search,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

// const navItems = [
//   { label: 'Overview', href: '/dashboard', icon: LayoutDashboard, exact: true },
//   { label: 'Transactions', href: '/dashboard/transactions', icon: ArrowLeftRight },
//   { label: 'New Escrow', href: '/dashboard/escrow/new', icon: PlusCircle, exact: true },
//   { label: 'Wallet & Payouts', href: '/dashboard/wallet', icon: Wallet },
//   { label: 'Disputes', href: '/dashboard/disputes', icon: ShieldAlert },
//   { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
//   { label: 'Settings', href: '/dashboard/settings', icon: Settings },
// ];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isOnline } = useUIStore();

  return (
    <SidebarProvider>
      {/* <div className="min-h-screen bg-light flex flex-col md:flex-row"> */}
        {/* Offline Alert Bar */}
        {!isOnline && (
          <div className="fixed top-0 inset-x-0 z-50 bg-amber-600 text-white text-xs font-semibold px-4 py-2 flex items-center justify-center gap-2 shadow-md">
            <WifiOff className="w-4 h-4" />
            <span>Offline Mode — Displaying cached session data. Changes will sync when reconnected.</span>
          </div>
        )}

        {/* Desktop Sidebar */}
        <AppSidebar />

        {/* Mobile Drawer (Sheet) */}
        {/* <Sheet
          isOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
          side="left"
          title="SecureEscrow"
          className="bg-dark text-white max-w-xs"
        >
          <nav className="flex flex-col gap-1 mt-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact ? pathname === item.href : (pathname === item.href || pathname.startsWith(item.href + '/'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-white font-semibold'
                      : 'text-gray-300 hover:text-white hover:bg-dark-muted'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </Sheet> */}

        {/* Main App Content Body */}
        <div className="flex-1 flex flex-col min-w-0 w-full overflow-hidden">
          {/* TopBar */}
          <Topbar />
          {/* Page Content Container */}
          <main className="flex-1 p-4 md:p-8 w-full mx-auto overflow-x-hidden overflow-y-auto">
            {children}
          </main>
        </div>
      {/* </div> */}
    </SidebarProvider>
  );
}
