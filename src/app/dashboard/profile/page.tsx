"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  ClipboardList,
  Heart,
  LayoutDashboard,
  Package,
  PackagePlus,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Tags,
  UsersRound,
  CreditCard,
  ShoppingCart,
  Camera,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavigationItem,
} from "@/features/dashboard/shared/components/dashboard-shell";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const [name, setName] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!session) return;
    setName(session.user.name ?? "");
    setPreviewImage(session.user.image ?? null);
  }, [session]);

  const role = session?.user.role;
  const accountType = session?.user.accountType;
  const displayRole =
    role === "admin"
      ? "Admin"
      : role === "seller" || accountType === "seller"
        ? "Seller"
        : "Buyer";
  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "seller" || accountType === "seller"
        ? "/dashboard/seller"
        : "/dashboard/buyer";

  const buyerNavigation: DashboardNavigationItem[] = [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/buyer" },
    { label: "My Orders", icon: ShoppingBag, href: "/dashboard/buyer/orders" },
    { label: "Wishlist", icon: Heart, href: "/dashboard/buyer/wishlist" },
    { label: "My Reviews", icon: Star, href: "/dashboard/buyer/reviews" },
    {
      label: "Become a seller",
      icon: Store,
      href: "/dashboard/buyer/become-seller",
    },
    { label: "Profile Settings", icon: Settings, href: "/dashboard/profile" },
  ];
  const sellerNavigation: DashboardNavigationItem[] = [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/seller" },
    {
      label: "Application",
      icon: ClipboardList,
      href: "/dashboard/seller/application",
    },
    {
      label: "My Listings",
      icon: Store,
      href: "/dashboard/seller/listings",
    },
    {
      label: "Add New Listing",
      icon: PackagePlus,
      href: "/dashboard/seller/listings/new",
    },
    { label: "Orders", icon: ShoppingBag, href: "/dashboard/seller/orders" },
    {
      label: "Sales History",
      icon: ClipboardList,
      href: "/dashboard/seller/sales",
    },
    {
      label: "My Purchases",
      icon: ShoppingBag,
      href: "/dashboard/seller/purchases",
    },
    { label: "Profile Settings", icon: Settings, href: "/dashboard/profile" },
  ];
  const adminNavigation: DashboardNavigationItem[] = [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/admin" },
    { label: "Users", icon: UsersRound, href: "/dashboard/admin/users" },
    {
      label: "Seller Applications",
      icon: Store,
      href: "/dashboard/admin/seller-applications",
    },
    { label: "Listings", icon: Package, href: "/dashboard/admin/listings" },
    { label: "Categories", icon: Tags, href: "/dashboard/admin/categories" },
    { label: "Orders", icon: ShoppingCart, href: "/dashboard/admin/orders" },
    { label: "Payments", icon: CreditCard, href: "/dashboard/admin/payments" },
    { label: "Reviews", icon: Star, href: "/dashboard/admin/reviews" },
    { label: "Profile Settings", icon: Settings, href: "/dashboard/profile" },
  ];

  const navigationItems =
    role === "admin"
      ? adminNavigation
      : role === "seller" || accountType === "seller"
        ? sellerNavigation
        : buyerNavigation;
  const navigationLabel = `${displayRole} dashboard navigation`;
  const workspaceLabel = `${displayRole} workspace`;

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Invalid picture",
        description: "Please choose an image file.",
        type: "error",
      });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.add({
        title: "Picture too large",
        description: "Choose an image smaller than 2 MB.",
        type: "error",
      });
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPreviewImage(String(reader.result));
    reader.onerror = () =>
      toast.add({
        title: "Picture could not be read",
        description: "Please choose the image again.",
        type: "error",
      });
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = name.trim();
    if (!nextName) {
      toast.add({
        title: "Name is required",
        description: "Enter your full name.",
        type: "error",
      });
      return;
    }

    setIsSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: nextName,
        image: previewImage,
      });
      if (error) {
        toast.add({
          title: "Profile update failed",
          description: error.message ?? "Please try again.",
          type: "error",
        });
        return;
      }
      toast.add({
        title: "Profile updated",
        description: "Your profile changes have been saved.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Profile update failed",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  if (isPending) {
    return (
      <main className="min-h-screen bg-[#f8f7f2] px-4 py-10">
        <p className="text-center text-sm text-muted-foreground">Loading profile...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-[#f8f7f2] px-4 py-10">
        <div className="mx-auto max-w-md rounded-2xl border border-[#e9e7de] bg-white p-6 text-center">
          <p className="font-semibold text-[#23372b]">Sign in required</p>
          <a
            href="/sign-in"
            className="mt-4 inline-flex rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Sign in
          </a>
        </div>
      </main>
    );
  }

  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "HB";

  return (
    <DashboardLayout
      dashboardHref={dashboardHref}
      navigationItems={navigationItems}
      navigationLabel={navigationLabel}
      workspaceLabel={workspaceLabel}
      workspaceDescription="Manage your HathBodol profile and account details."
      title="Profile"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#92978f]">
            Account
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b]">
            My Profile
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-[#e9e7de] bg-[#fffefa] shadow-sm"
        >
          <div className="flex items-center gap-5 border-b border-[#eeece5] p-5 sm:p-7">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Profile"
                className="size-24 rounded-full object-cover ring-4 ring-[#edf1e8]"
              />
            ) : (
              <span className="grid size-24 place-items-center rounded-full bg-[#dfe9d8] text-2xl font-bold text-primary ring-4 ring-[#edf1e8]">
                {initials}
              </span>
            )}
            <div>
              <p className="text-sm font-semibold text-[#2e3b32]">Profile picture</p>
              <p className="mt-1 text-xs text-[#81877f]">PNG or JPG, up to 2 MB</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#dedfd5] bg-white px-3.5 py-2 text-xs font-semibold text-[#46564a] transition hover:bg-[#f7f6f0]"
              >
                <Camera aria-hidden="true" size={15} />
                Update picture
              </button>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div className="sm:col-span-2">
              <label htmlFor="full-name" className="mb-2 block text-sm font-medium text-[#46564a]">
                Full name
              </label>
              <input
                id="full-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={100}
                className="h-12 w-full rounded-xl border border-[#dedfd5] bg-white px-4 text-sm outline-none transition focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#46564a]">
                Email address
              </label>
              <input
                id="email"
                value={session.user.email}
                readOnly
                className="h-12 w-full rounded-xl border border-[#e6e4dc] bg-[#f4f3ed] px-4 text-sm text-[#81877f]"
              />
            </div>
            <div>
              <label htmlFor="role" className="mb-2 block text-sm font-medium text-[#46564a]">
                User role
              </label>
              <input
                id="role"
                value={displayRole}
                readOnly
                className="h-12 w-full rounded-xl border border-[#e6e4dc] bg-[#f4f3ed] px-4 text-sm text-[#81877f]"
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-[#eeece5] bg-[#fbfaf6] p-5 sm:p-7">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
