"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useUIStore } from "@/store/useUIStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { InputOTP } from "@/components/ui/input-otp";
import { Modal } from "@/components/ui/modal";
import { VerificationStatusBadge } from "@/components/verification/VerificationModal";
import {
	User,
	ShieldCheck,
	Lock,
	Bell,
	Trash2,
	EyeIcon,
	EyeOffIcon,
} from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";

export default function SettingsPage() {
	const { user } = useAuth();
	const { openVerificationModal } = useUIStore();

	const [name, setName] = useState(user?.name || "Alex Morgan");
	const [email, setEmail] = useState(user?.email || "alex@example.com");
	const [phone, setPhone] = useState(user?.phone || "+234 801 234 5678");

	// Security state
	const [currentPassword, setCurrentPassword] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
	const [otpCode, setOtpCode] = useState("");
	const [viewCurrentPassword, setViewCurrentPassword] = useState(false);
	const [viewNewPassword, setViewNewPassword] = useState(false);

	// Notification checkboxes
	const [emailNotifs, setEmailNotifs] = useState(true);
	const [smsNotifs, setSmsNotifs] = useState(false);

	// Danger zone
	const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);

	const handleSaveProfile = (e: React.FormEvent) => {
		e.preventDefault();
		toast.add({
			type: "success",
			description: "Profile details updated successfully.",
		});
	};

	const handleSaveSecurity = (e: React.FormEvent) => {
		e.preventDefault();
		toast.add({
			type: "success",
			description: "Security & Password updated.",
		});
	};

	return (
		<div className="flex flex-col gap-8 max-w-4xl mx-auto">
			<div>
				<h1 className="text-2xl font-bold text-dark">
					Account Settings
				</h1>
				<p className="text-sm text-dark-muted">
					Manage your profile, security, verification status, and
					notification preferences.
				</p>
			</div>

			{/* Profile Details Card */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base flex items-center gap-2">
						<User className="w-4 h-4 text-primary" /> Profile
						Information
					</CardTitle>
				</CardHeader>
				<CardContent>
					<form
						onSubmit={handleSaveProfile}
						className="flex flex-col gap-4"
					>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							<Field>
								<FieldLabel htmlFor="fullname">
									Full Name
								</FieldLabel>
								<Input
									id="fullname"
									value={name}
									onChange={(e) => setName(e.target.value)}
									required
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="email">
									Email Address
								</FieldLabel>
								<Input
									id="email"
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
								/>
							</Field>
						</div>
						<Field>
							<FieldLabel htmlFor="phone">
								Phone Number
							</FieldLabel>
							<Input
								id="phone"
								value={phone}
								onChange={(e) => setPhone(e.target.value)}
							/>
						</Field>

						<Button type="submit" className="w-fit">
							Save Profile Changes
						</Button>
					</form>
				</CardContent>
			</Card>

			{/* Verification Status & KYC Management */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base flex items-center gap-2">
						<ShieldCheck className="w-4 h-4 text-primary" />{" "}
						Identity Verification (KYC)
					</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col gap-4">
					<div className="flex items-center justify-between p-4 bg-dark/5 rounded-xl border border-border">
						<div className="flex flex-col gap-1">
							<span className="text-xs font-semibold text-dark-muted uppercase">
								Current Verification Status
							</span>
							<div className="flex items-center gap-2">
								<VerificationStatusBadge
									status={user?.kycStatus || "unverified"}
								/>
								{user?.kycStatus === "verified" && (
									<span className="text-xs text-dark-muted">
										Full transaction link & payout access
										enabled.
									</span>
								)}
							</div>
						</div>

						<Button
							variant="outline"
							size="sm"
							onClick={() =>
								openVerificationModal(
									"Manage or update identity documents.",
								)
							}
						>
							{user?.kycStatus === "verified"
								? "Update Documents"
								: "Complete KYC Verification"}
						</Button>
					</div>
				</CardContent>
			</Card>

			{/* Security & 2FA Setup */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base flex items-center gap-2">
						<Lock className="w-4 h-4 text-primary" /> Security &
						Two-Factor Authentication (2FA)
					</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col gap-6">
					<form
						onSubmit={handleSaveSecurity}
						className="flex flex-col gap-4"
					>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							<Field>
								<FieldLabel htmlFor="current-password">
									Current Password
								</FieldLabel>
								<InputGroup>
									<InputGroupInput
										id="current-password"
										type="password"
										placeholder="••••••••"
										value={currentPassword}
										onChange={(e) =>
											setCurrentPassword(e.target.value)
										}
									/>
									<InputGroupAddon
										align="inline-end"
										className="cursor-pointer"
										onClick={() =>
											setViewCurrentPassword(
												!viewCurrentPassword,
											)
										}
									>
										{viewCurrentPassword ? <EyeIcon /> : <EyeOffIcon /> }
									</InputGroupAddon>
								</InputGroup>
							</Field>
							<Field>
								<FieldLabel htmlFor="new-password">
									New Password
								</FieldLabel>
								<InputGroup>
									<InputGroupInput
										id="new-password"
										type="password"
										placeholder="••••••••"
										value={newPassword}
										onChange={(e) =>
											setNewPassword(e.target.value)
										}
									/>
									<InputGroupAddon
										align="inline-end"
										className="cursor-pointer"
										onClick={() =>
											setViewNewPassword(!viewNewPassword)
										}
									>
										{viewNewPassword ? <EyeIcon /> : <EyeOffIcon /> }
									</InputGroupAddon>
								</InputGroup>
							</Field>
						</div>
						<Button
							variant="outline"
							type="submit"
							size="sm"
							className="w-fit"
						>
							Update Password
						</Button>
					</form>

					<div className="border-t border-border pt-4 flex flex-col gap-3">
						<div className="flex items-center justify-between">
							<div>
								<h4 className="text-sm font-bold text-dark">
									Two-Factor Authentication (2FA)
								</h4>
								<p className="text-xs text-dark-muted">
									Add an extra layer of security to your
									escrow account.
								</p>
							</div>
							<button
								onClick={() =>
									setTwoFactorEnabled(!twoFactorEnabled)
								}
								className={`w-12 h-6 rounded-full transition-colors p-0.5 ${twoFactorEnabled ? "bg-accent" : "bg-dark/20"}`}
							>
								<div
									className={`w-5 h-5 rounded-full bg-white transition-transform ${twoFactorEnabled ? "translate-x-6" : ""}`}
								/>
							</button>
						</div>

						{twoFactorEnabled && (
							<div className="p-4 bg-dark/5 rounded-xl border border-border flex flex-col gap-3">
								<span className="text-xs font-semibold text-dark">
									Enter 6-digit Authenticator Code to confirm:
								</span>
								<InputOTP
									length={6}
									value={otpCode}
									onChange={setOtpCode}
								/>
							</div>
						)}
					</div>
				</CardContent>
			</Card>

			{/* Notification Preferences */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base flex items-center gap-2">
						<Bell className="w-4 h-4 text-primary" /> Notification
						Preferences
					</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col gap-3 text-sm">
					<label className="flex items-center justify-between cursor-pointer py-1">
						<span className="font-medium text-dark text-xs">
							Email Notifications (Funded, Released, Disputes)
						</span>
						<input
							type="checkbox"
							checked={emailNotifs}
							onChange={(e) => setEmailNotifs(e.target.checked)}
							className="rounded text-primary focus:ring-primary/20 w-4 h-4"
						/>
					</label>
					<label className="flex items-center justify-between cursor-pointer py-1">
						<span className="font-medium text-dark text-xs">
							SMS Instant Transaction Alerts
						</span>
						<input
							type="checkbox"
							checked={smsNotifs}
							onChange={(e) => setSmsNotifs(e.target.checked)}
							className="rounded text-primary focus:ring-primary/20 w-4 h-4"
						/>
					</label>
				</CardContent>
			</Card>

			{/* Danger Zone */}
			<Card className="border-red-200 bg-red-50/20">
				<CardHeader>
					<CardTitle className="text-base text-red-600 flex items-center gap-2">
						<Trash2 className="w-4 h-4" /> Danger Zone
					</CardTitle>
				</CardHeader>
				<CardContent className="flex items-center justify-between gap-4">
					<div className="flex flex-col">
						<span className="text-xs font-bold text-dark">
							Deactivate Account
						</span>
						<span className="text-[11px] text-dark-muted">
							Permanently close your account and archive
							transaction records.
						</span>
					</div>
					<Button
						variant="ghost"
						size="sm"
						onClick={() => setDeactivateModalOpen(true)}
						className="text-red-600 hover:bg-red-100"
					>
						Deactivate
					</Button>
				</CardContent>
			</Card>

			{/* Deactivate Account Modal */}
			<Modal
				isOpen={deactivateModalOpen}
				onClose={() => setDeactivateModalOpen(false)}
				title="Deactivate Account"
			>
				<div className="flex flex-col gap-4 text-sm">
					<p className="text-dark-muted text-xs">
						Are you sure you want to deactivate your SecureEscrow
						account? Active escrow agreements must be completed or
						resolved before deactivation.
					</p>
					<Button
						variant="destructive"
						onClick={() => {
							setDeactivateModalOpen(false);
							toast.add({
								type: "info",
								description: "Deactivation request received.",
							});
						}}
						className=" w-full"
					>
						Confirm Deactivation
					</Button>
				</div>
			</Modal>
		</div>
	);
}
