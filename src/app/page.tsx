import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import {
  getCertifications,
  getProjects,
  getSkills,
  getTestimonials,
} from "@/lib/db/queries";

export default async function Home() {
  const [projects, skills, testimonials, certifications] = await Promise.all([
    getProjects(),
    getSkills(),
    getTestimonials(),
    getCertifications(),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills skills={skills} />
        <Experience />
        <Projects projects={projects} />
        <Education />
        <Certifications
          certifications={certifications.earned}
          futureCertifications={certifications.future}
        />
        <Testimonials testimonials={testimonials} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
