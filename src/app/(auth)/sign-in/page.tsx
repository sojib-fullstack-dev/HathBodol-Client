"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Heart, ShieldCheck, Sparkles } from "lucide-react";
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

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      const { error } = await authClient.signIn.email({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        rememberMe: formData.get("remember") === "on",
      });

      if (error) {
        toast.add({
          title: "Sign in failed",
          description: error.message ?? "Check your email and password.",
          type: "error",
        });
        return;
      }

      toast.add({ title: "Welcome back", description: "You are signed in.", type: "success" });
      router.replace(getAuthReturnPath());
      router.refresh();
    } catch (error) {
      toast.add({
        title: "Sign in failed",
        description: error instanceof Error ? error.message : "Unable to sign in right now.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${getAuthReturnPath()}`,
        errorCallbackURL: `${window.location.origin}${getAuthRoute("/sign-in")}`,
      });

      if (error) {
        toast.add({
          title: "Google sign-in failed",
          description: error.message ?? "Please try again.",
          type: "error",
        });
      }
    } catch (error) {
      toast.add({
        title: "Google sign-in failed",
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
              Find a little joy in
              <span className="font-serif font-medium italic text-[#ffc17f]"> second chances.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-white/80">
              Shop pre-loved pieces from your community, or give something you love a new home.
              Every good find has a story.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white/90 backdrop-blur-sm">
                <Heart aria-hidden="true" size={15} className="text-[#ffc17f]" />
                Thoughtful finds
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white/90 backdrop-blur-sm">
                <ShieldCheck aria-hidden="true" size={15} className="text-[#d6f0bb]" />
                Community first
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
              New to HathBodol?{" "}
              <Link
                href="/sign-up"
                onClick={(event) => {
                  event.preventDefault();
                  router.push(getAuthRoute("/sign-up"));
                }}
                className="font-semibold text-primary transition hover:text-[#a95132]"
              >
                Join free
              </Link>
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-10">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#a35f42]">WELCOME BACK</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
                Sign in to find your next good thing.
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                Pick up where you left off and discover pre-loved finds in your community.
              </p>
            </div>

            <form onSubmit={handleSignIn} className="mt-8 space-y-5">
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

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="password" className="text-sm font-medium text-foreground">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      toast.add({
                        title: "Coming soon",
                        description: "Password recovery is not available yet.",
                        type: "info",
                      })
                    }
                    className="text-xs font-semibold text-primary transition hover:text-[#a95132] sm:text-sm"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="h-12 w-full rounded-xl border border-border bg-white py-3 pl-4 pr-12 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((isVisible) => !isVisible)}
                    className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-muted-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
                  </button>
                </div>
              </div>

              <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-muted-foreground">
                <input
                  name="remember"
                  type="checkbox"
                  className="size-4 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                Remember me
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {isSubmitting ? "Signing in..." : "Sign In"} <ArrowRight aria-hidden="true" size={17} />
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium text-muted-foreground">OR CONTINUE WITH</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleGoogleSignIn}
              className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-white px-5 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/30 hover:bg-[#fcfbf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <GoogleIcon />
              {isSubmitting ? "Connecting to Google..." : "Continue with Google"}
            </button>

            <p className="mt-7 text-center text-sm text-muted-foreground">
              New to HathBodol?{" "}
              <Link
                href="/sign-up"
                onClick={(event) => {
                  event.preventDefault();
                  router.push(getAuthRoute("/sign-up"));
                }}
                className="font-semibold text-primary transition hover:underline"
              >
                Create an account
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
