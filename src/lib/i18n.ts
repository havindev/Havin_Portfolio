import { getJobRoles } from "./roles";
import type { Bullet, Locale, Profile, Project, Role } from "@/lib/types";

/** Returns the English value when present and locale is "en", else the Vietnamese original. */
export function pick(vi: string, en: string | undefined | null, locale: Locale): string {
  if (locale === "en" && en && en.trim()) return en;
  return vi;
}

/** Bullets for the active role view only, each resolved to the active locale's text. */
export function pickBullets(bullets: Bullet[], role: Role, locale: Locale): string[] {
  return bullets.filter((b) => b.roles.includes(role)).map((b) => pick(b.text, b.text_en, locale));
}

/** Project description for the active role — Developer view falls back to the Designer copy if unset. */
export function pickProjectDescription(project: Project, role: Role, locale: Locale): string {
  if (role === "dev" && project.description_dev && project.description_dev.trim()) {
    return pick(project.description_dev, project.description_dev_en, locale);
  }
  return pick(project.description, project.description_en, locale);
}

/** Project subtitle for the active role — Developer view falls back to the Designer copy if unset. */
export function pickProjectSubtitle(project: Project, role: Role, locale: Locale): string {
  if (role === "dev" && project.subtitle_dev && project.subtitle_dev.trim()) {
    return pick(project.subtitle_dev, project.subtitle_dev_en, locale);
  }
  return pick(project.subtitle, project.subtitle_en, locale);
}

/** CVs must match both the selected role and language. */
export function pickCvUrl(profile: Profile, role: Role, locale: Locale): string {
  const selected = getJobRoles(profile).find((item) => item.id === role);
  return (locale === "en" ? selected?.cv_url_en : selected?.cv_url)?.trim() ?? "";
}

export const UI_TEXT = {
  vi: {
    whoami: "havin_nguyen",
    contactCta: "Liên hệ",
    downloadCv: "Tải CV",
    scrollDown: "Cuộn xuống",
    emailLabel: "Email",
    phoneLabel: "Điện thoại",
    locationLabel: "Vị trí",
    viewProject: "Xem dự án",
    allTag: "tất cả",
    contactIntro: "Liên hệ để trao đổi về công việc và hợp tác qua:",
    formName: "Tên của bạn",
    formEmail: "Email",
    formSubject: "Chủ đề",
    formMessage: "Lời nhắn",
    formSubmit: "Gửi tin nhắn",
    formSending: "Đang gửi…",
    formSuccess: "Cảm ơn bạn! Mình sẽ phản hồi sớm nhất.",
    formError: "Gửi không thành công. Thử liên hệ trực tiếp qua email nhé.",
    footerTag: "Được xây dựng với Next.js & Supabase",
    navAbout: "Giới thiệu",
    navSkills: "Kỹ năng",
    navExperience: "Kinh nghiệm",
    navProjects: "Dự án",
    navContact: "Liên hệ",
    sectionAbout: "Giới thiệu",
    sectionSkills: "Kỹ năng",
    sectionExperience: "Kinh nghiệm",
    sectionProjects: "Dự án nổi bật",
    sectionEducation: "Học vấn",
    sectionContact: "Liên hệ",
    achievementTitle: "THÀNH TỰU MỞ KHOÁ",
    achievementBody: "Đã gửi tin nhắn!",
    pressStart: "NHẤN ĐỂ BẮT ĐẦU",
    bootSubtitle: "Khám phá portfolio của tôi",
    bootHint: "Âm thanh mặc định BẬT — bấm để bắt đầu",
    bootNewGame: "NEW GAME +",
  },
  en: {
    whoami: "havin_nguyen",
    contactCta: "Contact",
    downloadCv: "Download CV",
    scrollDown: "Scroll down",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    viewProject: "View project",
    allTag: "all",
    contactIntro: "Get in touch about opportunities and collaborations via:",
    formName: "Your name",
    formEmail: "Email",
    formSubject: "Subject",
    formMessage: "Message",
    formSubmit: "Send message",
    formSending: "Sending…",
    formSuccess: "Thanks! I'll get back to you soon.",
    formError: "Something went wrong — please email me directly instead.",
    footerTag: "Built with Next.js & Supabase",
    navAbout: "About",
    navSkills: "Skills",
    navExperience: "Experience",
    navProjects: "Projects",
    navContact: "Contact",
    sectionAbout: "About",
    sectionSkills: "Skills",
    sectionExperience: "Experience",
    sectionProjects: "Featured Projects",
    sectionEducation: "Education",
    sectionContact: "Contact",
    achievementTitle: "ACHIEVEMENT UNLOCKED",
    achievementBody: "Message sent!",
    pressStart: "PRESS START",
    bootSubtitle: "Explore my portfolio",
    bootHint: "Sound ON by default — click to begin",
    bootNewGame: "NEW GAME +",
  },
} as const;

export function useText(locale: Locale) {
  return UI_TEXT[locale];
}
