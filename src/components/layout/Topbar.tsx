import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useUIStore } from "@/store/useUIStore";
import { useNotifications } from "@/hooks/useNotifications";
import { Avatar } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuItem,
	DropdownMenuDivider,
} from "@/components/ui/dropdown-menu";
import { Popover } from "@/components/ui/popover";
import { VerificationStatusBadge } from "@/components/verification/VerificationModal";
import {
	Bell,
	Settings,
	LogOut,
	Menu,
	Search,
	ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "../ui/sidebar";

const Topbar = () => {
	const router = useRouter();
	const { user, logout } = useAuth();
	const { openVerificationModal } = useUIStore();
	const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

	const { toggleSidebar } = useSidebar()

	return (
		<header className="h-16 bg-white border-b border-border px-4 md:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
			<div className="flex items-center gap-3">
				<button
					onClick={() => toggleSidebar()}
					className="md:hidden p-2 rounded-lg text-dark-muted hover:text-dark hover:bg-dark/5"
				>
					<Menu className="w-5 h-5" />
				</button>

				{/* Global Search Bar */}
				<div className="relative hidden sm:flex items-center w-64 md:w-80">
					<Search className="w-4 h-4 absolute left-3 text-dark-muted" />
					<input
						type="text"
						placeholder="Search transactions, reference IDs..."
						className="w-full pl-9 pr-4 py-1.5 bg-dark/5 border border-transparent focus:border-primary focus:bg-white rounded-lg text-xs text-dark focus:outline-none transition-colors"
					/>
				</div>
			</div>

			<div className="flex items-center gap-3">
				{/* Status Pill on Topbar */}
				<div className="hidden lg:flex items-center gap-2">
					<VerificationStatusBadge
						status={user?.kycStatus || "unverified"}
					/>
				</div>

				{/* Notifications Popover */}
				<Popover
					trigger={
						<button className="relative p-2 rounded-lg text-dark-muted hover:text-dark hover:bg-dark/5 transition-colors">
							<Bell className="w-5 h-5" />
							{unreadCount > 0 && (
								<span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-white" />
							)}
						</button>
					}
				>
					<div className="flex flex-col gap-3">
						<div className="flex items-center justify-between pb-2 border-b border-border">
							<h4 className="font-semibold text-dark text-sm">
								Notifications
							</h4>
							{unreadCount > 0 && (
								<button
									onClick={() => markAllAsRead()}
									className="text-xs text-primary font-medium hover:underline"
								>
									Mark all as read
								</button>
							)}
						</div>

						<div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
							{notifications.length === 0 ? (
								<p className="text-xs text-dark-muted text-center py-4">
									No notifications yet.
								</p>
							) : (
								notifications.map((item) => (
									<div
										key={item.id}
										onClick={() => {
											markAsRead(item.id);
											if (item.link)
												router.push(item.link);
										}}
										className={cn(
											"p-2.5 rounded-lg text-xs flex flex-col gap-1 cursor-pointer transition-colors",
											item.read
												? "bg-white hover:bg-dark/5"
												: "bg-primary-light/40 border border-primary/20",
										)}
									>
										<div className="font-semibold text-dark flex items-center justify-between">
											<span>{item.title}</span>
											{!item.read && (
												<span className="w-1.5 h-1.5 rounded-full bg-primary" />
											)}
										</div>
										<p className="text-dark-muted leading-tight">
											{item.message}
										</p>
									</div>
								))
							)}
						</div>
					</div>
				</Popover>

				{/* Account Menu Dropdown */}
				<DropdownMenu
					trigger={
						<div className="flex items-center gap-2 cursor-pointer p-1 rounded-lg hover:bg-dark/5">
							<Avatar
								fallback={user?.name || "User"}
								src={user?.avatar}
								size="sm"
							/>
							<div className="hidden md:flex flex-col text-left leading-tight">
								<span className="text-xs font-semibold text-dark">
									{user?.name || "Alex Morgan"}
								</span>
								<span className="text-[10px] text-dark-muted">
									{user?.email || "alex@example.com"}
								</span>
							</div>
						</div>
					}
				>
					<DropdownMenuItem
						onClick={() => router.push("/dashboard/settings")}
					>
						<Settings className="w-4 h-4" />
						<span>Account Settings</span>
					</DropdownMenuItem>
					<DropdownMenuItem
						onClick={() =>
							openVerificationModal("Review identity documents.")
						}
					>
						<ExternalLink className="w-4 h-4" />
						<span>Identity Verification</span>
					</DropdownMenuItem>
					<DropdownMenuDivider />
					<DropdownMenuItem danger onClick={() => logout()}>
						<LogOut className="w-4 h-4" />
						<span>Log Out</span>
					</DropdownMenuItem>
				</DropdownMenu>
			</div>
		</header>
	);
};

export default Topbar;
