import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/data/services";
import { CTASection } from "@/components/sections/CTASection";
import * as LucideIcons from "lucide-react";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
	return services.map((service) => ({
		slug: service.slug,
	}));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const service = services.find((s) => s.slug === slug);

	if (!service) {
		return { title: "Service Not Found" };
	}

	return {
		title: `${service.title} | SecureEscrow`,
		description: service.shortDescription,
	};
}

export default async function ServiceDetailPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const service = services.find((s) => s.slug === slug);

	if (!service) {
		notFound();
	}

	const Icon = (LucideIcons as any)[service.icon] || LucideIcons.HelpCircle;

	return (
		<main className="flex flex-col min-h-screen">
			<section className="py-16 md:py-24 bg-background border-b border-border">
				<div className="container mx-auto px-4 max-w-4xl">
					<Link
						href="/services"
						className="inline-flex items-center text-muted hover:text-foregound mb-8 transition-colors"
					>
						<LucideIcons.ArrowLeft className="w-4 h-4 mr-2" /> Back
						to Services
					</Link>
					<div className="flex items-center mb-6">
						<div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mr-6">
							<Icon className="w-8 h-8 text-primary" />
						</div>
						<h1 className="text-4xl md:text-5xl font-bold text-foregound">
							{service.title}
						</h1>
					</div>
					<p className="text-xl text-muted leading-relaxed">
						{service.description || service.shortDescription}
					</p>
				</div>
			</section>

			<section className="py-16 md:py-24">
				<div className="container mx-auto px-4 max-w-4xl">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
						<div>
							<h2 className="text-2xl font-bold text-foregound mb-6">
								Key Features
							</h2>
							<ul className="space-y-4">
								{(
									service.features || [
										"Secure holding of funds",
										"Verified delivery tracking",
										"Dispute resolution included",
										"Dedicated support",
									]
								).map((feature, i) => (
									<li key={i} className="flex items-start">
										<LucideIcons.CheckCircle2 className="w-6 h-6 text-accent mr-3 shrink-0 mt-0.5" />
										<span className="text-muted">
											{feature}
										</span>
									</li>
								))}
							</ul>
						</div>
						<div>
							<div className="bg-background p-8 rounded-lg border border-border">
								<h2 className="text-2xl font-bold text-foregound mb-4">
									Fee Structure
								</h2>
								<p className="text-muted mb-6">
									{service.feeStructure ||
										"Standard escrow fees apply based on transaction value."}
								</p>
								<div className="mb-6">
									<h3 className="font-semibold text-foregound mb-2">
										Who is this for?
									</h3>
									<p className="text-muted">
										{service.whoItsFor.join(", ") ||
											"Businesses and individuals requiring secure transaction handling."}
									</p>
								</div>
								<Button className="w-full" size="lg">
									<Link href="/signup">Start an Escrow</Link>
								</Button>
							</div>
						</div>
					</div>
				</div>
			</section>

			<CTASection
				title="Ready to secure your next transaction?"
				subtitle={`Use SecureEscrow for your ${service.title.toLowerCase()} and transact with peace of mind.`}
				primaryCTA={{ text: "Get a Quote", href: "/contact" }}
			/>
		</main>
	);
}
