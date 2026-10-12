import type { Education, Experience, Profile, Project, Skill, SiteContent } from "@/lib/types";

// Fallback content so the site renders even before Supabase is configured.
// Mirrors supabase/schema.sql's seed data — edit both if you change the CV facts.
// Every *_en field is the English translation shown when the locale toggle is set to EN.

const profile: Profile = {
  id: "default",
  full_name: "Nguyễn Trần Trung Hiếu",
  headline: "Game Designer × Unity Developer",
  tagline_designer: "Game Designer — Mobile Puzzle",
  tagline_designer_en: "Game Designer — Mobile Puzzle",
  tagline_developer: "Unity Developer — Gameplay & Tools",
  tagline_developer_en: "Unity Developer — Gameplay & Tools",
  summary_designer:
    "Game Designer tại BoltOra Studio, đã phát hành 2 mobile puzzle game trên Google Play (10K+ downloads). Thế mạnh: core loop, level design, game balancing và level tooling trên Unity.",
  summary_designer_en:
    "Game Designer at BoltOra Studio, shipped 2 mobile puzzle games on Google Play (10K+ downloads). Strengths: core loop, level design, game balancing, and level tooling in Unity.",
  summary_developer:
    "Unity/C# developer với nền tảng thiết kế game, quen xây level tooling (JSON → LevelData), prototype 2D RPG và Visual Novel theo kiến trúc MVC.",
  summary_developer_en:
    "Unity/C# developer with a game design background, experienced building level tooling (JSON → LevelData) and prototyping a 2D RPG and a Visual Novel using an MVC architecture.",
  email: "nguyentrantrunghieu16012001@gmail.com",
  phone: "0899160101",
  location: "Ho Chi Minh City, Vietnam",
  location_en: "Ho Chi Minh City, Vietnam",
  cv_url: "",
  avatar_url: "/images/avatar-photo.jpg",
  stats: [
    { label: "Games Shipped", value: "2" },
    { label: "Downloads", value: "10K+" },
    { label: "Levels Designed", value: "500+" },
    { label: "Years Experience", value: "1+" },
  ],
};

const skills: Skill[] = [
  { id: "d1", category: "design", name: "Core loop & game mechanic", sort_order: 0 },
  { id: "d2", category: "design", name: "Level design & difficulty curve", sort_order: 1 },
  { id: "d3", category: "design", name: "Game balancing", sort_order: 2 },
  { id: "d4", category: "design", name: "GDD & feature spec", sort_order: 3 },
  { id: "d5", category: "design", name: "Playtest & data analysis", sort_order: 4 },
  { id: "d6", category: "design", name: "Retention, FTUE, monetization", sort_order: 5 },
  { id: "d7", category: "design", name: "Competitor analysis", sort_order: 6 },
  { id: "e1", category: "engineering", name: "Unity & C#", sort_order: 0 },
  { id: "e2", category: "engineering", name: "Java", sort_order: 1 },
  { id: "e3", category: "engineering", name: "JavaScript", sort_order: 2 },
  { id: "e4", category: "engineering", name: "Python", sort_order: 3 },
  { id: "e5", category: "engineering", name: "Git", sort_order: 4 },
  { id: "t1", category: "tools", name: "Figma", sort_order: 0 },
  { id: "t2", category: "tools", name: "Photoshop", sort_order: 1 },
  { id: "t3", category: "tools", name: "Premiere Pro", sort_order: 2 },
  { id: "t4", category: "tools", name: "After Effects", sort_order: 3 },
];

