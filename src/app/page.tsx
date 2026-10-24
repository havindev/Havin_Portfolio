import { MotionProvider } from "@/components/motion-context";
import { PageControls } from "@/components/page-controls";
import { About } from "@/components/about";
import { BootScreen } from "@/components/boot-screen";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { LocaleProvider } from "@/components/locale-context";
import { MusicToggle } from "@/components/music-toggle";
import { Nav } from "@/components/nav";
import { PixelEffects } from "@/components/pixel-effects";
import { Projects } from "@/components/projects";
import { RoleProvider } from "@/components/role-context";
import { SfxBinder } from "@/components/sfx-binder";
import { Skills } from "@/components/skills";
import { SoundProvider } from "@/components/sound-context";
import { getJobRoles } from "@/lib/roles";
import { getSiteContent } from "@/lib/data";

export default async function Home() {
  const { profile, skills, experiences, projects, education } = await getSiteContent();

  return (
    <LocaleProvider>
      <MotionProvider>
      <SoundProvider>
        <RoleProvider roles={getJobRoles(profile)}>
          <BootScreen name={profile.full_name} />
          <SfxBinder />
          <PixelEffects />
          <PageControls />
          <MusicToggle />
          <Nav experiences={experiences} />
          <main id="main-content" className="flex-1">
            <Hero profile={profile} />
            <Projects projects={projects} />
            <About profile={profile} />
            <Skills skills={skills} />
            <Experience experiences={experiences} />
            <Education education={education} />
            <Contact profile={profile} />
          </main>
          <Footer name={profile.full_name} />
        </RoleProvider>
      </SoundProvider>
      </MotionProvider>
    </LocaleProvider>
  );
}

