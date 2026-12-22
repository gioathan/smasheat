"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, UtensilsCrossed } from "lucide-react";
import { localized } from "@/content/translations";
import { useLanguage } from "./LanguageProvider";
import type { GalleryImage } from "@/lib/data/gallery";
import { formatRating, type GoogleListing } from "@/lib/data/google-listing";
import { SectionHeading } from "./SectionHeading";

// Shown until the admin uploads photos; uploads fill these slots in order.
const FALLBACK_PHOTOS = [
  { src: "/images/burger-bite.jpg", caption: "Cheezzzy, mid-bite" },
  { src: "/images/truffle-fries.jpg", caption: "Truffle fries" },
];

export function OurStory({
  google,
  images,
}: {
  google: GoogleListing;
  images: (GalleryImage & { url: string })[];
}) {
  const { lang, t } = useLanguage();
  const story = t.story;
  // An uploaded photo only gets a caption if the admin gave it alt text.
  const photos = FALLBACK_PHOTOS.map((fallback, i) => {
    const uploaded = images[i];
    return uploaded
      ? { src: uploaded.url, caption: localized(lang, uploaded.alt_text, uploaded.alt_text_el) ?? "" }
      : { ...fallback, caption: t.ui.photoCaptions[i] ?? fallback.caption };
  });

  const rating = google.rating != null ? formatRating(google.rating) : null;

  // The ghost-kitchen story is long: it starts clamped with a "Read more".
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    // Fires once on observe and again on resize, language or font change.
    const observer = new ResizeObserver(() => {
      setOverflows(body.scrollHeight > body.clientHeight + 1);
    });
    observer.observe(body);
    return () => observer.disconnect();
  }, []);

  const stats = [
    rating && { value: `${rating}★`, label: t.ui.googleScore, accent: true },
    { value: "6", label: t.ui.nightsAWeek, accent: false },
    { value: "9", label: t.ui.houseDips, accent: true },
  ].filter(Boolean) as { value: string; label: string; accent: boolean }[];

  return (
    <section id="story" aria-labelledby="story-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="story-title" copy={t.sectionCopy.story} />
          <p
            data-reveal
            className="inline-flex items-center gap-2 rounded-full bg-flame-soft/60 px-4 py-2 font-label text-xs font-bold tracking-[0.06em] text-char uppercase"
          >
            <UtensilsCrossed className="size-4 text-flame" />
            {t.brand.serviceTypes}
          </p>
        </div>

        {/*
          Desktop: three columns whose height is set by The Smash card alone.
          The photos and the ghost-kitchen card fill that height without
          adding to it (h-0 + min-h-full), so nothing stretches into empty
          space; the ghost-kitchen text shows what fits, fading out above a
          "Read more". Expanded, that card sets the height instead and The
          Smash keeps its own. Mobile stacks, with the text clamped to 8 lines.
        */}
        <div data-reveal-group className="mt-12 grid gap-6 lg:grid-cols-3">
          <article
            data-reveal
            className={`flex flex-col rounded-2xl border border-line bg-white p-8 ${
              expanded ? "lg:self-start" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-headline text-6xl leading-none text-flame">01</span>
              <span className="pt-2 text-right font-label text-xs font-bold tracking-[0.08em] text-char-soft uppercase">
                {story.smash.overlayLabel}
              </span>
            </div>
            <h3 className="mt-5 font-headline text-4xl leading-none tracking-[0.02em] text-char">
              {story.smash.title}
            </h3>
            <p className="mt-4 flex-1 leading-relaxed text-char-soft">{story.smash.body}</p>
            <ul className="mt-6 grid gap-3 rounded-xl bg-toast/70 p-4">
              {story.smash.bullets.map((bullet) => (
                <li key={bullet.label} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-flame" strokeWidth={3} />
                  <span>
                    <strong className="block font-label text-sm font-bold tracking-[0.06em] text-char uppercase">
                      {bullet.label}
                    </strong>
                    <span className="text-sm text-char-soft">{bullet.sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <div
            data-reveal
            className="grid grid-cols-2 gap-6 lg:h-0 lg:min-h-full lg:grid-cols-1 lg:grid-rows-2"
          >
            {photos.map((photo) => (
              <figure
                key={photo.src}
                className="group relative aspect-[4/5] min-h-0 overflow-hidden rounded-2xl bg-toast sm:aspect-[390/256] lg:aspect-auto lg:h-full"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(min-width: 1280px) 378px, (min-width: 1024px) 30vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {photo.caption && (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-char/80 to-transparent px-4 pt-10 pb-3 font-label text-xs font-bold tracking-[0.06em] text-white uppercase sm:text-sm">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          <article
            data-reveal
            className={`flex flex-col rounded-2xl bg-char p-8 text-cream shadow-float ${
              expanded ? "" : "lg:h-0 lg:min-h-full"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-headline text-6xl leading-none text-flame">02</span>
              <span className="pt-2 text-right font-label text-xs font-bold tracking-[0.08em] text-cream/50 uppercase">
                {story.table.overlayLabel}
              </span>
            </div>
            <h3 className="mt-5 font-headline text-4xl leading-none tracking-[0.02em]">
              {story.table.title}
            </h3>
            <div className="mt-4 flex min-h-0 flex-1 flex-col">
              <p
                ref={bodyRef}
                id="story-ghost-kitchen"
                className={`leading-relaxed text-cream/75 ${
                  expanded
                    ? ""
                    : `max-lg:line-clamp-8 lg:min-h-0 lg:flex-1 lg:overflow-hidden ${
                        overflows
                          ? "lg:[mask-image:linear-gradient(to_bottom,black_calc(100%-3.5rem),transparent)]"
                          : ""
                      }`
                }`}
              >
                {story.table.body}
              </p>
              {(overflows || expanded) && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="story-ghost-kitchen"
                  onClick={() => setExpanded((open) => !open)}
                  className="mt-3 inline-flex shrink-0 items-center gap-1 self-start font-label text-xs font-bold tracking-[0.08em] text-flame uppercase hover:text-flame-soft"
                >
                  {expanded ? t.ui.readLess : t.ui.readMore}
                  <ChevronDown
                    className={`size-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
                  />
                </button>
              )}
            </div>
            <dl className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-white/5 p-4 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd
                    className={`font-headline text-3xl leading-none ${stat.accent ? "text-flame" : "text-cream"}`}
                  >
                    {stat.value}
                  </dd>
                  <dd className="mt-1.5 font-label text-[0.65rem] font-bold tracking-[0.06em] text-cream/60 uppercase">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