const experiences: Experience[] = [
  {
    id: "exp1",
    title: "Game Designer",
    company: "BoltOra Studio (Global Merchants Game)",
    period: "02/2026 – 09/2026",
    bullets: [
      {
        text: "Phát hành 2 mobile puzzle game: BoltOra: Unscrew Puzzle (10K+ downloads) và Block Blast: Crystal Garden (500+ levels).",
        text_en:
          "Shipped 2 mobile puzzle games: BoltOra: Unscrew Puzzle (10K+ downloads) and Block Blast: Crystal Garden (500+ levels).",
        roles: ["design", "dev"],
      },
      {
        text: "Thiết kế core loop, game mechanic, level design, difficulty curve và 4 power-up (Remove Screw, Destroy Plank, Extra Hole, Timer) kèm cân bằng giá/thưởng.",
        text_en: "Designed the core loop, mechanics, level design, difficulty curve, and 4 power-ups (Remove Screw, Destroy Plank, Extra Hole, Timer) with price/reward balancing.",
        roles: ["design"],
      },
      {
        text: "Viết GDD, feature spec; thiết kế hệ thống lives/energy, skin economy, onboarding theo từng power-up và paywall No-Ads.",
        text_en: "Wrote GDDs and feature specs; designed the lives/energy system, cosmetic-skin economy, per-power-up onboarding, and the No-Ads paywall.",
        roles: ["design"],
      },
      {
        text: "Competitor analysis: mechanic, level, monetization (Ads/IAP).",
        text_en: "Ran competitor analysis on mechanics, levels, and monetization (Ads/IAP).",
        roles: ["design"],
      },
      {
        text: "Game balancing dựa trên mô phỏng 341.600 session trên 500 level Block Blast (4 persona: Casual/Skilled/NonPayer/Trained) và dữ liệu completion rate/retention của BoltOra.",
        text_en: "Balanced difficulty from 341,600 simulated sessions across 500 Block Blast levels (4 personas: Casual/Skilled/NonPayer/Trained) and from BoltOra's completion-rate/retention data.",
        roles: ["design"],
      },
      {
        text: "Tự xây pipeline AI phân tích hình học plank/screw/slot, tự sinh blueprint JSON → LevelData cho 150+ level BoltOra; viết custom Level Editor (1.300+ dòng) và cơ chế vật lý screw/joint.",
        text_en: "Built an AI-assisted pipeline analyzing plank/screw/slot geometry, auto-generating JSON → LevelData blueprints for 150+ BoltOra levels; wrote a custom Level Editor (1,300+ lines) and the physics-driven screw/joint mechanics.",
        roles: ["dev"],
      },
      {
        text: "Huấn luyện Unity ML-Agents (RL) để tự chơi và cân bằng độ khó Block Blast, chạy qua batch simulator đọc model ONNX; viết pipeline Python tự sinh nhạc nền và SFX cho game.",
        text_en: "Trained a Unity ML-Agents (RL) model to self-play and balance Block Blast difficulty, run through a batch simulator consuming the exported ONNX model; built a Python pipeline that procedurally generates the game's music and SFX.",
        roles: ["dev"],
      },
      {
        text: "Tích hợp Firebase Analytics (custom event taxonomy), AdMob/GoogleMobileAds, và build playable ad cho TikTok; hỗ trợ localization JP/KR.",
        text_en: "Integrated Firebase Analytics (custom event taxonomy), AdMob/GoogleMobileAds, and a TikTok playable-ad build; supported JP/KR localization.",
        roles: ["dev"],
      },
    ],
    roles: ["design", "dev"],
    sort_order: 0,
  },
  {
    id: "exp2",
    title: "Game Designer / Unity Developer",
    company: "Orynthals — Personal Project",
    period: "07/2026 – nay",
    bullets: [
      {
        text: "Phát triển Orynthals — sandbox RPG offline, hiện đang trong giai đoạn sản xuất content.",
        text_en: "Developing Orynthals — an offline sandbox RPG, currently in the content-production phase.",
        roles: ["design", "dev"],
      },
      {
        text: "Thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong (6 skill-shape tái sử dụng: projectile, ground-target, cone, beam, aura, totem) và boss fight nhiều phase với moveset/damage coefficient riêng cho từng phase.",
        text_en: "Designed the Water/Earth/Wind elemental skill system (6 reusable skill shapes: projectile, ground-target, cone, beam, aura, totem) and multi-phase boss fights with per-phase movesets and damage coefficients.",
        roles: ["design"],
      },
      {
        text: "Cân bằng combat boss dựa trên telemetry playtest (phát hiện và fix lỗi một skill gây 0 damage), tính toán timing/bán kính đòn đánh dựa trên tốc độ dash của người chơi để đảm bảo né được công bằng.",
        text_en: "Balanced boss combat from playtest telemetry (caught and fixed a skill dealing 0 damage), deriving attack timing/radii from the player's dash speed to guarantee fair, dodgeable telegraphs.",
        roles: ["design"],
      },
      {
        text: "Thiết kế economy trang bị (55 item, giá bán/mua theo công thức chi phí nguyên liệu), quest/tutorial progression, redesign UX inventory theo tab, và thiết kế âm thanh cho ~40 SFX cùng cấu trúc narrative intro 7 đoạn.",
        text_en: "Designed the equipment economy (55 items, buy/sell priced off material cost), quest/tutorial progression, a tabbed inventory UX redesign, and the sound design for ~40 SFX plus a 7-segment cinematic intro structure.",
        roles: ["design"],
      },
      {
        text: "Thiết kế quest, farming, fishing và vòng lặp gameplay cho sandbox RPG offline.",
        text_en: "Designed the quest, farming, and fishing systems and the offline sandbox gameplay loop.",
        roles: ["design"],
      },
      {
        text: "Xây dựng kiến trúc GameStateManager, save system 3 slot (atomic write, migration) và data-driven content pipeline (3 lớp: Definition SO / Runtime State / Save DTO) trên Unity.",
        text_en: "Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), and a 3-layer data-driven content pipeline (Definition ScriptableObject / Runtime State / Save DTO) in Unity.",
        roles: ["dev"],
      },
      {
        text: "Xây Shop/Crafting transaction engine (event-driven, 110 unit/integration test), hệ thống boss data-driven (BossDefinition + state machine) và custom A* pathfinding cho enemy.",
        text_en: "Built a Shop/Crafting transaction engine (event-driven, 110 unit/integration tests), a data-driven boss framework (BossDefinition + state machine), and custom A* pathfinding for enemies.",
        roles: ["dev"],
      },
      {
        text: "Triển khai world persistence (chest/pickup/boss/resource node), scene flow service, Timeline-driven intro cutscene controller, và pipeline VFX tạo bằng AI (Pixellab).",
        text_en: "Implemented world persistence (chests, pickups, bosses, resource nodes), the scene flow service, a Timeline-driven intro cutscene controller, and an AI-generated VFX pipeline (Pixellab).",
        roles: ["dev"],
      },
    ],
    roles: ["design", "dev"],
    sort_order: 1,
  },
];

