-- Havin Portfolio — Supabase schema
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query).
-- Already ran an earlier version of this file? Run the files in supabase/migrations/ instead
-- (001_i18n.sql, then 002_role_content.sql), which upgrade an existing database in place.

create extension if not exists "pgcrypto";

-- Single-row table holding hero/about/contact content.
-- Every *_en column is optional: leave it blank and the EN toggle falls back to the VI text.
-- *_dev columns are optional: leave them blank and the Unity Developer view falls back to the
-- Game Designer (default) text — only fill them in where the two roles should read differently.
create table if not exists profile (
  id uuid primary key default gen_random_uuid(),
  job_roles jsonb check (job_roles is null or (jsonb_typeof(job_roles) = 'array' and jsonb_array_length(job_roles) > 0)),
  full_name text not null default '',
  headline text not null default '',
  headline_en text not null default '',
  tagline_designer text not null default '',
  tagline_designer_en text not null default '',
  tagline_developer text not null default '',
  tagline_developer_en text not null default '',
  summary_designer text not null default '',
  summary_designer_en text not null default '',
  summary_developer text not null default '',
  summary_developer_en text not null default '',
  email text not null default '',
  phone text not null default '',
  location text not null default '',
  location_en text not null default '',
  cv_url text not null default '', -- CV (PDF) for the Game Designer view
  cv_url_en text not null default '',
  cv_url_dev text not null default '', -- CV (PDF) for the Unity Developer view; blank falls back to cv_url
  cv_url_dev_en text not null default '',
  avatar_url text not null default '',
  stats jsonb not null default '[]', -- [{ "label": "...", "value": "..." }]
  updated_at timestamptz not null default now()
);

create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('design', 'engineering', 'tools')),
  name text not null,
  name_en text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Each experience entry shows only the bullets tagged with the active role.
