"use client";

/* eslint-disable @next/next/no-img-element */
import { Check, UtensilsCrossed } from "lucide-react";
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
          Desktop: three stretched columns sharing subgrid rows
          (header / title / body / bottom box) so both story cards line
          up row-by-row no matter how long each text is — EN or EL.
          The body row absorbs the length difference, keeping the
          bullets/stats boxes on the same baseline. Mobile stacks.
        */}
        <div
          data-reveal-group
          className="mt-12 grid items-stretch gap-6 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-y-5"
        >
          <article
            data-reveal
            className="flex h-full flex-col rounded-2xl border border-line bg-white p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-headline text-6xl leading-none text-flame">01</span>
              <span className="pt-2 text-right font-label text-xs font-bold tracking-[0.08em] text-char-soft uppercase">
                {story.smash.overlayLabel}
              </span>
            </div>
            <h3 className="mt-5 font-headline text-4xl leading-none tracking-[0.02em] text-char lg:mt-0">
              {story.smash.title}
            </h3>
            <p className="mt-4 leading-relaxed text-char-soft lg:mt-0">{story.smash.body}</p>
            <ul className="mt-6 grid content-center gap-3 rounded-xl bg-toast/70 p-4 lg:mt-0">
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

          <div data-reveal className="grid h-full grid-cols-2 gap-6 lg:row-span-4 lg:grid-cols-1 lg:grid-rows-2">
            {photos.map((photo) => (
              <figure
                key={photo.src}
                className="group relative aspect-[4/5] min-h-0 overflow-hidden rounded-2xl bg-toast sm:aspect-[390/256] lg:aspect-auto lg:h-full"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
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
            className="flex h-full flex-col rounded-2xl bg-char p-8 text-cream shadow-float lg:row-span-4 lg:grid lg:grid-rows-subgrid"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-headline text-6xl leading-none text-flame">02</span>
              <span className="pt-2 text-right font-label text-xs font-bold tracking-[0.08em] text-cream/50 uppercase">
                {story.table.overlayLabel}
              </span>
            </div>
            <h3 className="mt-5 font-headline text-4xl leading-none tracking-[0.02em] lg:mt-0">
              {story.table.title}
            </h3>
            <p className="mt-4 leading-relaxed text-cream/75 lg:mt-0">{story.table.body}</p>
            <dl className="mt-6 grid grid-cols-3 content-center gap-2 rounded-xl bg-white/5 p-4 text-center lg:mt-0">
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
