"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import UserMenu from "./user-menu";
import { authClient } from "@/lib/auth-client";
import BrandMark from "./brand-mark";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Browse listings", href: "/browse" },
  { label: "Categories", href: "/categories" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function SearchForm({ mobile = false }: { mobile?: boolean }) {
  return (
    <form
      action="/browse"
      method="get"
      role="search"
      className={`flex items-center rounded-full border border-border bg-white ${
        mobile ? "w-full" : "w-[220px] xl:w-[250px]"
      }`}
    >
      <label className="sr-only" htmlFor={mobile ? "mobile-search" : "site-search"}>
        Search listings
      </label>
      <input
        id={mobile ? "mobile-search" : "site-search"}
        name="q"
        type="search"
        placeholder="Search good finds..."
        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
      />
      <button
        type="submit"
        aria-label="Search listings"
        className="mr-1.5 grid size-9 shrink-0 place-items-center rounded-full text-primary transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Search aria-hidden="true" size={17} />
      </button>
    </form>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="hidden bg-primary text-primary-foreground sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] font-medium tracking-wide">
          <p>Good things deserve a second home.</p>
          <p className="text-primary-foreground/75">A community marketplace, made with care.</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 sm:px-6">
        <BrandMark />

        <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-5 xl:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium text-muted-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 lg:flex xl:ml-0">
          <SearchForm />
          {session ? (
            <UserMenu
              name={session.user.name}
              image={session.user.image}
              role={session.user.role}
              accountType={session.user.accountType}
            />
          ) : !isPending ? (
            <>
              <Link
                href="/sign-in"
                className="whitespace-nowrap px-2 py-2 text-sm font-semibold text-foreground transition hover:text-primary"
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Join the community <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </>
          ) : null}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="ml-auto grid size-10 place-items-center rounded-full border border-border text-foreground transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-5 pb-6 pt-2 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-border py-3 text-sm font-medium text-foreground transition hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4">
              <SearchForm mobile />
            </div>
            <div className="mt-4">
              {session ? (
                <UserMenu
                  name={session.user.name}
                  image={session.user.image}
                  role={session.user.role}
                  accountType={session.user.accountType}
                  className="w-full"
                />
              ) : !isPending ? (
                <div className="flex gap-3">
                  <Link
                    href="/sign-in"
                    onClick={closeMenu}
                    className="flex-1 rounded-full border border-border px-4 py-2.5 text-center text-sm font-semibold"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={closeMenu}
                    className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                  >
                    Register
                  </Link>
                </div>
              ) : null}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
