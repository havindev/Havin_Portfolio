import type { JobRole, Profile } from "./types";

// Preserve existing profiles until their roles are customized in admin.
export function getJobRoles(profile: Profile): JobRole[] {
  if (profile.job_roles?.length) return profile.job_roles;
  return [
    { id: "design", name: "Game Designer", name_en: "Game Designer", color: "#ff6b35", tagline: profile.tagline_designer, tagline_en: profile.tagline_designer_en ?? "", summary: profile.summary_designer, summary_en: profile.summary_designer_en ?? "", cv_url: profile.cv_url, cv_url_en: profile.cv_url_en ?? "" },
    { id: "dev", name: "Unity Developer", name_en: "Unity Developer", color: "#35e0d0", tagline: profile.tagline_developer, tagline_en: profile.tagline_developer_en ?? "", summary: profile.summary_developer, summary_en: profile.summary_developer_en ?? "", cv_url: profile.cv_url_dev ?? "", cv_url_en: profile.cv_url_dev_en ?? "" },
  ];
}
