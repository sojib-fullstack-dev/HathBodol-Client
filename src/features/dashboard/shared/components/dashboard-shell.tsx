"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  HandHeart,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import BrandMark from "@/components/layout/brand-mark";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

export type DashboardNavigationItem = {
  label: string;
  icon: LucideIcon;
  href?: string;
};

export type DashboardProfile = {
  name: string;
  role: string;
  initials: string;
  image?: string | null;
};

type DashboardLayoutProps = {
  children: ReactNode;
  dashboardHref?: string;
  navigationItems: DashboardNavigationItem[];
  navigationLabel: string;
  profile?: DashboardProfile;
  workspaceLabel: string;
  workspaceDescription: string;
  title?: string;
};

type SidebarContentProps = Pick<
  DashboardLayoutProps,
  "navigationItems" | "navigationLabel" | "workspaceLabel" | "workspaceDescription"
> & {
  collapsed?: boolean;
  onNavigate?: () => void;
  onClose?: () => void;
};

function SidebarContent({
  collapsed = false,
  navigationItems,
  navigationLabel,
  workspaceLabel,
  workspaceDescription,
  onNavigate,
  onClose,
}: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`flex h-[76px] items-center border-b border-[#e9e7de] ${
          collapsed ? "justify-center px-2" : "justify-between px-5"
        }`}
      >
        {collapsed ? (
          <Link
            href="/"
            aria-label="HathBodol home"
            className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm"
          >
            <HandHeart aria-hidden="true" size={22} strokeWidth={2.2} />
          </Link>
        ) : (
          <BrandMark />
        )}
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-xl text-[#68746a] transition hover:bg-[#f1f0e9] lg:hidden"
            aria-label="Close navigation menu"
          >
            <X aria-hidden="true" size={19} />
          </button>
        ) : null}
      </div>

      {!collapsed ? (
        <div className="px-5 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#92978f]">
          {workspaceLabel}
        </div>
      ) : null}

      <nav
        aria-label={navigationLabel}
        className={`space-y-1 ${collapsed ? "px-2 pt-5" : "px-3"}`}
      >
        {navigationItems.map(({ label, icon: Icon, href }) => {
          if (href) {
            const isActive = pathname === href;

            return (
              <Link
                key={label}
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                aria-label={collapsed ? label : undefined}
                title={collapsed ? label : undefined}
                className={`flex items-center rounded-xl text-sm transition ${
                  isActive
                    ? "bg-primary font-semibold text-primary-foreground shadow-sm shadow-[#1d4b37]/15"
                    : "font-medium text-[#7b837a] hover:bg-[#f1f0e9]"
                } ${
                  collapsed
                    ? "justify-center px-0 py-3"
                    : "gap-3 px-3.5 py-3"
                }`}
              >
                <Icon aria-hidden="true" size={18} strokeWidth={1.9} />
                {!collapsed ? <span>{label}</span> : null}
              </Link>
            );
          }

          return (
            <div
              key={label}
              aria-disabled="true"
              aria-label={collapsed ? label : undefined}
              title={collapsed ? label : undefined}
              className={`flex items-center rounded-xl text-sm font-medium text-[#7b837a] ${
                collapsed
                  ? "justify-center px-0 py-3"
                  : "gap-3 px-3.5 py-3"
              }`}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              {!collapsed ? (
                <>
                  <span className="min-w-0 flex-1">{label}</span>
                  <span className="rounded-full bg-[#f0efe8] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#82877f]">
                    Soon
                  </span>
                </>
              ) : null}
            </div>
          );
        })}
      </nav>

      {!collapsed ? (
        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-[#e9e7de] bg-[#f8f7f2] p-3.5">
            <p className="text-xs font-semibold text-[#35463a]">
              {workspaceLabel}
            </p>
            <p className="mt-1 text-[11px] leading-5 text-[#81877f]">
              {workspaceDescription}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

function ProfileDropdown({
  profile,
  dashboardHref,
}: {
  profile: DashboardProfile;
  dashboardHref: string;
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.add({
          title: "Sign out failed",
          description: error.message ?? "Please try again.",
          type: "error",
        });
        return;
      }
      setIsOpen(false);
      toast.add({
        title: "Signed out",
        description: "See you next time.",
        type: "success",
      });
      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.add({
        title: "Sign out failed",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Open ${profile.name}'s profile menu`}
        className="flex items-center gap-2 rounded-full p-1 pr-2.5 text-left transition hover:bg-[#f1f0e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-2.5 sm:pr-3"
      >
        {profile.image ? (
          <img
            src={profile.image}
            alt=""
            className="size-9 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dfe9d8] text-xs font-bold text-primary">
            {profile.initials}
          </span>
        )}
        <span className="hidden text-right sm:block">
          <span className="block max-w-36 truncate text-xs font-semibold text-[#2e3b32]">
            {profile.name}
          </span>
          <span className="mt-0.5 block text-[10px] text-[#81877f]">
            {profile.role}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          size={15}
          className={`hidden text-[#81877f] transition-transform sm:block ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen ? (
        <div
          role="menu"
          aria-label="Profile menu"
          className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[#e8e6dd] bg-[#fffefa] py-2 shadow-xl shadow-[#23372b]/10"
        >
          <div className="flex items-center gap-3 border-b border-[#eeece5] px-4 py-3">
            {profile.image ? (
              <img
                src={profile.image}
                alt=""
                className="size-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#dfe9d8] text-xs font-bold text-primary">
                {profile.initials}
              </span>
            )}
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-[#2e3b32]">
                {profile.name}
              </span>
              <span className="mt-0.5 block text-xs text-[#81877f]">
                {profile.role}
              </span>
            </span>
          </div>

          <div className="p-1.5">
            <Link
              href="/dashboard/profile"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#7b837a] disabled:cursor-not-allowed"
            >
              <UserRound aria-hidden="true" size={17} />
              <span className="flex-1">My Profile</span>
            </Link>
            <Link
              href={dashboardHref}
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#46564a] transition hover:bg-[#f5f4ee]"
            >
              <LayoutDashboard aria-hidden="true" size={17} />
              Dashboard
            </Link>
          </div>

          <div className="border-t border-[#eeece5] p-1.5">
            <button
              type="button"
              role="menuitem"
              disabled={isSigningOut}
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#9a6c60] disabled:cursor-not-allowed"
            >
              <LogOut aria-hidden="true" size={17} />
              <span className="flex-1">{isSigningOut ? "Signing out..." : "Sign Out"}</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function DashboardLayout({
  children,
  dashboardHref: dashboardHrefProp,
  navigationItems,
  navigationLabel,
  profile: profileProp,
  workspaceLabel,
  workspaceDescription,
  title = "Overview",
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();

  const role = session?.user.role;
  const accountType = session?.user.accountType;
  const displayRole = role === "admin" ? "Admin" : role === "seller" || accountType === "seller" ? "Seller" : "Buyer";
  const dashboardHref = dashboardHrefProp ??
    (role === "admin"
      ? "/dashboard/admin"
      : role === "seller" || accountType === "seller"
        ? "/dashboard/seller"
        : "/dashboard/buyer");
  const name = session?.user.name?.trim() || "HathBodol User";
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "HB";
  const profile: DashboardProfile = profileProp ?? {
    name,
    role: displayRole,
    initials,
    image: session?.user.image,
  };

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#202a23]">
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-[#12251b]/45"
            aria-label="Close navigation menu"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[86vw] flex-col border-r border-[#e9e7de] bg-[#fffefa] shadow-2xl">
            <SidebarContent
              navigationItems={navigationItems}
              navigationLabel={navigationLabel}
              workspaceLabel={workspaceLabel}
              workspaceDescription={workspaceDescription}
              onNavigate={() => setMobileMenuOpen(false)}
              onClose={() => setMobileMenuOpen(false)}
            />
          </aside>
        </div>
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-[#e9e7de] bg-[#fffefa] transition-[width] duration-200 lg:flex ${
          sidebarCollapsed ? "w-[76px]" : "w-[268px]"
        }`}
      >
        <SidebarContent
          collapsed={sidebarCollapsed}
          navigationItems={navigationItems}
          navigationLabel={navigationLabel}
          workspaceLabel={workspaceLabel}
          workspaceDescription={workspaceDescription}
        />
      </aside>

      <div
        className={`min-h-screen transition-[padding] duration-200 ${
          sidebarCollapsed ? "lg:pl-[76px]" : "lg:pl-[268px]"
        }`}
      >
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#e9e7de] bg-[#fffefa]/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#e6e3d9] bg-white text-[#526157] shadow-sm transition hover:bg-[#f7f6f0] lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu aria-hidden="true" size={19} />
            </button>
            <div className="min-w-0">
              <p className="hidden text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8a9188] sm:block">
                HathBodol {profile.role}
              </p>
              <div className="flex items-center gap-2">
                <h1 className="truncate text-lg font-semibold tracking-tight text-[#23372b] sm:text-xl">
                  {title}
                </h1>
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
                  className="hidden size-8 shrink-0 place-items-center rounded-lg text-[#526157] transition hover:bg-[#edf0e8] lg:grid"
                  aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                  aria-expanded={!sidebarCollapsed}
                >
                  {sidebarCollapsed ? (
                    <PanelLeftOpen aria-hidden="true" size={17} strokeWidth={1.8} />
                  ) : (
                    <PanelLeftClose aria-hidden="true" size={17} strokeWidth={1.8} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="relative grid size-10 place-items-center rounded-xl text-[#647166] transition hover:bg-[#f1f0e9]"
            >
              <Bell aria-hidden="true" size={19} strokeWidth={1.8} />
              <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-[#fffefa] bg-[#d7835f]" />
            </button>
            <span className="hidden h-8 w-px bg-[#e8e6dd] sm:block" aria-hidden="true" />
            <ProfileDropdown profile={profile} dashboardHref={dashboardHref} />
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const isSellerApplication = pathname === "/dashboard/seller/application";
  const isAdminPage = pathname.startsWith("/dashboard/admin");
  const isSellerPage = pathname.startsWith("/dashboard/seller");
  const isBuyerPage =
    pathname.startsWith("/dashboard/buyer") ||
    pathname.startsWith("/dashboard/user");
  const isProfilePage = pathname === "/dashboard/profile";
  const isAuthorized = Boolean(
    user &&
      !user.isBanned &&
      (isAdminPage
        ? user.role === "admin"
        : isSellerPage
          ? user.accountType === "seller" &&
            (isSellerApplication ||
              (user.role === "seller" && user.sellerStatus === "approved"))
          : isBuyerPage
            ? (user.role === "user" && user.accountType !== "seller") ||
              (user.role === "seller" && user.sellerStatus === "approved")
            : isProfilePage),
  );

  useEffect(() => {
    if (isPending || isAuthorized) return;
    router.replace(user ? "/unauthorized" : "/sign-in");
  }, [isAuthorized, isPending, router, user]);

  if (isPending || !isAuthorized) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f8f7f2] px-5">
        <p className="text-sm text-[#68746a]">
          {isPending ? "Checking your account..." : "Redirecting to a permitted page..."}
        </p>
      </div>
    );
  }

  return <div className="min-h-screen bg-[#f8f7f2]">{children}</div>;
}
