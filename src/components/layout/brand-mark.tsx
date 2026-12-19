import Link from "next/link";
import { HandHeart } from "lucide-react";

export default function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-2.5"
      aria-label="HathBodol home"
    >
      <span
        className={`grid size-10 place-items-center rounded-2xl shadow-sm ${
          inverse ? "bg-white/10 text-white" : "bg-primary text-primary-foreground"
        }`}
      >
        <HandHeart aria-hidden="true" size={22} strokeWidth={2.2} />
      </span>
      <span
        className={`text-[1.28rem] font-bold tracking-[-0.06em] ${
          inverse ? "text-white" : "text-foreground"
        }`}
      >
        Hath<span className={inverse ? "text-[#e7b08e]" : "text-primary"}>Bodol</span>
      </span>
    </Link>
  );
}
