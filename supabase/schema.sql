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
  'Game Designer tại BoltOra Studio, đã phát hành 2 mobile puzzle game trên Google Play (10K+ downloads). Thế mạnh: core loop, level design, game balancing và level tooling trên Unity.',
  'Game Designer at BoltOra Studio, shipped 2 mobile puzzle games on Google Play (10K+ downloads). Strengths: core loop, level design, game balancing, and level tooling in Unity.',
  'Unity/C# developer với nền tảng thiết kế game, quen xây level tooling (JSON → LevelData), prototype 2D RPG và Visual Novel theo kiến trúc MVC.',
  'Unity/C# developer with a game design background, experienced building level tooling (JSON → LevelData) and prototyping a 2D RPG and a Visual Novel using an MVC architecture.',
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
    {"text":"Thiết kế core loop, game mechanic, level design, difficulty curve.","text_en":"Designed the core loop, game mechanics, level design, and difficulty curve.","roles":["design"]},
    {"text":"Viết GDD và feature spec.","text_en":"Wrote the GDD and feature specs.","roles":["design"]},
    {"text":"Competitor analysis: mechanic, level, monetization (Ads/IAP).","text_en":"Ran competitor analysis on mechanics, levels, and monetization (Ads/IAP).","roles":["design"]},
    {"text":"Game balancing theo level completion rate và retention.","text_en":"Balanced difficulty against level completion rate and retention data.","roles":["design"]},
    {"text":"Tự xây pipeline AI phân tích hình học plank/screw/slot, tự sinh blueprint JSON → LevelData cho 150+ level.","text_en":"Built an AI-assisted pipeline analyzing plank/screw/slot geometry, auto-generating JSON → LevelData blueprints for 150+ levels.","roles":["dev"]},
    {"text":"Làm việc trực tiếp trong Unity project của studio để tích hợp level và hỗ trợ debug gameplay.","text_en":"Worked directly in the studio''s Unity project to integrate levels and help debug gameplay.","roles":["dev"]}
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
    {"text":"Thiết kế quest, farming, fishing và vòng lặp gameplay cho sandbox RPG offline.","text_en":"Designed the quest, farming, and fishing systems and the offline sandbox gameplay loop.","roles":["design"]},
    {"text":"Xây dựng kiến trúc GameStateManager, save system 3 slot (atomic write, migration) và data-driven content pipeline trên Unity.","text_en":"Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), and a data-driven content pipeline in Unity.","roles":["dev"]},
    {"text":"Triển khai world persistence (chest/pickup/boss/resource node) và scene flow service.","text_en":"Implemented world persistence (chests, pickups, bosses, resource nodes) and the scene flow service.","roles":["dev"]}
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
  'Mobile puzzle game: thiết kế core loop, level design và difficulty curve, phân tích dữ liệu hình học (plank/screw/slot) trên 150+ level để cân bằng độ khó theo completion rate.',
  'Mobile puzzle game: designed the core loop, level design, and difficulty curve, analyzing plank/screw/slot geometry data across 150+ levels to balance difficulty from completion-rate data.',
  'Tự xây pipeline AI phân tích hình học plank/screw/slot và tự sinh blueprint cho 150+ level (JSON → LevelData) trên Unity, thay vì tạo level thủ công.',
  'Built an AI-assisted pipeline that analyzes plank/screw/slot geometry and auto-generates blueprints for 150+ levels (JSON → LevelData) in Unity, replacing manual level creation.',
  '{Puzzle,Unity,"AI Tools",Mobile}',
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
  '500+ level được thiết kế thủ công, tích hợp Ads & IAP, cân bằng độ khó theo dữ liệu retention.',
  '500+ hand-designed levels, integrated Ads & IAP, difficulty balanced against retention data.',
  'Tự xây hệ thống Unity ML-Agents (reinforcement learning) để AI tự chơi và hỗ trợ cân bằng độ khó, cùng pipeline Python tự sinh nhạc nền và SFX cho game.',
  'Built a Unity ML-Agents (reinforcement learning) setup where an AI agent plays the game to help balance difficulty, plus a Python pipeline that procedurally generates the game''s music and SFX.',
  '{Puzzle,Monetization,Mobile}',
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
  'Sandbox RPG offline: thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong, boss fight nhiều phase, farming, fishing và vòng lặp gameplay sandbox.',
  'Offline sandbox RPG: designed the Water/Earth/Wind elemental skill system, multi-phase boss fights, farming, fishing, and the sandbox gameplay loop.',
  'Tự xây kiến trúc GameStateManager, save system 3 slot (atomic write, migration), data-driven content pipeline và world persistence (chest/pickup/boss/resource node) trên Unity.',
  'Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), a data-driven content pipeline, and world persistence (chests, pickups, bosses, resource nodes) in Unity.',
  '{RPG,Unity,Sandbox,"Boss Design"}',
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
