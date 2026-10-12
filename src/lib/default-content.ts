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
        text: "Thiết kế core loop, game mechanic, level design, difficulty curve.",
        text_en: "Designed the core loop, game mechanics, level design, and difficulty curve.",
        roles: ["design"],
      },
      {
        text: "Viết GDD và feature spec.",
        text_en: "Wrote the GDD and feature specs.",
        roles: ["design"],
      },
      {
        text: "Competitor analysis: mechanic, level, monetization (Ads/IAP).",
        text_en: "Ran competitor analysis on mechanics, levels, and monetization (Ads/IAP).",
        roles: ["design"],
      },
      {
        text: "Game balancing theo level completion rate và retention.",
        text_en: "Balanced difficulty against level completion rate and retention data.",
        roles: ["design"],
      },
      {
        text: "Tự xây pipeline AI phân tích hình học plank/screw/slot, tự sinh blueprint JSON → LevelData cho 150+ level.",
        text_en: "Built an AI-assisted pipeline analyzing plank/screw/slot geometry, auto-generating JSON → LevelData blueprints for 150+ levels.",
        roles: ["dev"],
      },
      {
        text: "Làm việc trực tiếp trong Unity project của studio để tích hợp level và hỗ trợ debug gameplay.",
        text_en: "Worked directly in the studio's Unity project to integrate levels and help debug gameplay.",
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
        text: "Thiết kế quest, farming, fishing và vòng lặp gameplay cho sandbox RPG offline.",
        text_en: "Designed the quest, farming, and fishing systems and the offline sandbox gameplay loop.",
        roles: ["design"],
      },
      {
        text: "Xây dựng kiến trúc GameStateManager, save system 3 slot (atomic write, migration) và data-driven content pipeline trên Unity.",
        text_en: "Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), and a data-driven content pipeline in Unity.",
        roles: ["dev"],
      },
      {
        text: "Triển khai world persistence (chest/pickup/boss/resource node) và scene flow service.",
        text_en: "Implemented world persistence (chests, pickups, bosses, resource nodes) and the scene flow service.",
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
      "Mobile puzzle game: thiết kế core loop, level design và difficulty curve, phân tích dữ liệu hình học (plank/screw/slot) trên 150+ level để cân bằng độ khó theo completion rate.",
    description_en:
      "Mobile puzzle game: designed the core loop, level design, and difficulty curve, analyzing plank/screw/slot geometry data across 150+ levels to balance difficulty from completion-rate data.",
    description_dev:
      "Tự xây pipeline AI phân tích hình học plank/screw/slot và tự sinh blueprint cho 150+ level (JSON → LevelData) trên Unity, thay vì tạo level thủ công.",
    description_dev_en:
      "Built an AI-assisted pipeline that analyzes plank/screw/slot geometry and auto-generates blueprints for 150+ levels (JSON → LevelData) in Unity, replacing manual level creation.",
    tags: ["Puzzle", "Unity", "AI Tools", "Mobile"],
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
      "500+ level được thiết kế thủ công, tích hợp Ads & IAP, cân bằng độ khó theo dữ liệu retention.",
    description_en:
      "500+ hand-designed levels, integrated Ads & IAP, difficulty balanced against retention data.",
    description_dev:
      "Tự xây hệ thống Unity ML-Agents (reinforcement learning) để AI tự chơi và hỗ trợ cân bằng độ khó, cùng pipeline Python tự sinh nhạc nền và SFX cho game.",
    description_dev_en:
      "Built a Unity ML-Agents (reinforcement learning) setup where an AI agent plays the game to help balance difficulty, plus a Python pipeline that procedurally generates the game's music and SFX.",
    tags: ["Puzzle", "Monetization", "Mobile"],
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
      "Sandbox RPG offline: thiết kế hệ thống skill nguyên tố Thủy/Địa/Phong, boss fight nhiều phase, farming, fishing và vòng lặp gameplay sandbox.",
    description_en:
      "Offline sandbox RPG: designed the Water/Earth/Wind elemental skill system, multi-phase boss fights, farming, fishing, and the sandbox gameplay loop.",
    description_dev:
      "Tự xây kiến trúc GameStateManager, save system 3 slot (atomic write, migration), data-driven content pipeline và world persistence (chest/pickup/boss/resource node) trên Unity.",
    description_dev_en:
      "Built the GameStateManager architecture, a 3-slot save system (atomic write, migration), a data-driven content pipeline, and world persistence (chests, pickups, bosses, resource nodes) in Unity.",
    tags: ["RPG", "Unity", "Sandbox", "Boss Design"],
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
