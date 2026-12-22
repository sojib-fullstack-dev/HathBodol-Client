"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type UserMenuProps = {
  name: string;
  image?: string | null;
  role: string;
  accountType: string;
  className?: string;
};

export default function UserMenu({
  name,
  image,
  role,
  accountType,
  className,
}: UserMenuProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const displayRole =
    role === "admin"
      ? "Admin"
      : accountType === "seller"
        ? "Seller"
        : "Buyer";
  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "seller" || accountType === "seller"
        ? "/dashboard/seller"
        : "/dashboard/buyer";

  const handleSignOut = async () => {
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

      toast.add({ title: "Signed out", description: "See you next time.", type: "success" });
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
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Open ${name}'s account menu`}
        className={`flex min-w-0 items-center gap-2 rounded-full p-1 pr-3 text-left transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className ?? ""}`}
      >
        <Avatar>
          {image && <AvatarImage src={image} alt="" />}
          <AvatarFallback>{name.trim().charAt(0).toUpperCase() || <UserRound size={16} />}</AvatarFallback>
        </Avatar>
        <span className="min-w-0">
          <span className="block max-w-28 truncate text-sm font-semibold text-foreground">{name}</span>
          <span className="block text-xs capitalize text-muted-foreground">{displayRole}</span>
        </span>
        <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block truncate">{name}</span>
            <span className="font-normal capitalize text-muted-foreground">{displayRole}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
          <UserRound aria-hidden="true" />
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(dashboardHref)}>
          <LayoutDashboard aria-hidden="true" />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={isSigningOut} onClick={handleSignOut}>
          <LogOut aria-hidden="true" />
          {isSigningOut ? "Signing out..." : "Sign Out"}
        </DropdownMenuItem>
        
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
