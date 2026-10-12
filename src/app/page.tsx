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
import { Projects } from "@/components/projects";
import { RoleProvider } from "@/components/role-context";
import { SfxBinder } from "@/components/sfx-binder";
import { Skills } from "@/components/skills";
import { SoundProvider } from "@/components/sound-context";
import { getSiteContent } from "@/lib/data";

export default async function Home() {
  const { profile, skills, experiences, projects, education } = await getSiteContent();

  return (
    <LocaleProvider>
      <SoundProvider>
        <RoleProvider>
          <BootScreen name={profile.full_name} />
          <SfxBinder />
          <MusicToggle />
          <Nav name={profile.full_name} />
          <main className="flex-1">
            <Hero profile={profile} />
            <About profile={profile} />
            <Skills skills={skills} />
            <Experience experiences={experiences} />
            <Projects projects={projects} />
            <Education education={education} />
            <Contact profile={profile} />
          </main>
          <Footer name={profile.full_name} />
        </RoleProvider>
      </SoundProvider>
    </LocaleProvider>
  );
}
