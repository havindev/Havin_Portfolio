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
    {"text":"Thiết kế core loop, game mechanic, level design, difficulty curve và 4 power-up (Remove Screw, Destroy Plank, Extra Hole, Timer) kèm cân bằng giá/thưởng.","text_en":"Designed the core loop, mechanics, level design, difficulty curve, and 4 power-ups (Remove Screw, Destroy Plank, Extra Hole, Timer) with price/reward balancing.","roles":["design"]},
    {"text":"Viết GDD, feature spec; thiết kế hệ thống lives/energy, skin economy, onboarding theo từng power-up và paywall No-Ads.","text_en":"Wrote GDDs and feature specs; designed the lives/energy system, cosmetic-skin economy, per-power-up onboarding, and the No-Ads paywall.","roles":["design"]},
    {"text":"Competitor analysis: mechanic, level, monetization (Ads/IAP).","text_en":"Ran competitor analysis on mechanics, levels, and monetization (Ads/IAP).","roles":["design"]},
    {"text":"Game balancing dựa trên mô phỏng 341.600 session trên 500 level Block Blast (4 persona: Casual/Skilled/NonPayer/Trained) và dữ liệu completion rate/retention của BoltOra.","text_en":"Balanced difficulty from 341,600 simulated sessions across 500 Block Blast levels (4 personas: Casual/Skilled/NonPayer/Trained) and from BoltOra''s completion-rate/retention data.","roles":["design"]},
    {"text":"Tự xây pipeline AI phân tích hình học plank/screw/slot, tự sinh blueprint JSON → LevelData cho 150+ level BoltOra; viết custom Level Editor (1.300+ dòng) và cơ chế vật lý screw/joint.","text_en":"Built an AI-assisted pipeline analyzing plank/screw/slot geometry, auto-generating JSON → LevelData blueprints for 150+ BoltOra levels; wrote a custom Level Editor (1,300+ lines) and the physics-driven screw/joint mechanics.","roles":["dev"]},
    {"text":"Huấn luyện Unity ML-Agents (RL) để tự chơi và cân bằng độ khó Block Blast, chạy qua batch simulator đọc model ONNX; viết pipeline Python tự sinh nhạc nền và SFX cho game.","text_en":"Trained a Unity ML-Agents (RL) model to self-play and balance Block Blast difficulty, run through a batch simulator consuming the exported ONNX model; built a Python pipeline that procedurally generates the game''s music and SFX.","roles":["dev"]},
    {"text":"Tích hợp Firebase Analytics (custom event taxonomy), AdMob/GoogleMobileAds, và build playable ad cho TikTok; hỗ trợ localization JP/KR.","text_en":"Integrated Firebase Analytics (custom event taxonomy), AdMob/GoogleMobileAds, and a TikTok playable-ad build; supported JP/KR localization.","roles":["dev"]}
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
    {"text":"Thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong (6 skill-shape tái sử dụng: projectile, ground-target, cone, beam, aura, totem) và boss fight nhiều phase với moveset/damage coefficient riêng cho từng phase.","text_en":"Designed the Water/Earth/Wind elemental skill system (6 reusable skill shapes: projectile, ground-target, cone, beam, aura, totem) and multi-phase boss fights with per-phase movesets and damage coefficients.","roles":["design"]},
    {"text":"Cân bằng combat boss dựa trên telemetry playtest (phát hiện và fix lỗi một skill gây 0 damage), tính toán timing/bán kính đòn đánh dựa trên tốc độ dash của người chơi để đảm bảo né được công bằng.","text_en":"Balanced boss combat from playtest telemetry (caught and fixed a skill dealing 0 damage), deriving attack timing/radii from the player''s dash speed to guarantee fair, dodgeable telegraphs.","roles":["design"]},
    {"text":"Thiết kế economy trang bị (55 item, giá bán/mua theo công thức chi phí nguyên liệu), quest/tutorial progression, redesign UX inventory theo tab, và thiết kế âm thanh cho ~40 SFX cùng cấu trúc narrative intro 7 đoạn.","text_en":"Designed the equipment economy (55 items, buy/sell priced off material cost), quest/tutorial progression, a tabbed inventory UX redesign, and the sound design for ~40 SFX plus a 7-segment cinematic intro structure.","roles":["design"]},
    {"text":"Thiết kế quest, farming, fishing và vòng lặp gameplay cho sandbox RPG offline.","text_en":"Designed the quest, farming, and fishing systems and the offline sandbox gameplay loop.","roles":["design"]},
    {"text":"Xây dựng kiến trúc GameStateManager, save system 3 slot (atomic write, migration) và data-driven content pipeline (3 lớp: Definition SO / Runtime State / Save DTO) trên Unity.","text_en":"Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), and a 3-layer data-driven content pipeline (Definition ScriptableObject / Runtime State / Save DTO) in Unity.","roles":["dev"]},
    {"text":"Xây Shop/Crafting transaction engine (event-driven, 110 unit/integration test), hệ thống boss data-driven (BossDefinition + state machine) và custom A* pathfinding cho enemy.","text_en":"Built a Shop/Crafting transaction engine (event-driven, 110 unit/integration tests), a data-driven boss framework (BossDefinition + state machine), and custom A* pathfinding for enemies.","roles":["dev"]},
    {"text":"Triển khai world persistence (chest/pickup/boss/resource node), scene flow service, Timeline-driven intro cutscene controller, và pipeline VFX tạo bằng AI (Pixellab).","text_en":"Implemented world persistence (chests, pickups, bosses, resource nodes), the scene flow service, a Timeline-driven intro cutscene controller, and an AI-generated VFX pipeline (Pixellab).","roles":["dev"]}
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
  'Mobile puzzle game: thiết kế core loop, level design và difficulty curve trên 150+ level; thiết kế 4 power-up (Remove Screw, Destroy Plank, Extra Hole, Timer) kèm cân bằng giá/thưởng, hệ thống lives/energy, skin economy, onboarding theo power-up và paywall No-Ads.',
  'Mobile puzzle game: designed the core loop, level design, and difficulty curve across 150+ levels; designed 4 power-ups (Remove Screw, Destroy Plank, Extra Hole, Timer) with price/reward balancing, the lives/energy system, cosmetic-skin economy, per-power-up onboarding, and the No-Ads paywall.',
  'Tự xây pipeline AI phân tích hình học plank/screw/slot và tự sinh blueprint cho 150+ level (JSON → LevelData); viết custom Level Editor (1.300+ dòng) và cơ chế vật lý screw/joint trên Unity. Tích hợp Firebase Analytics (custom event taxonomy), AdMob và build playable ad cho TikTok, hỗ trợ localization JP/KR.',
  'Built an AI-assisted pipeline that analyzes plank/screw/slot geometry and auto-generates blueprints for 150+ levels (JSON → LevelData); wrote a custom Level Editor (1,300+ lines) and the physics-driven screw/joint mechanics in Unity. Integrated Firebase Analytics (custom event taxonomy), AdMob, and a TikTok playable-ad build, with JP/KR localization support.',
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
  '500 level được thiết kế và cân bằng dựa trên mô phỏng 341.600 session (4 persona: Casual/Skilled/NonPayer/Trained); chủ trì toàn bộ pipeline reskin art "Crystal Garden" — 121 asset được thay thế qua 7 giai đoạn, verify từng giai đoạn bằng checksum, không vỡ prefab/scene nào.',
  '500 levels designed and balanced from 341,600 simulated sessions (4 personas: Casual/Skilled/NonPayer/Trained); led the full "Crystal Garden" art-reskin pipeline — 121 assets replaced across 7 staged rollouts, each verified by checksum with zero broken prefabs or scenes.',
  'Huấn luyện Unity ML-Agents (reinforcement learning) và chạy qua một batch simulator đọc model ONNX để tự chơi 500 level, sinh ra toàn bộ dữ liệu cân bằng trên; tự xây pipeline Python tự sinh nhạc nền và SFX, cùng hệ thống combo/collectable/difficulty-preset và adventure map trên Unity.',
  'Trained a Unity ML-Agents (reinforcement learning) model, run through a batch simulator consuming the exported ONNX model, to self-play all 500 levels and generate the balancing data above; built a Python pipeline that procedurally generates the game''s music and SFX, plus the combo/collectable/difficulty-preset systems and the adventure map in Unity.',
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
  'Sandbox RPG offline: thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong (6 skill-shape tái dùng), boss fight nhiều phase cân bằng qua playtest telemetry (bắt lỗi 1 skill 0 damage), economy trang bị 55 item, quest/tutorial progression, redesign inventory UX, sound design ~40 SFX và cinematic intro 7 đoạn, cùng farming/fishing cho vòng lặp sandbox.',
  'Offline sandbox RPG: designed the Water/Earth/Wind elemental skill system (6 reusable skill shapes), multi-phase boss fights balanced from playtest telemetry (caught a skill dealing 0 damage), a 55-item equipment economy, quest/tutorial progression, an inventory UX redesign, sound design for ~40 SFX, a 7-segment cinematic intro, and farming/fishing for the sandbox loop.',
  'Tự xây kiến trúc GameStateManager, save system 3 slot (atomic write, migration), data-driven content pipeline 3 lớp (Definition SO / Runtime State / Save DTO), Shop/Crafting transaction engine (110 test), boss framework data-driven (BossDefinition + state machine), custom A* pathfinding, pipeline VFX tạo bằng AI (Pixellab), Timeline-driven cutscene controller và world persistence (chest/pickup/boss/resource node) trên Unity.',
  'Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), a 3-layer data-driven content pipeline (Definition ScriptableObject / Runtime State / Save DTO), a Shop/Crafting transaction engine (110 tests), a data-driven boss framework (BossDefinition + state machine), custom A* pathfinding, an AI-generated VFX pipeline (Pixellab), a Timeline-driven cutscene controller, and world persistence (chests, pickups, bosses, resource nodes) in Unity.',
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
