"use client";

import { ArrowRight } from "lucide-react";
import { toast } from "@/components/ui/toast";

export default function NewsletterSignupButton() {
  return (
    <button
      type="button"
      aria-label="Subscribe to newsletter"
      onClick={() =>
        toast.add({
          title: "Newsletter coming soon",
          description: "Newsletter sign-up is a preview and is not connected yet.",
          type: "info",
        })
      }
      className="grid size-10 shrink-0 place-items-center rounded-full bg-[#d8875e] text-white transition hover:bg-[#c97650]"
    >
      <ArrowRight aria-hidden="true" size={17} />
    </button>
  );
}
