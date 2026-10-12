import { defaultContent } from "@/lib/default-content";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { SiteContent } from "@/lib/types";

/**
 * Reads all public content for the site. Falls back to the bundled
 * `defaultContent` snapshot whenever Supabase isn't configured yet (e.g.
 * local preview before NEXT_PUBLIC_SUPABASE_URL is set) or a query fails,
 * so the site never renders empty.
 */
export async function getSiteContent(): Promise<SiteContent> {
  if (!isSupabaseConfigured) {
    return defaultContent;
  }

  try {
    const supabase = await createClient();
    const [profileRes, skillsRes, experiencesRes, projectsRes, educationRes] = await Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      supabase.from("skills").select("*").order("sort_order"),
      supabase.from("experiences").select("*").order("sort_order"),
      supabase.from("projects").select("*").order("sort_order"),
      supabase.from("education").select("*").order("sort_order"),
    ]);

    return {
      profile: profileRes.data ?? defaultContent.profile,
      skills: skillsRes.data ?? defaultContent.skills,
      experiences: experiencesRes.data ?? defaultContent.experiences,
      projects: projectsRes.data ?? defaultContent.projects,
      education: educationRes.data ?? defaultContent.education,
    };
  } catch {
    return defaultContent;
  }
}
