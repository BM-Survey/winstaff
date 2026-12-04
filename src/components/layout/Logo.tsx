import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/site";

type Props = { tone?: "light" | "dark" };

export function Logo({ tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${company.name} home`}>
      <span
        className={`grid size-10 place-items-center rounded-xl bg-white ${
          dark ? "" : "ring-1 ring-line"
        }`}
      >
        <Image src="/logo-mark.png" alt="" width={256} height={256} className="size-7" priority />
      </span>
      <span className="leading-none">
        <span className={`block text-lg font-extrabold tracking-tight ${dark ? "text-white" : "text-primary"}`}>
          {company.name}
        </span>
        <span
          className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-white/60" : "text-muted"
          }`}
        >
          {company.tagline}
        </span>
      </span>
    </Link>
  );
}
