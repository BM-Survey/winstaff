import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/site";

type Props = { tone?: "light" | "dark" };

export function Logo({ tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <Link href="/" className="inline-flex items-center" aria-label={`${company.name} home`}>
      {/* The purple wordmark loses contrast on the dark footer, so it uses a white cut */}
      <Image
        src={dark ? "/logo-wordmark-white.png" : "/logo-wordmark.png"}
        alt={company.name}
        width={720}
        height={184}
        className={dark ? "h-10 w-auto" : "h-8 w-auto"}
        priority={!dark}
      />
    </Link>
  );
}
