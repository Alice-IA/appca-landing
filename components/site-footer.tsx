"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { FOOTER_COPY } from "@/lib/translations";

export function SiteFooter() {
  const { locale } = useLocale();
  const copy = FOOTER_COPY[locale];

  return (
    <footer className="w-full border-t border-[#18181f]/8 bg-[#fbf4f6] px-5 py-6 sm:px-8">
      <p className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[12.5px] leading-relaxed text-[#17171d]/65">
        <span className="inline-flex items-center gap-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/appca-symbol.svg"
            alt=""
            aria-hidden="true"
            className="h-[12px] w-auto shrink-0"
          />
          <span>{copy.copyright}</span>
        </span>
        <span aria-hidden="true" className="text-[#17171d]/30">
          |
        </span>
        <Link
          href="/terminos"
          className="rounded-[3px] font-medium text-[#17171d]/80 underline-offset-4 transition-colors duration-150 hover:text-[#c84b28] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94f26]/40"
        >
          {copy.termsLabel}
        </Link>
      </p>
    </footer>
  );
}
