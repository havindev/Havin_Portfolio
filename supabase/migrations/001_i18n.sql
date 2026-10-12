-- Adds English (_en) columns for the VI/EN language toggle.
-- Only needed if you already ran the original supabase/schema.sql before
-- i18n support was added. Safe to run multiple times.

alter table profile add column if not exists headline_en text not null default '';
alter table profile add column if not exists tagline_designer_en text not null default '';
alter table profile add column if not exists tagline_developer_en text not null default '';
alter table profile add column if not exists summary_designer_en text not null default '';
alter table profile add column if not exists summary_developer_en text not null default '';
alter table profile add column if not exists location_en text not null default '';

alter table skills add column if not exists name_en text not null default '';

alter table experiences add column if not exists title_en text not null default '';
alter table experiences add column if not exists bullets_en jsonb not null default '[]';

alter table projects add column if not exists subtitle_en text not null default '';
alter table projects add column if not exists description_en text not null default '';

alter table education add column if not exists degree_en text not null default '';
alter table education add column if not exists note_en text not null default '';
