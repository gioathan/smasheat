-- The stored Google rating fallback was stale (4.8 from 23 reviews).
-- Actual Google listing as of 2026-12-22: 4.6 stars, 49 reviews.
-- The live Places API values still take precedence when available.
-- Safe to run more than once.

update smash_eat.business_info
set google_rating = 4.6,
    google_review_count = 49
where id = 1;
