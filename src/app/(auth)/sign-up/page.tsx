"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";
import BrandMark from "@/components/layout/brand-mark";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { getAuthReturnPath, getAuthRoute } from "@/lib/auth-return-path";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94a11.05 11.05 0 0 1-4.8 7.24l7.73 6C44.38 38.05 46.98 31.95 46.98 24.55Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59a14.4 14.4 0 0 1-.75-4.59c0-1.6.27-3.14.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.9-5.74l-7.73-6c-2.14 1.44-4.88 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  );
}

export default function SignUpPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<"buyer" | "seller">("buyer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      toast.add({
        title: "Passwords do not match",
        description: "Please enter the same password in both fields.",
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await authClient.signUp.email({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password,
        accountType,
        businessName:
          accountType === "seller"
            ? String(formData.get("businessName") ?? "").trim()
            : "",
        businessDescription:
          accountType === "seller"
            ? String(formData.get("businessDescription") ?? "").trim()
            : "",
        phone:
          accountType === "seller"
            ? String(formData.get("phone") ?? "").trim()
            : "",
        address:
          accountType === "seller"
            ? String(formData.get("address") ?? "").trim()
            : "",
      });

      if (error) {
        toast.add({
          title: "Sign up failed",
          description: error.message ?? "Unable to create your account.",
          type: "error",
        });
        return;
      }

      toast.add({ title: "Account created", description: "Welcome to HathBodol.", type: "success" });
      router.replace(getAuthReturnPath());
      router.refresh();
    } catch (error) {
      toast.add({
        title: "Sign up failed",
        description: error instanceof Error ? error.message : "Unable to create your account right now.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${getAuthReturnPath()}`,
        errorCallbackURL: `${window.location.origin}${getAuthRoute("/sign-up")}`,
        additionalData: { accountType },
      });

      if (error) {
        toast.add({
          title: "Google sign-up failed",
          description: error.message ?? "Please try again.",
          type: "error",
        });
      }
    } catch (error) {
      toast.add({
        title: "Google sign-up failed",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f7f2]">
      <div className="mx-auto min-h-screen max-w-[1600px] lg:grid lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="relative hidden min-h-screen overflow-hidden bg-[#173b2d] lg:flex lg:flex-col lg:justify-start lg:p-10 xl:p-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,42,29,0.55)_0%,rgba(15,42,29,0.42)_38%,rgba(15,42,29,0.95)_100%)]"
          />
          <div aria-hidden="true" className="absolute -right-24 top-1/4 size-72 rounded-full bg-[#f3a75c]/20 blur-3xl" />

          <div className="relative z-10">
            <BrandMark inverse />
          </div>
          <div className="relative z-10 mt-14 max-w-xl xl:mt-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#ffe0b6] backdrop-blur-sm">
              <Sparkles aria-hidden="true" size={15} />
              GOOD THINGS, SHARED
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.055em] text-white xl:text-5xl">
              Your next good thing is
              <span className="font-serif font-medium italic text-[#ffc17f]"> just around the corner.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-white/80">
              Join a community where useful things find new homes and every thoughtful choice
              goes a little further.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white/90 backdrop-blur-sm">
                <Heart aria-hidden="true" size={15} className="text-[#ffc17f]" />
                Find something to love
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white/90 backdrop-blur-sm">
                <ShieldCheck aria-hidden="true" size={15} className="text-[#d6f0bb]" />
                Shop your community
              </span>
            </div>
          </div>
        </aside>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-8 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between">
            <div className="lg:hidden">
              <BrandMark />
            </div>
            <p className="ml-auto text-sm text-muted-foreground">
              Already a member?{" "}
              <Link
                href="/sign-in"
                onClick={(event) => {
                  event.preventDefault();
                  router.push(getAuthRoute("/sign-in"));
                }}
                className="font-semibold text-primary transition hover:text-[#a95132]"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center py-8">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#a35f42]">JOIN THE COMMUNITY</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
                Create your HathBodol account.
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                Buy pre-loved finds or pass along something you no longer need.
              </p>
            </div>

            <form onSubmit={handleSignUp} className="mt-7 space-y-4">
              <div>
                <label htmlFor="full-name" className="mb-2 block text-sm font-medium text-foreground">
                  Full name
                </label>
                <input
                  id="full-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-foreground">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create a password"
                      required
                      minLength={8}
                      className="h-12 w-full rounded-xl border border-border bg-white py-3 pl-4 pr-11 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword((isVisible) => !isVisible)}
                      className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-muted-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium text-foreground">
                    Confirm password
                  </label>
                  <div className="relative">
                    <input
                      id="confirm-password"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Enter it again"
                      required
                      minLength={8}
                      className="h-12 w-full rounded-xl border border-border bg-white py-3 pl-4 pr-11 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                    />
                    <button
                      type="button"
                      aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                      aria-pressed={showConfirmPassword}
                      onClick={() => setShowConfirmPassword((isVisible) => !isVisible)}
                      className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-muted-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {showConfirmPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <fieldset>
                <legend className="mb-2.5 text-sm font-medium text-foreground">
                  I want to join as a
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <label className="group relative flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-white p-3.5 shadow-sm transition hover:border-primary/35 has-[:checked]:border-primary has-[:checked]:bg-[#edf4ee] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/10 sm:p-4">
                    <input
                      type="radio"
                      name="accountType"
                      value="buyer"
                      checked={accountType === "buyer"}
                      onChange={() => setAccountType("buyer")}
                      className="peer sr-only"
                    />
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e6ede5] text-primary transition group-has-[:checked]:bg-primary group-has-[:checked]:text-white">
                      <ShoppingBag aria-hidden="true" size={19} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">Buyer</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">Find good things</span>
                    </span>
                    <span className="absolute right-3 top-3 size-4 rounded-full border border-border bg-white transition group-has-[:checked]:border-[5px] group-has-[:checked]:border-primary sm:right-4 sm:top-4" />
                  </label>

                  <label className="group relative flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-white p-3.5 shadow-sm transition hover:border-primary/35 has-[:checked]:border-primary has-[:checked]:bg-[#edf4ee] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/10 sm:p-4">
                    <input
                      type="radio"
                      name="accountType"
                      value="seller"
                      checked={accountType === "seller"}
                      onChange={() => setAccountType("seller")}
                      className="peer sr-only"
                    />
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f4e8dd] text-[#a95132] transition group-has-[:checked]:bg-primary group-has-[:checked]:text-white">
                      <Store aria-hidden="true" size={19} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">Seller</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">Pass it along</span>
                    </span>
                    <span className="absolute right-3 top-3 size-4 rounded-full border border-border bg-white transition group-has-[:checked]:border-[5px] group-has-[:checked]:border-primary sm:right-4 sm:top-4" />
                  </label>
                </div>
              </fieldset>

              {accountType === "seller" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="business-name" className="mb-2 block text-sm font-medium text-foreground">
                      Business name
                    </label>
                    <input
                      id="business-name"
                      name="businessName"
                      type="text"
                      required
                      placeholder="Your shop name"
                      className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="business-description" className="mb-2 block text-sm font-medium text-foreground">
                      Business description
                    </label>
                    <textarea
                      id="business-description"
                      name="businessDescription"
                      rows={3}
                      placeholder="What will you sell?"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="mb-2 block text-sm font-medium text-foreground">
                      Business address
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      placeholder="Shop or pickup address"
                      className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                </div>
              ) : null}

              <div className="flex gap-3 rounded-xl border border-[#e5e9dd] bg-[#f1f4ec] p-3.5 text-xs leading-5 text-[#536353]">
                <ShieldCheck aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-primary" />
                <p>Seller accounts require admin approval before you can publish product listings.</p>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-5 text-muted-foreground">
                <input
                  name="terms"
                  type="checkbox"
                  required
                  className="mt-0.5 size-4 shrink-0 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms" className="font-semibold text-primary transition hover:underline">
                    Terms and Conditions
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {isSubmitting ? "Creating account..." : "Create Account"} <ArrowRight aria-hidden="true" size={17} />
              </button>
            </form>

            <div className="my-5 flex items-center gap-4">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium text-muted-foreground">OR CONTINUE WITH</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleGoogleSignUp}
              className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-white px-5 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/30 hover:bg-[#fcfbf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <GoogleIcon />
              {isSubmitting ? "Connecting to Google..." : "Continue with Google"}
            </button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/sign-in" className="font-semibold text-primary transition hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          <p className="text-center text-xs text-muted-foreground/80">
            A kinder way to find what you need and pass along what you love.
          </p>
        </section>
      </div>
    </main>
  );
}
