"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const NAV_LINKS = [
	// { name: 'Home', href: '/' },
	{ name: "About", href: "/about" },
	{ name: "Services", href: "/services" },
	{ name: "How It Works", href: "/how-it-works" },
	{ name: "Pricing", href: "/pricing" },
	{ name: "Security", href: "/security" },
	{ name: "FAQ", href: "/faq" },
	{ name: "Contact", href: "/contact" },
	{ name: "Blog", href: "/blog" },
];

export function Navbar() {
	const [mobileNavOpen, setMobileNavOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const isDarkHeroPage =
		pathname === "/" || pathname === "/contact" || pathname === "/blog";
	const useLightText = isDarkHeroPage && !scrolled;

	return (
		<>
			<nav
				className={cn(
					"fixed top-0 inset-x-0 z-50 transition-all duration-300",
					scrolled
						? "bg-white border-b border-border py-3 shadow-sm"
						: "bg-transparent py-5",
				)}
			>
				<div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
					<div className="flex items-center justify-between">
						{/* Logo */}
						<div className="shrink-0">
							<Link
								href="/"
								className={cn(
									"text-2xl font-bold transition-colors duration-200",
									useLightText ? "text-white" : "text-dark",
								)}
							>
								SecureEscrow
							</Link>
						</div>

						{/* Desktop Nav */}
						<div className="hidden lg:flex items-center space-x-6">
							{NAV_LINKS.map((link) => {
								const isActive =
									link.href === "/"
										? pathname === "/"
										: pathname.startsWith(link.href);
								return (
									<Link
										key={link.name}
										href={link.href}
										className={cn(
											"text-sm transition-colors duration-200",
											isActive
												? "font-semibold"
												: "font-medium",
											useLightText
												? isActive
													? "text-white underline underline-offset-4 decoration-2 decoration-white"
													: "text-white/80 hover:text-white"
												: isActive
													? "text-primary"
													: "text-muted hover:text-dark",
										)}
									>
										{link.name}
									</Link>
								);
							})}
						</div>

						{/* CTA & Mobile Toggle */}
						<div className="flex items-center space-x-3">
							<div className="hidden md:flex items-center space-x-3">
								<Link
									href="/login"
									prefetch={false}
									className={cn(
										"text-sm font-medium transition-colors px-3 py-1.5 rounded-lg",
										useLightText
											? "text-white hover:bg-white/10"
											: "text-dark hover:bg-dark/5",
									)}
								>
									Log In
								</Link>
								<Button>
									<Link href="/signup">
										Start an Escrow
									</Link>
								</Button>
							</div>
							<button
								type="button"
								className={cn(
									"lg:hidden p-2 rounded-md transition-colors",
									useLightText
										? "text-white hover:bg-white/10"
										: "text-dark hover:bg-dark/5",
								)}
								onClick={() => setMobileNavOpen(true)}
							>
								<Menu className="w-6 h-6" />
							</button>
						</div>
					</div>
				</div>
			</nav>

			{/* Mobile Drawer */}
			{mobileNavOpen && (
				<div className="fixed inset-0 z-60 lg:hidden">
					<div
						className="fixed inset-0 bg-dark/50 transition-opacity"
						onClick={() => setMobileNavOpen(false)}
					/>
					<div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl flex flex-col">
						<div className="flex items-center justify-between p-4 border-b border-border">
							<span className="text-xl font-bold text-dark">
								Menu
							</span>
							<button
								type="button"
								className="p-2 text-dark hover:bg-dark/5 rounded-md transition-colors"
								onClick={() => setMobileNavOpen(false)}
							>
								<X className="w-6 h-6" />
							</button>
						</div>
						<div className="flex flex-col p-4 overflow-y-auto space-y-4">
							{NAV_LINKS.map((link) => {
								const isActive =
									link.href === "/"
										? pathname === "/"
										: pathname.startsWith(link.href);
								return (
									<Link
										key={link.name}
										href={link.href}
										className={cn(
											"text-lg font-medium p-2 rounded-md transition-colors",
											isActive
												? "text-primary bg-primary/5 font-semibold"
												: "text-dark hover:bg-dark/5",
										)}
										onClick={() => setMobileNavOpen(false)}
									>
										{link.name}
									</Link>
								);
							})}
							<div className="pt-4 border-t border-border flex flex-col gap-3">
								<Button
									variant="outline"
									className="w-full justify-center"
									onClick={() => setMobileNavOpen(false)}
								>
									<Link href="/login">
										Log In
									</Link>
								</Button>
								<Button
									className="w-full justify-center"
									onClick={() => setMobileNavOpen(false)}
								>
									<Link href="/signup">
										Start an Escrow
									</Link>
								</Button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