-- bullets is: [{ "text": "...", "text_en": "...", "roles": ["design","dev"] }, ...]
create table if not exists experiences (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  title_en text not null default '',
  company text not null,
  period text not null,
  bullets jsonb not null default '[]',
  roles text[] not null default '{}', -- subset of {design, dev}; whether the entry shows at all
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null default '', -- Game Designer view
  subtitle_en text not null default '',
  subtitle_dev text not null default '', -- Unity Developer view; blank falls back to subtitle
  subtitle_dev_en text not null default '',
  description text not null default '', -- Game Designer view
  description_en text not null default '',
  description_dev text not null default '', -- Unity Developer view; blank falls back to description
  description_dev_en text not null default '',
  tags text[] not null default '{}', -- genre/tech tags, e.g. {Puzzle, Unity}
  roles text[] not null default '{}', -- subset of {design, dev}; which role view(s) show this project
  image_url text not null default '',
  metric_label text not null default '',
  link_live text not null default '',
  link_details text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists education (
  id uuid primary key default gen_random_uuid(),
  school text not null,
  degree text not null,
  degree_en text not null default '',
  period text not null,
  note text not null default '',
  note_en text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: public can read everything except messages,
-- only an authenticated admin (logged in via Supabase Auth) can write.
alter table profile enable row level security;
alter table skills enable row level security;
alter table experiences enable row level security;
alter table projects enable row level security;
alter table education enable row level security;
alter table messages enable row level security;

create policy "public read profile" on profile for select using (true);
create policy "public read skills" on skills for select using (true);
create policy "public read experiences" on experiences for select using (true);
create policy "public read projects" on projects for select using (true);
create policy "public read education" on education for select using (true);

create policy "auth write profile" on profile for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth write skills" on skills for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth write experiences" on experiences for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth write projects" on projects for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth write education" on education for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Anyone can submit the contact form; only the admin can read messages.
create policy "public insert messages" on messages for insert with check (true);
create policy "auth read messages" on messages for select using (auth.role() = 'authenticated');

-- Seed content from the CV + the real project list (edit freely afterwards via /admin).
insert into profile (
  full_name, headline,
  tagline_designer, tagline_designer_en,
  tagline_developer, tagline_developer_en,
  summary_designer, summary_designer_en,
  summary_developer, summary_developer_en,
  email, phone, location, location_en, avatar_url, stats
)
values (
  'Nguyễn Trần Trung Hiếu',
  'Game Designer × Unity Developer',
  'Game Designer — Mobile Puzzle',
  'Game Designer — Mobile Puzzle',
  'Unity Developer — Gameplay & Tools',
  'Unity Developer — Gameplay & Tools',
  'Game Designer đam mê puzzle mobile, đã đưa 2 game lên Google Play với 10K+ lượt tải. Thế mạnh: xây core loop, cân bằng độ khó bằng dữ liệu, và viết GDD rõ ràng cho đội ngũ triển khai.',
  'Game Designer with a passion for mobile puzzles, having shipped 2 games on Google Play with 10K+ downloads. Strengths: building core loops, data-driven difficulty balancing, and writing clear GDDs for the team to build from.',
  'Unity Developer với tư duy thiết kế game, chuyên xây tool và pipeline tăng tốc sản xuất nội dung — từ AI level generator, ML-Agents balancing đến kiến trúc save-system. Thích giải quyết bài toán kỹ thuật phục vụ trực tiếp gameplay.',
  'Unity Developer with a game-design mindset, focused on building tools and pipelines that speed up content production — from AI level generators and ML-Agents balancing to save-system architecture. Enjoys solving technical problems in direct service of gameplay.',
  'nguyentrantrunghieu16012001@gmail.com',
  '0899160101',
  'Ho Chi Minh City, Vietnam',
  'Ho Chi Minh City, Vietnam',
  '/images/avatar-pixel.png',
  '[{"label":"Games Shipped","value":"2"},{"label":"Downloads","value":"10K+"},{"label":"Levels Designed","value":"500+"},{"label":"Years Experience","value":"1+"}]'
);

insert into skills (category, name, sort_order) values
  ('design', 'Core loop & game mechanic', 0),
  ('design', 'Level design & difficulty curve', 1),
  ('design', 'Game balancing', 2),
  ('design', 'GDD & feature spec', 3),
  ('design', 'Playtest & data analysis', 4),
  ('design', 'Retention, FTUE, monetization', 5),
  ('design', 'Competitor analysis', 6),
  ('engineering', 'Unity & C#', 0),
  ('engineering', 'Java', 1),
  ('engineering', 'JavaScript', 2),
  ('engineering', 'Python', 3),
  ('engineering', 'Git', 4),
  ('tools', 'Figma', 0),
  ('tools', 'Photoshop', 1),
  ('tools', 'Premiere Pro', 2),
  ('tools', 'After Effects', 3);

insert into experiences (title, company, period, bullets, roles, sort_order) values
(
  'Game Designer',
  'BoltOra Studio (Global Merchants Game)',
  '02/2026 – 09/2026',
  '[
    {"text":"Phát hành 2 mobile puzzle game: BoltOra: Unscrew Puzzle (10K+ downloads) và Block Blast: Crystal Garden (500+ levels).","text_en":"Shipped 2 mobile puzzle games: BoltOra: Unscrew Puzzle (10K+ downloads) and Block Blast: Crystal Garden (500+ levels).","roles":["design","dev"]},
    {"text":"Thiết kế core loop, level design, difficulty curve và 4 power-up cho BoltOra.","text_en":"Designed the core loop, level design, difficulty curve, and 4 power-ups for BoltOra.","roles":["design"]},
    {"text":"Viết GDD; thiết kế economy (lives/energy, skin, monetization Ads/IAP).","text_en":"Wrote GDDs; designed the economy (lives/energy, cosmetics, Ads/IAP monetization).","roles":["design"]},
    {"text":"Cân bằng độ khó 500 level Block Blast qua mô phỏng AI đa persona và dữ liệu retention.","text_en":"Balanced 500 Block Blast levels using multi-persona AI simulation and retention data.","roles":["design"]},
    {"text":"Xây pipeline AI tự sinh level (150+ level) và Level Editor tool riêng cho BoltOra.","text_en":"Built an AI-assisted level-generation pipeline (150+ levels) and a custom Level Editor for BoltOra.","roles":["dev"]},
    {"text":"Huấn luyện Unity ML-Agents để cân bằng độ khó Block Blast; pipeline audio procedural (Python).","text_en":"Trained Unity ML-Agents to balance Block Blast difficulty; built a procedural audio pipeline (Python).","roles":["dev"]},
    {"text":"Tích hợp Firebase Analytics, AdMob, playable ads và localization JP/KR.","text_en":"Integrated Firebase Analytics, AdMob, playable ads, and JP/KR localization.","roles":["dev"]}
  ]',
  '{design,dev}',
  0
),
(
  'Game Designer / Unity Developer',
  'Orynthals — Personal Project',
  '07/2026 – nay',
  '[
    {"text":"Phát triển Orynthals — sandbox RPG offline, hiện đang trong giai đoạn sản xuất content.","text_en":"Developing Orynthals — an offline sandbox RPG, currently in the content-production phase.","roles":["design","dev"]},
    {"text":"Thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong và boss fight nhiều phase.","text_en":"Designed the Water/Earth/Wind elemental skill system and multi-phase boss fights.","roles":["design"]},
    {"text":"Cân bằng combat boss qua playtest telemetry; thiết kế dash/i-frame và attack telegraph.","text_en":"Balanced boss combat from playtest telemetry; designed dash/i-frames and attack telegraphs.","roles":["design"]},
    {"text":"Thiết kế economy trang bị, quest/tutorial progression, inventory UX và sound design.","text_en":"Designed the equipment economy, quest/tutorial progression, inventory UX, and sound design.","roles":["design"]},
    {"text":"Thiết kế quest, farming, fishing và vòng lặp gameplay cho sandbox RPG offline.","text_en":"Designed the quest, farming, and fishing systems and the offline sandbox gameplay loop.","roles":["design"]},
    {"text":"Xây kiến trúc GameStateManager, save system 3 slot và data-driven content pipeline.","text_en":"Built the GameStateManager architecture, a 3-slot save system, and a data-driven content pipeline.","roles":["dev"]},
    {"text":"Xây Shop/Crafting engine, boss framework (state machine) và custom A* pathfinding.","text_en":"Built a Shop/Crafting engine, a boss framework (state machine), and custom A* pathfinding.","roles":["dev"]},
    {"text":"Triển khai world persistence, VFX pipeline bằng AI và cutscene Timeline.","text_en":"Implemented world persistence, an AI-generated VFX pipeline, and Timeline-driven cutscenes.","roles":["dev"]}
  ]',
  '{design,dev}',
  1
);

