-- Adds per-role content: Developer-specific CV/subtitle/description fallbacks,
-- and converts experiences.bullets from string[] to [{text, text_en, roles}].
-- Only needed if you already ran schema.sql (or 001_i18n.sql) before role-based
-- content was added. Safe to run once; re-running the bullets conversion is a
-- no-op because it only rewrites rows that are still plain strings.

alter table profile add column if not exists cv_url_dev text not null default '';
alter table profile add column if not exists cv_url_dev_en text not null default '';

alter table experiences add column if not exists title_en text not null default '';

alter table projects add column if not exists subtitle_dev text not null default '';
alter table projects add column if not exists subtitle_dev_en text not null default '';
alter table projects add column if not exists description_dev text not null default '';
alter table projects add column if not exists description_dev_en text not null default '';

-- Convert existing bullets (string[]) into the new shape (object[]), tagging
-- every converted bullet with both roles so nothing silently disappears.
-- Skips rows that are already in object form (idempotent).
update experiences
set bullets = (
  select jsonb_agg(jsonb_build_object('text', elem, 'text_en', '', 'roles', jsonb_build_array('design', 'dev')))
  from jsonb_array_elements_text(bullets) as elem
)
where jsonb_typeof(bullets) = 'array'
  and (bullets = '[]'::jsonb or jsonb_typeof(bullets -> 0) = 'string');
