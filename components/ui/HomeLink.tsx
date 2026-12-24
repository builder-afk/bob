"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * A link to the home page, for the logo and "back to home". Most pages have one on the first screen,
 * so it loads the home page ahead when it is pointed at or touched, not as soon as it is seen.
 */
export default function HomeLink(props: Omit<ComponentProps<typeof Link>, "href" | "prefetch" | "onPointerEnter">) {
  const router = useRouter();
  return <Link {...props} href="/" prefetch={false} onPointerEnter={() => router.prefetch("/")} />;
}
