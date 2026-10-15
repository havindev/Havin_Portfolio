export type Role = string;
export type JobRole = {
  id: string;
  name: string;
  name_en: string;
  color: string;
  stats?: Stat[];
  intro?: string;
  intro_en?: string;
  tagline: string;
  tagline_en: string;
  summary: string;
  summary_en: string;
  cv_url: string;
  cv_url_en: string;
};
export type Locale = "vi" | "en";

export type Stat = {
  label: string;
  label_en?: string;
  value: string;
};

export type Profile = {
  job_roles?: JobRole[];
  id: string;
  full_name: string;
  headline: string;
  headline_en?: string;
  tagline_designer: string;
  tagline_designer_en?: string;
  tagline_developer: string;
  tagline_developer_en?: string;
  summary_designer: string;
  summary_designer_en?: string;
  summary_developer: string;
  summary_developer_en?: string;
  email: string;
  phone: string;
  location: string;
  location_en?: string;
  /** CV (PDF) for the Game Designer view. */
  cv_url: string;
  cv_url_en?: string;
  /** CV (PDF) for the Unity Developer view — falls back to cv_url/cv_url_en if blank. */
  cv_url_dev?: string;
  cv_url_dev_en?: string;
  avatar_url: string;
  stats: Stat[];
};

export type Skill = {
  roles?: Role[];
  id: string;
  category: "design" | "engineering" | "tools" | "workflow" | "soft";
  name: string;
  name_en?: string;
  sort_order: number;
};

/** One experience bullet, shown only in the role view(s) it's relevant to. */
export type Bullet = {
  text: string;
  text_en?: string;
  roles: Role[];
};

export type Experience = {
  id: string;
  title: string;
  title_en?: string;
  company: string;
  period: string;
  bullets: Bullet[];
  roles: Role[];
  sort_order: number;
};

export type Project = {
  cover_url?: string;
  gallery_urls?: string[];
  video_url?: string;
  featured?: boolean;
  contributions?: Bullet[];
  team_size?: number | null;
  id: string;
  title: string;
  subtitle: string;
  subtitle_en?: string;
  /** Subtitle shown in the Unity Developer view — falls back to subtitle/subtitle_en if blank. */
  subtitle_dev?: string;
  subtitle_dev_en?: string;
  /** Description shown in the Game Designer view. */
  description: string;
  description_en?: string;
  /** Description shown in the Unity Developer view — falls back to description/description_en if blank. */
  description_dev?: string;
  description_dev_en?: string;
  tags: string[];
  roles: Role[];
  image_url: string;
  metric_label: string;
  link_live: string;
  link_details: string;
  sort_order: number;
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  degree_en?: string;
  period: string;
  note: string;
  note_en?: string;
  sort_order: number;
};

export type SiteContent = {
  profile: Profile;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  education: Education[];
};
