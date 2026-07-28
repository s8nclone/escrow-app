"use client";

import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/lib/validators/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Button } from "../ui/button";

export interface ContactFormProps {
	className?: string;
}

export function ContactForm({ className }: ContactFormProps) {
	const [success, setSuccess] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	// Basic react-hook-form setup
	const {
		handleSubmit,
		formState: { isSubmitting },
		reset,
		control,
	} = useForm<ContactFormData>({
		resolver: zodResolver(contactSchema),
	});

	// const { mutateAsync } = useContactMutation();

	const onSubmit = async (data: ContactFormData) => {
		try {
			setErrorMsg("");
			setSuccess(false);
			// await mutateAsync(data);
			console.log(data);
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1500));
			setSuccess(true);
			reset();
		} catch (err: any) {
			setErrorMsg(
				err.message || "Something went wrong. Please try again.",
			);
		}
	};

	return (
		<Card className={cn("max-w-xl mx-auto", className)} padding="lg">
			<div className="text-center mb-8">
				<h2 className="text-2xl font-bold text-dark mb-2">
					Get in Touch
				</h2>
				<p className="text-muted text-sm">
					Have a question? Our support team is here to help.
				</p>
			</div>

			<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
				<FieldGroup>
					<Controller
						name="name"
						rules={{ required: "Name is required" }}
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="fullname">
									Full Name
								</FieldLabel>
								<Input
									{...field}
									id="fullname"
									placeholder="James Bond"
									aria-invalid={fieldState.invalid}
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<Controller
						name="email"
						control={control}
						rules={{ required: "Email is required" }}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="email-address">
									Email Address
								</FieldLabel>
								<Input
									{...field}
									type="email"
									id="email-address"
									placeholder="james@example.com"
									aria-invalid={fieldState.invalid}
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<Controller
						name="subject"
						rules={{ required: "Subject is required" }}
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="subject">
									Subject
								</FieldLabel>
								<Input
									{...field}
									id="subject"
									placeholder="How can we help?"
									aria-invalid={fieldState.invalid}
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<Controller
						name="message"
						rules={{ required: "Message is required" }}
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="message">
									Message
								</FieldLabel>
								<Textarea
									{...field}
									id="message"
									placeholder="Write your message here ..."
									rows={5}
									aria-invalid={fieldState.invalid}
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>
				</FieldGroup>

				{errorMsg && (
					<div className="p-3 bg-red-50 text-red-700 text-sm rounded-md">
						{errorMsg}
					</div>
				)}

				{success && (
					<div className="p-3 bg-green-50 text-green-700 text-sm rounded-md">
						Your message has been sent successfully. We&apos;ll get
						back to you soon!
					</div>
				)}

				<Button
					variant="secondary"
					type="submit"
					size="lg"
					className="w-full mt-4"
					disabled={isSubmitting}
				>
					{isSubmitting ? "Sending..." : "Send Message"}
				</Button>
			</form>
		</Card>
	);
}
