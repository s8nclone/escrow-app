"use client";

import React from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger } from "../ui/sidebar";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useUIStore } from "@/store/useUIStore";
import { VerificationStatusBadge } from "../verification/VerificationModal";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ArrowLeftRight, PlusCircle, Wallet, ShieldAlert, Bell, Settings } from "lucide-react";
import { useNotifications } from "@/hooks/useDisputes";

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard, exact: true },
  { label: 'Transactions', href: '/dashboard/transactions', icon: ArrowLeftRight },
  { label: 'New Escrow', href: '/dashboard/escrow/new', icon: PlusCircle, exact: true },
  { label: 'Wallet & Payouts', href: '/dashboard/wallet', icon: Wallet },
  { label: 'Disputes', href: '/dashboard/disputes', icon: ShieldAlert },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const AppSidebar = () => {
    const pathname = usePathname();
    const { user } = useAuth();
    const { openVerificationModal } = useUIStore();
    const { unreadCount } = useNotifications();
    
  return (
    <Sidebar collapsible="icon" className="">
        <SidebarHeader>
            <Link href="/dashboard" className="flex items-center gap-2.5 px-2 py-2 text-lg font-bold">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shrink-0">
                    S
                </div>
                <span className="text-white group-data-[collapsible=icon]:hidden">SecureEscrow</span>
            </Link>
        </SidebarHeader>

        <SidebarContent>
            <SidebarMenu>
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.exact ? pathname === item.href : (pathname === item.href || pathname.startsWith(item.href + '/'));
                    return (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                                isActive={isActive}
                                // size={"lg"}
                                tooltip={item.label}
                            >
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-3 px-3 py-2.5 "
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{item.label}</span>
                                    {item.href === '/dashboard/notifications' && unreadCount > 0 && (
                                        <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                            {unreadCount}
                                        </span>
                                    )}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarContent>

        <SidebarFooter className="flex flex-col gap-4">
            {/* Verification Status Banner Card */}
            <div className="bg-dark-muted/80 rounded-xl p-3.5 border border-white/10 flex flex-col gap-2.5 group-data-[collapsible=icon]:hidden">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">KYC Status</span>
                    <VerificationStatusBadge status={user?.kycStatus || 'unverified'} />
                </div>
                {user?.kycStatus !== 'verified' && (
                    <button
                        onClick={() => openVerificationModal('Complete identity verification to lift transaction link gating.')}
                        className="w-full text-xs bg-primary hover:bg-primary/90 text-white font-semibold py-1.5 rounded-lg transition-colors"
                    >
                        Verify Identity
                    </button>
                )}
            </div>
            <SidebarTrigger className="text-white " />
        </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar