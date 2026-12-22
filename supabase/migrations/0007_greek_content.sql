-- Greek (EL) versions of every piece of site text stored in the database,
-- shown when a visitor switches the site to Greek. Each one starts as a copy
-- of the English text, so nothing is blank; edit them in /admin. If a Greek
-- field is ever left empty, the site shows the English text instead.
--
-- Safe to run more than once: columns are added only if missing and only
-- empty Greek fields are filled, so translations made in /admin are kept.

alter table smash_eat.categories
  add column if not exists name_el text;

alter table smash_eat.menu_items
  add column if not exists name_el text,
  add column if not exists description_el text,
  add column if not exists allergen_notes_el text;

alter table smash_eat.business_info
  add column if not exists address_line_el text;

alter table smash_eat.hours_overrides
  add column if not exists note_el text;

alter table smash_eat.gallery_images
  add column if not exists alt_text_el text;

-- Category names already had Greek in the site code; keep those, copy the rest.
update smash_eat.categories
set name_el = case
  when slug = 'fried-chicken' and name = 'Fried Chicken' then 'Τηγανητό Κοτόπουλο'
  when slug = 'fries' and name = 'Fries' then 'Πατάτες'
  else name
end
where name_el is null or name_el = '';

update smash_eat.menu_items
set
  name_el = coalesce(nullif(name_el, ''), name),
  description_el = coalesce(nullif(description_el, ''), description),
  allergen_notes_el = coalesce(nullif(allergen_notes_el, ''), allergen_notes);

update smash_eat.business_info
set address_line_el = coalesce(nullif(address_line_el, ''), address_line);

update smash_eat.hours_overrides
set note_el = coalesce(nullif(note_el, ''), note);

update smash_eat.gallery_images
set alt_text_el = coalesce(nullif(alt_text_el, ''), alt_text);
