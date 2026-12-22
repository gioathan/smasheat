"use client";

/* eslint-disable @next/next/no-img-element */
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { brand } from "@/content/story";
import { localized, localizeHours } from "@/content/translations";
import { LanguageToggle, useLanguage } from "./LanguageProvider";
import { formatPhoneDisplay, formatPhoneHref } from "@/lib/utils";
import type { BusinessInfo } from "@/lib/data/business-info";
import type { DateWindows, WeeklyWindows } from "@/lib/open-status";
import { MobileMenu } from "./MobileMenu";
import { StatusPill } from "./StatusPill";

export function Header({
  businessInfo,
  weekly,
  overrides,
  hoursSummary,
}: {
  businessInfo: BusinessInfo | null;
  weekly: WeeklyWindows;
  overrides: DateWindows;
  hoursSummary: string;
}) {
  const { lang, t } = useLanguage();
  const address = businessInfo
    ? localized(lang, businessInfo.address_line, businessInfo.address_line_el)
    : "";
  return (
    <header
      id="site-header"
      className="fixed inset-x-0 top-0 z-40 transition-transform duration-500 data-[hidden]:-translate-y-[calc(100%+1.5rem)]"
    >
      {/* Desktop: floating dark bar */}
      <div className="mx-auto mt-4 hidden h-20 max-w-[1232px] items-center justify-between gap-4 rounded-2xl bg-char/95 px-6 text-cream shadow-float backdrop-blur-md lg:mx-6 lg:flex xl:mx-auto">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label={t.ui.backToTopAria}>
          <img src="/images/logo.avif" alt="" width={40} height={40} className="size-10 rounded-full" />
          <span className="grid leading-none">
            <span className="font-headline text-[1.7rem] tracking-[0.04em]">{brand.name}</span>
            {/* Hidden on narrower desktops so the nav and buttons keep room. */}
            <span className="hidden font-label text-[0.65rem] font-bold tracking-[0.12em] whitespace-nowrap text-flame uppercase xl:block">
              {t.brand.eyebrow}
            </span>
          </span>
        </a>

        <nav aria-label={t.ui.primaryNav}>
          <ul className="flex items-center gap-1">
            {t.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  data-section-link
                  className="rounded-lg px-3 py-2 font-label text-sm font-bold tracking-[0.08em] whitespace-nowrap text-cream/80 uppercase xl:px-4 transition-colors hover:text-cream aria-[current]:bg-flame aria-[current]:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/*
          No open/closed pill here: the bar is capped at 1232px and there is
          no room for it beside the phone, toggle and order button (it
          overlapped them). Open/closed shows in the mobile header, the
          Visit section and the footer.
        */}
        <div className="flex shrink-0 items-center gap-3">
          {businessInfo && (
            <a
              href={formatPhoneHref(businessInfo.phone)}
              className="hidden items-center gap-2 rounded-lg border border-white/15 px-3 py-2 font-label text-sm font-bold tracking-[0.04em] whitespace-nowrap transition-colors hover:border-flame hover:text-flame xl:flex"
            >
              <Phone className="size-4" />
              {formatPhoneDisplay(businessInfo.phone)}
            </a>
          )}
          <LanguageToggle tone="dark" />
          <button
            type="button"
            data-order-trigger
            className="flex h-10 items-center gap-2 rounded-lg bg-flame px-4 font-label text-sm font-bold tracking-[0.06em] whitespace-nowrap text-white uppercase shadow-[0_4px_0_rgb(0_0_0/0.35)] transition active:translate-y-0.5 active:shadow-none"
          >
            {t.ui.orderNow} <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Mobile: light two-row header */}
      <div className="border-b border-line bg-cream/90 backdrop-blur-md lg:hidden">
        <div className="flex h-18 items-center justify-between gap-2 px-4">
          <a href="#top" className="flex min-w-0 items-center gap-2 min-[360px]:gap-3" aria-label={t.ui.backToTopAria}>
            <img src="/images/logo.avif" alt="" width={40} height={40} className="size-10 rounded-full" />
            <span className="font-headline text-[1.7rem] leading-none tracking-[0.04em] text-char">
              {brand.name}
            </span>
            {/* No room for the badge beside the toggle on the narrowest phones. */}
            <span className="hidden rounded bg-flame px-1.5 py-0.5 font-label text-[0.6rem] font-bold tracking-[0.1em] text-white uppercase min-[360px]:inline">
              {t.ui.patras}
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-2">
            <LanguageToggle tone="light" />
            <MobileMenu
              links={t.nav}
              footnote={`${address} · ${localizeHours(hoursSummary, lang)}`}
              phone={businessInfo?.phone ?? null}
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 px-4 pb-2.5">
          {businessInfo && (
            <span className="inline-flex min-w-0 items-center gap-1.5 truncate rounded-full bg-char px-3 py-1.5 font-label text-xs font-bold tracking-[0.04em] text-cream">
              <MapPin className="size-3.5 shrink-0 text-flame" />
              <span className="truncate">{address}</span>
            </span>
          )}
          <StatusPill weekly={weekly} overrides={overrides} fallback={hoursSummary} className="shrink-0" />
        </div>
      </div>
    </header>
  );
}
