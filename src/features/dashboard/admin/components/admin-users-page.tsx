"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Ban,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  ShieldCheck,
  Store,
  UserCheck,
  UsersRound,
} from "lucide-react";
import { toast } from "@/components/ui/toast";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: "admin" | "user" | "seller";
  sellerStatus: "pending" | "approved" | "rejected" | null;
  isBanned: boolean;
  businessName: string | null;
  phone: string | null;
  createdAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const roleFilters = ["all", "user", "seller", "admin"] as const;
const statusFilters = ["all", "active", "banned"] as const;
const PAGE_SIZE = 10;

type PaginatedUsersResponse = {
  items: AdminUser[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "U";
}

function roleBadgeStyle(role: AdminUser["role"]) {
  if (role === "admin") return "bg-[#e8edf6] text-[#35507c]";
  if (role === "seller") return "bg-[#edf5eb] text-[#397248]";
  return "bg-[#f3f1e8] text-[#5c655d]";
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] =
    useState<(typeof roleFilters)[number]>("all");
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusFilters)[number]>("all");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams();
      if (roleFilter !== "all") params.set("role", roleFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      params.set("page", String(page));
      params.set("limit", String(PAGE_SIZE));

      const response = await fetch(
        `${apiUrl}/api/v1/admin/users?${params.toString()}`,
        {
          credentials: "include",
        },
      );
      const data = await readApiResponse<
        PaginatedUsersResponse | AdminUser[] | { message?: string }
      >(response);
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) && "message" in data ? data.message : undefined) ??
            "Could not load users.",
        );
      }
      if (Array.isArray(data)) {
        setUsers(data);
        setTotal(data.length);
        setTotalPages(1);
      } else if ("items" in data) {
        setUsers(data.items);
        setTotal(data.total);
        setTotalPages(data.totalPages);
        if (data.page !== page) setPage(data.page);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load users.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [roleFilter, statusFilter, searchQuery, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadUsers();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadUsers]);

  async function handleToggleBan(user: AdminUser) {
    const nextBanned = !user.isBanned;
    const actionLabel = nextBanned ? "Ban" : "Unban";
    if (!window.confirm(`${actionLabel} "${user.name}" (${user.email})?`)) {
      return;
    }

    setIsUpdating(true);
    try {
      const response = await fetch(`${apiUrl}/api/v1/admin/users/${encodeURIComponent(user.id)}/ban`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isBanned: nextBanned }),
      });
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not update user status.");
      }
      toast.add({
        title: nextBanned ? "User banned" : "User unbanned",
        description: `${user.name} is now ${nextBanned ? "suspended" : "active"}.`,
        type: "success",
      });
      await loadUsers();
    } catch (error) {
      toast.add({
        title: "Action failed",
        description:
          error instanceof Error ? error.message : "Could not update user status.",
        type: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  async function handlePromote(user: AdminUser) {
    if (!window.confirm(`Promote "${user.name}" to an approved seller?`)) {
      return;
    }

    setIsUpdating(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/users/${encodeURIComponent(user.id)}/promote`,
        {
          method: "PATCH",
          credentials: "include",
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not promote user.");
      }
      toast.add({
        title: "Promoted to seller",
        description: `${user.name} can now create listings.`,
        type: "success",
      });
      await loadUsers();
    } catch (error) {
      toast.add({
        title: "Promotion failed",
        description:
          error instanceof Error ? error.message : "Could not promote user.",
        type: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Account moderation</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Users
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Search platform accounts, ban or unban users, and promote buyers to sellers.
          </p>
        </div>

        <button
          type="button"
          onClick={loadUsers}
          disabled={isLoading || isUpdating}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-60"
        >
          <RefreshCw
            aria-hidden="true"
            size={15}
            className={isLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#e8e6dd] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {roleFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setRoleFilter(filter);
                setPage(1);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                roleFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "border border-[#e6e3d9] bg-[#fbfaf6] text-[#526157] hover:border-primary/40"
              }`}
            >
              {filter === "all" ? "All roles" : filter}
            </button>
          ))}
          <span className="mx-1 hidden h-4 w-px bg-[#e6e3d9] sm:inline-block" />
          {statusFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setStatusFilter(filter);
                setPage(1);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition ${
                statusFilter === filter
                  ? "bg-[#23372b] text-white"
                  : "border border-[#e6e3d9] bg-[#fbfaf6] text-[#526157] hover:border-primary/40"
              }`}
            >
              {filter === "all" ? "All status" : filter}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            aria-hidden="true"
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a9188]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search name or email..."
            aria-label="Search users by name or email"
            className="h-10 w-full rounded-xl border border-[#e6e3d9] bg-[#fbfaf6] pl-9 pr-3.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
          {errorMessage}
        </div>
      ) : null}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse rounded-2xl border border-[#e8e6dd] bg-white"
            />
          ))}
        </div>
      ) : errorMessage ? null : users.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f1f0e8] text-primary">
            <UsersRound aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-[#23372b]">
            No users found
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try changing your search query or filters.
          </p>
        </div>
      ) : (
        <section className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="bg-[#fbfaf6] text-[10px] uppercase tracking-[0.08em] text-[#92978f]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold sm:px-6">User</th>
                  <th className="px-4 py-3.5 font-semibold">Role</th>
                  <th className="px-4 py-3.5 font-semibold">Seller status</th>
                  <th className="px-4 py-3.5 font-semibold">Account</th>
                  <th className="px-4 py-3.5 font-semibold">Joined</th>
                  <th className="px-5 py-3.5 text-right font-semibold sm:px-6">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {users.map((user) => (
                  <tr key={user.id} className="text-[#48554b]">
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="size-9 rounded-full border border-[#e6e3d9] object-cover"
                          />
                        ) : (
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e6ede5] text-[11px] font-bold text-primary">
                            {getInitials(user.name)}
                          </span>
                        )}
                        <div>
                          <p className="font-semibold text-[#23372b]">{user.name}</p>
                          <p className="mt-0.5 text-[11px] text-[#8a9188]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${roleBadgeStyle(user.role)}`}
                      >
                        {user.role === "admin" ? (
                          <ShieldCheck aria-hidden="true" size={12} />
                        ) : null}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-4 capitalize text-[#69756a]">
                      {user.sellerStatus ?? "—"}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          user.isBanned
                            ? "bg-[#f8ece5] text-[#9a5c48]"
                            : "bg-[#edf5eb] text-[#397248]"
                        }`}
                      >
                        {user.isBanned ? "Banned" : "Active"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-[#7c847b]">
                      {new Date(user.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-4 text-right sm:px-6">
                      {user.role === "admin" ? (
                        <span className="text-[11px] text-[#92978f]">Protected</span>
                      ) : (
                        <div className="inline-flex items-center justify-end gap-2">
                          {!(user.role === "seller" && user.sellerStatus === "approved") &&
                          !user.isBanned ? (
                            <button
                              type="button"
                              onClick={() => handlePromote(user)}
                              disabled={isUpdating}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#d6e5d8] bg-[#edf5eb] px-2.5 py-1.5 text-[11px] font-semibold text-[#2d5e3b] transition hover:bg-[#e1efe0] disabled:opacity-60"
                            >
                              <Store aria-hidden="true" size={12} />
                              Promote to seller
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => handleToggleBan(user)}
                            disabled={isUpdating}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition disabled:opacity-60 ${
                              user.isBanned
                                ? "border-[#d6e5d8] bg-[#edf5eb] text-[#2d5e3b] hover:bg-[#e1efe0]"
                                : "border-[#ead4cb] bg-[#fbf1ed] text-[#8a3c2b] hover:bg-[#f6e3dc]"
                            }`}
                          >
                            {user.isBanned ? (
                              <>
                                <UserCheck aria-hidden="true" size={12} />
                                Unban
                              </>
                            ) : (
                              <>
                                <Ban aria-hidden="true" size={12} />
                                Ban
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#eeece5] bg-[#fbfaf6] px-5 py-3.5 text-xs text-[#69756a] sm:flex-row sm:px-6">
            <span>
              Showing {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, total)} of {total} users
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page <= 1 || isLoading}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e6e3d9] bg-white px-3 py-1.5 font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-50"
              >
                <ChevronLeft aria-hidden="true" size={14} />
                Previous
              </button>
              <span className="px-2 font-medium text-[#23372b]">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                disabled={page >= totalPages || isLoading}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e6e3d9] bg-white px-3 py-1.5 font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-50"
              >
                Next
                <ChevronRight aria-hidden="true" size={14} />
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

