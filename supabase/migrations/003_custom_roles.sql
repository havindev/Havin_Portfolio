-- Run in Supabase SQL Editor before saving custom roles in admin.
-- NULL preserves the existing Designer / Developer content until first save.
alter table public.profile add column if not exists job_roles jsonb;
alter table public.profile drop constraint if exists profile_job_roles_array;
alter table public.profile add constraint profile_job_roles_array
  check (job_roles is null or (jsonb_typeof(job_roles) = 'array' and jsonb_array_length(job_roles) > 0));
