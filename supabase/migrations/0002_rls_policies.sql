-- Safe to run more than once: each policy is created only if missing.
--
-- Public (anon) can read published content; only the authenticated
-- admin user (single account, created manually, no public sign-up) can write.

alter table smash_eat.categories enable row level security;
alter table smash_eat.menu_items enable row level security;
alter table smash_eat.business_info enable row level security;
alter table smash_eat.business_hours enable row level security;
alter table smash_eat.hours_overrides enable row level security;
alter table smash_eat.gallery_images enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'categories' and policyname = 'public read categories') then
    create policy "public read categories" on smash_eat.categories for select using (true);
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'categories' and policyname = 'admin write categories') then
    create policy "admin write categories" on smash_eat.categories for all
      using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'menu_items' and policyname = 'public read menu_items') then
    create policy "public read menu_items" on smash_eat.menu_items for select using (true);
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'menu_items' and policyname = 'admin write menu_items') then
    create policy "admin write menu_items" on smash_eat.menu_items for all
      using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'business_info' and policyname = 'public read business_info') then
    create policy "public read business_info" on smash_eat.business_info for select using (true);
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'business_info' and policyname = 'admin write business_info') then
    create policy "admin write business_info" on smash_eat.business_info for all
      using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'business_hours' and policyname = 'public read business_hours') then
    create policy "public read business_hours" on smash_eat.business_hours for select using (true);
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'business_hours' and policyname = 'admin write business_hours') then
    create policy "admin write business_hours" on smash_eat.business_hours for all
      using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'hours_overrides' and policyname = 'public read hours_overrides') then
    create policy "public read hours_overrides" on smash_eat.hours_overrides for select using (true);
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'hours_overrides' and policyname = 'admin write hours_overrides') then
    create policy "admin write hours_overrides" on smash_eat.hours_overrides for all
      using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'gallery_images' and policyname = 'public read gallery_images') then
    create policy "public read gallery_images" on smash_eat.gallery_images for select using (true);
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'smash_eat' and tablename = 'gallery_images' and policyname = 'admin write gallery_images') then
    create policy "admin write gallery_images" on smash_eat.gallery_images for all
      using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

-- ── Storage buckets ──────────────────────────────────────
-- (storage.objects/buckets always live in the 'storage' schema regardless
-- of the app's own schema, so these are unaffected by the smash_eat move.)
insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'public read menu-images') then
    create policy "public read menu-images" on storage.objects for select
      using (bucket_id = 'menu-images');
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'admin write menu-images') then
    create policy "admin write menu-images" on storage.objects for all
      using (bucket_id = 'menu-images' and auth.role() = 'authenticated')
      with check (bucket_id = 'menu-images' and auth.role() = 'authenticated');
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'public read gallery') then
    create policy "public read gallery" on storage.objects for select
      using (bucket_id = 'gallery');
  end if;
end $$;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'admin write gallery') then
    create policy "admin write gallery" on storage.objects for all
      using (bucket_id = 'gallery' and auth.role() = 'authenticated')
      with check (bucket_id = 'gallery' and auth.role() = 'authenticated');
  end if;
end $$;
