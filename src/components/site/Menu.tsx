"use client";

import { ArrowRight, CircleAlert } from "lucide-react";
import { localized } from "@/content/translations";
import { useLanguage } from "./LanguageProvider";
import { formatPrice } from "@/lib/utils";
import type { Category } from "@/lib/data/menu";
import { MenuTabs, type MenuGroup } from "./MenuTabs";
import { SectionHeading } from "./SectionHeading";

export function Menu({ categories }: { categories: Category[] }) {
  const { lang, t } = useLanguage();
  if (categories.length === 0) return null;

  const groups: MenuGroup[] = categories.map((category) => ({
    id: category.slug,
    name: localized(lang, category.name, category.name_el),
    // Only the dips get the name-only chips treatment (with the dips note);
    // a new priceless category renders as regular cards.
    chips:
      category.slug === "dips" &&
      category.menu_items.every((item) => item.price_cents == null),
    items: category.menu_items.map((item) => ({
      id: item.id,
      name: localized(lang, item.name, item.name_el),
      description: localized(lang, item.description, item.description_el),
      price: formatPrice(item.price_cents),
      available: item.is_available,
      allergen: localized(lang, item.allergen_notes, item.allergen_notes_el),
      image: item.image_url,
    })),
  }));

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-toast/50 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-12">
        <MenuTabs
          heading={<SectionHeading id="menu-title" copy={t.sectionCopy.menu} />}
          groups={groups}
          dipsNote={t.dipsNote}
        />
        <MenuFooter />
      </div>
    </section>
  );
}

function MenuFooter() {
  const { t } = useLanguage();
  return (
    <div
      data-reveal
      className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-line bg-white/70 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="flex items-start gap-3 text-sm text-char-soft">
        <CircleAlert className="mt-0.5 size-5 shrink-0 text-flame" />
        <span>
          <strong className="font-semibold text-char">{t.menuCta.heading}</strong> {t.allergenDisclaimer}
        </span>
      </p>
      <button
        type="button"
        data-order-trigger
        className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-char px-4 font-label text-sm font-bold tracking-[0.06em] text-cream uppercase transition hover:bg-char-muted"
      >
        {t.ui.orderNow} <ArrowRight className="size-4" />
      </button>
    </div>
  );
}
