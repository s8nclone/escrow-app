import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import Link from "next/link";

export interface CTASectionProps {
	title: string;
	subtitle?: string;
	primaryCTA: { text: string; href: string };
	secondaryCTA?: { text: string; href: string };
	className?: string;
}

export function CTASection({
	title,
	subtitle,
	primaryCTA,
	secondaryCTA,
	className,
}: CTASectionProps) {
	return (
		<section className={cn("bg-primary py-20 px-4 text-center", className)}>
			<div className="max-w-4xl mx-auto">
				<h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
					{title}
				</h2>
				{subtitle && (
					<p className="text-lg text-primary-light mb-10 max-w-2xl mx-auto">
						{subtitle}
					</p>
				)}
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<Button
						className="bg-white text-primary hover:bg-white/90"
						size="lg"
					>
						<Link href={primaryCTA.href}>{primaryCTA.text}</Link>
					</Button>
					{secondaryCTA && (
						<Button
							className="bg-transparent border border-white text-white hover:bg-white/10"
							size="lg"
						>
							<Link href={secondaryCTA.href}>
								{secondaryCTA.text}
							</Link>
						</Button>
					)}
				</div>
			</div>
		</section>
	);
}