const projects: Project[] = [
  {
    id: "p1",
    title: "BoltOra: Unscrew Puzzle",
    subtitle: "Game Designer · Google Play",
    subtitle_en: "Game Designer · Google Play",
    subtitle_dev: "Unity Developer · Google Play",
    subtitle_dev_en: "Unity Developer · Google Play",
    description:
      "Mobile puzzle game: thiết kế core loop, level design và difficulty curve trên 150+ level; thiết kế 4 power-up (Remove Screw, Destroy Plank, Extra Hole, Timer) kèm cân bằng giá/thưởng, hệ thống lives/energy, skin economy, onboarding theo power-up và paywall No-Ads.",
    description_en:
      "Mobile puzzle game: designed the core loop, level design, and difficulty curve across 150+ levels; designed 4 power-ups (Remove Screw, Destroy Plank, Extra Hole, Timer) with price/reward balancing, the lives/energy system, cosmetic-skin economy, per-power-up onboarding, and the No-Ads paywall.",
    description_dev:
      "Tự xây pipeline AI phân tích hình học plank/screw/slot và tự sinh blueprint cho 150+ level (JSON → LevelData); viết custom Level Editor (1.300+ dòng) và cơ chế vật lý screw/joint trên Unity. Tích hợp Firebase Analytics (custom event taxonomy), AdMob và build playable ad cho TikTok, hỗ trợ localization JP/KR.",
    description_dev_en:
      "Built an AI-assisted pipeline that analyzes plank/screw/slot geometry and auto-generates blueprints for 150+ levels (JSON → LevelData); wrote a custom Level Editor (1,300+ lines) and the physics-driven screw/joint mechanics in Unity. Integrated Firebase Analytics (custom event taxonomy), AdMob, and a TikTok playable-ad build, with JP/KR localization support.",
    tags: ["Puzzle", "Unity", "AI Tools", "Firebase Analytics", "Mobile"],
    roles: ["design", "dev"],
    image_url: "/projects/boltora-icon.png",
    metric_label: "10K+ downloads",
    link_live: "https://play.google.com/store/apps/details?id=com.globalmerchantsgame.boltora",
    link_details: "",
    sort_order: 0,
  },
  {
    id: "p2",
    title: "Block Blast: Crystal Garden",
    subtitle: "Game Designer · Google Play",
    subtitle_en: "Game Designer · Google Play",
    subtitle_dev: "Unity Developer · Google Play",
    subtitle_dev_en: "Unity Developer · Google Play",
    description:
      "500 level được thiết kế và cân bằng dựa trên mô phỏng 341.600 session (4 persona: Casual/Skilled/NonPayer/Trained); chủ trì toàn bộ pipeline reskin art \"Crystal Garden\" — 121 asset được thay thế qua 7 giai đoạn, verify từng giai đoạn bằng checksum, không vỡ prefab/scene nào.",
    description_en:
      "500 levels designed and balanced from 341,600 simulated sessions (4 personas: Casual/Skilled/NonPayer/Trained); led the full \"Crystal Garden\" art-reskin pipeline — 121 assets replaced across 7 staged rollouts, each verified by checksum with zero broken prefabs or scenes.",
    description_dev:
      "Huấn luyện Unity ML-Agents (reinforcement learning) và chạy qua một batch simulator đọc model ONNX để tự chơi 500 level, sinh ra toàn bộ dữ liệu cân bằng trên; tự xây pipeline Python tự sinh nhạc nền và SFX, cùng hệ thống combo/collectable/difficulty-preset và adventure map trên Unity.",
    description_dev_en:
      "Trained a Unity ML-Agents (reinforcement learning) model, run through a batch simulator consuming the exported ONNX model, to self-play all 500 levels and generate the balancing data above; built a Python pipeline that procedurally generates the game's music and SFX, plus the combo/collectable/difficulty-preset systems and the adventure map in Unity.",
    tags: ["Puzzle", "ML-Agents", "Art Pipeline", "Monetization", "Mobile"],
    roles: ["design", "dev"],
    image_url: "/projects/blockblast-icon.png",
    metric_label: "500+ levels",
    link_live:
      "https://play.google.com/store/apps/details?id=com.globalmerchantsgame.boltora.crystalgarden",
    link_details: "",
    sort_order: 1,
  },
  {
    id: "p3",
    title: "Orynthals",
    subtitle: "Game Designer · Personal Project (in development)",
    subtitle_en: "Game Designer · Personal Project (in development)",
    subtitle_dev: "Unity Developer · Personal Project (in development)",
    subtitle_dev_en: "Unity Developer · Personal Project (in development)",
    description:
      "Sandbox RPG offline: thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong (6 skill-shape tái dùng), boss fight nhiều phase cân bằng qua playtest telemetry (bắt lỗi 1 skill 0 damage), economy trang bị 55 item, quest/tutorial progression, redesign inventory UX, sound design ~40 SFX và cinematic intro 7 đoạn, cùng farming/fishing cho vòng lặp sandbox.",
    description_en:
      "Offline sandbox RPG: designed the Water/Earth/Wind elemental skill system (6 reusable skill shapes), multi-phase boss fights balanced from playtest telemetry (caught a skill dealing 0 damage), a 55-item equipment economy, quest/tutorial progression, an inventory UX redesign, sound design for ~40 SFX, a 7-segment cinematic intro, and farming/fishing for the sandbox loop.",
    description_dev:
      "Tự xây kiến trúc GameStateManager, save system 3 slot (atomic write, migration), data-driven content pipeline 3 lớp (Definition SO / Runtime State / Save DTO), Shop/Crafting transaction engine (110 test), boss framework data-driven (BossDefinition + state machine), custom A* pathfinding, pipeline VFX tạo bằng AI (Pixellab), Timeline-driven cutscene controller và world persistence (chest/pickup/boss/resource node) trên Unity.",
    description_dev_en:
      "Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), a 3-layer data-driven content pipeline (Definition ScriptableObject / Runtime State / Save DTO), a Shop/Crafting transaction engine (110 tests), a data-driven boss framework (BossDefinition + state machine), custom A* pathfinding, an AI-generated VFX pipeline (Pixellab), a Timeline-driven cutscene controller, and world persistence (chests, pickups, bosses, resource nodes) in Unity.",
    tags: ["RPG", "Unity", "Sandbox", "A* Pathfinding", "Boss Design"],
    roles: ["design", "dev"],
    image_url: "/projects/orynthals-icon.png",
    metric_label: "In development",
    link_live: "",
    link_details: "",
    sort_order: 2,
  },
];

const education: Education[] = [
  {
    id: "ed1",
    school: "RMIT University Vietnam",
    degree: "Bachelor of Marketing, Distinction",
    degree_en: "Bachelor of Marketing, Distinction",
    period: "2020 – 2023",
    note: "",
    sort_order: 0,
  },
  {
    id: "ed2",
    school: "VTC Academy",
    degree: "Game Developer",
    degree_en: "Game Developer",
    period: "2025 – Present",
    note: "",
    sort_order: 1,
  },
  {
    id: "ed3",
    school: "Aptech Learning",
    degree: "Information Technology",
    degree_en: "Information Technology",
    period: "2024 – Present",
    note: "",
    sort_order: 2,
  },
  {
    id: "ed4",
    school: "Arena Multimedia",
    degree: "Animation, VFX & 3D Game",
    degree_en: "Animation, VFX & 3D Game",
    period: "2026 – Present",
    note: "",
    sort_order: 3,
  },
  {
    id: "ed5",
    school: "Harold M. Brathwaite S.S.",
    degree: "High School, Canada",
    degree_en: "High School, Canada",
    period: "2018 – 2020",
    note: "",
    sort_order: 4,
  },
];

export const defaultContent: SiteContent = { profile, skills, experiences, projects, education };