insert into projects (
  title,
  subtitle, subtitle_en, subtitle_dev, subtitle_dev_en,
  description, description_en, description_dev, description_dev_en,
  tags, roles, image_url, metric_label, link_live, sort_order
) values
(
  'BoltOra: Unscrew Puzzle',
  'Game Designer · Google Play', 'Game Designer · Google Play',
  'Unity Developer · Google Play', 'Unity Developer · Google Play',
  'Mobile puzzle game: core loop, level design, difficulty curve trên 150+ level; thiết kế power-up, economy và monetization (Ads/IAP).',
  'Mobile puzzle game: core loop, level design, and difficulty curve across 150+ levels; designed power-ups, economy, and Ads/IAP monetization.',
  'Pipeline AI tự sinh level (JSON → LevelData), Level Editor tuỳ chỉnh, cơ chế vật lý screw/joint; tích hợp Firebase Analytics, AdMob và localization.',
  'AI-assisted level-generation pipeline (JSON → LevelData), a custom Level Editor, and the physics-driven screw/joint mechanics; integrated Firebase Analytics, AdMob, and localization.',
  '{Puzzle,Unity,"AI Tools","Firebase Analytics",Mobile}',
  '{design,dev}',
  '/projects/boltora-icon.png',
  '10K+ downloads',
  'https://play.google.com/store/apps/details?id=com.globalmerchantsgame.boltora',
  0
),
(
  'Block Blast: Crystal Garden',
  'Game Designer · Google Play', 'Game Designer · Google Play',
  'Unity Developer · Google Play', 'Unity Developer · Google Play',
  '500 level cân bằng qua mô phỏng AI đa persona; chủ trì pipeline reskin art "Crystal Garden" (121 asset, 7 giai đoạn).',
  '500 levels balanced using multi-persona AI simulation; led the "Crystal Garden" art-reskin pipeline (121 assets, 7 staged rollouts).',
  'Huấn luyện Unity ML-Agents tự chơi để cân bằng độ khó; pipeline audio procedural (Python); hệ thống combo/collectable và adventure map.',
  'Trained Unity ML-Agents to self-play for difficulty balancing; built a procedural audio pipeline (Python) and the combo/collectable systems and adventure map.',
  '{Puzzle,"ML-Agents","Art Pipeline",Monetization,Mobile}',
  '{design,dev}',
  '/projects/blockblast-icon.png',
  '500+ levels',
  'https://play.google.com/store/apps/details?id=com.globalmerchantsgame.boltora.crystalgarden',
  1
),
(
  'Orynthals',
  'Game Designer · Personal Project (in development)', 'Game Designer · Personal Project (in development)',
  'Unity Developer · Personal Project (in development)', 'Unity Developer · Personal Project (in development)',
  'Sandbox RPG offline: skill nguyên tố, boss fight nhiều phase, economy trang bị, quest/tutorial progression và sound design.',
  'Offline sandbox RPG: elemental skill system, multi-phase boss fights, equipment economy, quest/tutorial progression, and sound design.',
  'Kiến trúc GameStateManager, save system, Shop/Crafting engine, boss framework (state machine), A* pathfinding và VFX pipeline bằng AI.',
  'GameStateManager architecture, a save system, a Shop/Crafting engine, a boss framework (state machine), A* pathfinding, and an AI-generated VFX pipeline.',
  '{RPG,Unity,Sandbox,"A* Pathfinding","Boss Design"}',
  '{design,dev}',
  '/projects/orynthals-icon.png',
  'In development',
  '',
  2
);

