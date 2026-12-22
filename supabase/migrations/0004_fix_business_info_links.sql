-- 0003 originally seeded business_info with placeholder Google Maps/review/
-- Wolt/e-food links; this fills in the real deep links from the reference site.
--
-- Safe to run more than once: a link is only filled in where it is still
-- empty, so links edited in /admin are never overwritten.

update smash_eat.business_info
set
  google_maps_url = coalesce(nullif(google_maps_url, ''), 'https://www.google.com/maps/dir/?api=1&destination=Smasheat%20Notara%2060%20Patra%2026442'),
  google_review_url = coalesce(nullif(google_review_url, ''), 'https://www.google.com/maps/search/?api=1&query=Smasheat%20Notara%2060%20Patra'),
  wolt_url = coalesce(nullif(wolt_url, ''), 'https://wolt.com/en/grc/patra/restaurant/smasheat-patra'),
  efood_url = coalesce(nullif(efood_url, ''), 'https://www.e-food.gr/delivery/patra/smasheat-burgers-7823593')
where id = 1;
