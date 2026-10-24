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
    "Game Designer đam mê puzzle mobile, đã đưa 2 game lên Google Play với 10K+ lượt tải. Thế mạnh: xây core loop, cân bằng độ khó bằng dữ liệu, và viết GDD rõ ràng cho đội ngũ triển khai.",
  summary_designer_en:
    "Game Designer with a passion for mobile puzzles, having shipped 2 games on Google Play with 10K+ downloads. Strengths: building core loops, data-driven difficulty balancing, and writing clear GDDs for the team to build from.",
  summary_developer:
    "Unity Developer với tư duy thiết kế game, chuyên xây tool và pipeline tăng tốc sản xuất nội dung — từ AI level generator, ML-Agents balancing đến kiến trúc save-system. Thích giải quyết bài toán kỹ thuật phục vụ trực tiếp gameplay.",
  summary_developer_en:
    "Unity Developer with a game-design mindset, focused on building tools and pipelines that speed up content production — from AI level generators and ML-Agents balancing to save-system architecture. Enjoys solving technical problems in direct service of gameplay.",
  email: "nguyentrantrunghieu16012001@gmail.com",
  phone: "0899160101",
  location: "Ho Chi Minh City, Vietnam",
  location_en: "Ho Chi Minh City, Vietnam",
  cv_url: "/cv/nguyen-tran-trung-hieu-game-designer.pdf",
  cv_url_en: "/cv/nguyen-tran-trung-hieu-game-designer-en.pdf",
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
        text: "Thiết kế core loop, level design, difficulty curve và 4 power-up cho BoltOra.",
        text_en: "Designed the core loop, level design, difficulty curve, and 4 power-ups for BoltOra.",
        roles: ["design"],
      },
      {
        text: "Viết GDD; thiết kế economy (lives/energy, skin, monetization Ads/IAP).",
        text_en: "Wrote GDDs; designed the economy (lives/energy, cosmetics, Ads/IAP monetization).",
        roles: ["design"],
      },
      {
        text: "Cân bằng độ khó 500 level Block Blast qua mô phỏng AI đa persona và dữ liệu retention.",
        text_en: "Balanced 500 Block Blast levels using multi-persona AI simulation and retention data.",
        roles: ["design"],
      },
      {
        text: "Xây pipeline AI tự sinh level (150+ level) và Level Editor tool riêng cho BoltOra.",
        text_en: "Built an AI-assisted level-generation pipeline (150+ levels) and a custom Level Editor for BoltOra.",
        roles: ["dev"],
      },
      {
        text: "Huấn luyện Unity ML-Agents để cân bằng độ khó Block Blast; pipeline audio procedural (Python).",
        text_en: "Trained Unity ML-Agents to balance Block Blast difficulty; built a procedural audio pipeline (Python).",
        roles: ["dev"],
      },
      {
        text: "Tích hợp Firebase Analytics, AdMob, playable ads và localization JP/KR.",
        text_en: "Integrated Firebase Analytics, AdMob, playable ads, and JP/KR localization.",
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
        text: "Thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong và boss fight nhiều phase.",
        text_en: "Designed the Water/Earth/Wind elemental skill system and multi-phase boss fights.",
        roles: ["design"],
      },
      {
        text: "Cân bằng combat boss qua playtest telemetry; thiết kế dash/i-frame và attack telegraph.",
        text_en: "Balanced boss combat from playtest telemetry; designed dash/i-frames and attack telegraphs.",
        roles: ["design"],
      },
      {
        text: "Thiết kế economy trang bị, quest/tutorial progression, inventory UX và sound design.",
        text_en: "Designed the equipment economy, quest/tutorial progression, inventory UX, and sound design.",
        roles: ["design"],
      },
      {
        text: "Thiết kế quest, farming, fishing và vòng lặp gameplay cho sandbox RPG offline.",
        text_en: "Designed the quest, farming, and fishing systems and the offline sandbox gameplay loop.",
        roles: ["design"],
      },
      {
        text: "Xây kiến trúc GameStateManager, save system 3 slot và data-driven content pipeline.",
        text_en: "Built the GameStateManager architecture, a 3-slot save system, and a data-driven content pipeline.",
        roles: ["dev"],
      },
      {
        text: "Xây Shop/Crafting engine, boss framework (state machine) và custom A* pathfinding.",
        text_en: "Built a Shop/Crafting engine, a boss framework (state machine), and custom A* pathfinding.",
        roles: ["dev"],
      },
      {
        text: "Triển khai world persistence, VFX pipeline bằng AI và cutscene Timeline.",
        text_en: "Implemented world persistence, an AI-generated VFX pipeline, and Timeline-driven cutscenes.",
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
      "Mobile puzzle game: core loop, level design, difficulty curve trên 150+ level; thiết kế power-up, economy và monetization (Ads/IAP).",
    description_en:
      "Mobile puzzle game: core loop, level design, and difficulty curve across 150+ levels; designed power-ups, economy, and Ads/IAP monetization.",
    description_dev:
      "Pipeline AI tự sinh level (JSON → LevelData), Level Editor tuỳ chỉnh, cơ chế vật lý screw/joint; tích hợp Firebase Analytics, AdMob và localization.",
    description_dev_en:
      "AI-assisted level-generation pipeline (JSON → LevelData), a custom Level Editor, and the physics-driven screw/joint mechanics; integrated Firebase Analytics, AdMob, and localization.",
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
      "500 level cân bằng qua mô phỏng AI đa persona; chủ trì pipeline reskin art \"Crystal Garden\" (121 asset, 7 giai đoạn).",
    description_en:
      "500 levels balanced using multi-persona AI simulation; led the \"Crystal Garden\" art-reskin pipeline (121 assets, 7 staged rollouts).",
    description_dev:
      "Huấn luyện Unity ML-Agents tự chơi để cân bằng độ khó; pipeline audio procedural (Python); hệ thống combo/collectable và adventure map.",
    description_dev_en:
      "Trained Unity ML-Agents to self-play for difficulty balancing; built a procedural audio pipeline (Python) and the combo/collectable systems and adventure map.",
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
      "Sandbox RPG offline: skill nguyên tố, boss fight nhiều phase, economy trang bị, quest/tutorial progression và sound design.",
    description_en:
      "Offline sandbox RPG: elemental skill system, multi-phase boss fights, equipment economy, quest/tutorial progression, and sound design.",
    description_dev:
      "Kiến trúc GameStateManager, save system, Shop/Crafting engine, boss framework (state machine), A* pathfinding và VFX pipeline bằng AI.",
    description_dev_en:
      "GameStateManager architecture, a save system, a Shop/Crafting engine, a boss framework (state machine), A* pathfinding, and an AI-generated VFX pipeline.",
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