insert into education (school, degree, degree_en, period, note, sort_order) values
('RMIT University Vietnam', 'Bachelor of Marketing, Distinction', 'Bachelor of Marketing, Distinction', '2020 – 2023', '', 0),
('VTC Academy', 'Game Developer', 'Game Developer', '2025 – Present', '', 1),
('Aptech Learning', 'Information Technology', 'Information Technology', '2024 – Present', '', 2),
('Arena Multimedia', 'Animation, VFX & 3D Game', 'Animation, VFX & 3D Game', '2026 – Present', '', 3),
('Harold M. Brathwaite S.S.', 'High School, Canada', 'High School, Canada', '2018 – 2020', '', 4);

-- Atomic ordering; existing table RLS still controls who may update.
create or replace function public.reorder_content(content_table text, ordered_ids uuid[])
returns void language plpgsql security invoker set search_path = public as $$
declare affected integer;
begin
  if content_table not in ('education', 'experiences', 'projects', 'skills') then
    raise exception 'Unsupported content table';
  end if;
  if cardinality(ordered_ids) = 0 or cardinality(ordered_ids) <> (select count(distinct id) from unnest(ordered_ids) as ids(id)) then
    raise exception 'Invalid ordering';
  end if;
  execute format('update public.%I as item set sort_order = ordering.position - 1 from unnest($1) with ordinality as ordering(id, position) where item.id = ordering.id', content_table) using ordered_ids;
  get diagnostics affected = row_count;
  if affected <> cardinality(ordered_ids) then
    raise exception 'Unable to update all items';
  end if;
end;
$$;
revoke all on function public.reorder_content(text, uuid[]) from public;
grant execute on function public.reorder_content(text, uuid[]) to authenticated;

-- Public portfolio images / CVs. Writes require the same authenticated access as admin content.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-assets', 'portfolio-assets', true, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "portfolio_assets_insert" on storage.objects;
create policy "portfolio_assets_insert" on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-assets' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Role-specific skills and verified personal contribution fields.
alter table public.skills add column if not exists roles text[] not null default '{design,dev}';
alter table public.projects add column if not exists contributions jsonb not null default '[]';
alter table public.projects add column if not exists team_size integer check (team_size > 0);

-- Extend skill groups while preserving existing records.
alter table public.skills drop constraint if exists skills_category_check;
alter table public.skills add constraint skills_category_check
  check (category in ('design', 'engineering', 'tools', 'workflow', 'soft'));

alter table public.projects add column if not exists cover_url text not null default '';
alter table public.projects add column if not exists video_url text not null default '';
alter table public.projects add column if not exists featured boolean not null default false;
