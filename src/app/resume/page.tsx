import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { ProfileRow } from "@/components/profile-row";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { education, profile, projects } from "@/lib/profile";

export const metadata: Metadata = { title: "Résumé" };

export default function ResumePage() {
  return (
    <main id="main" className="site-page">
      <Link href="/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Home</Link>
      <header className="arrive">
        <h1>Résumé</h1>
        <p className="resume-intro">{profile.name}</p>
        <a className={buttonVariants()} href={profile.resume} download>
          <Download size={16} aria-hidden="true" /> Download PDF
        </a>
      </header>
      <section aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <ul className="profile-list">{education.map(entry => <ProfileRow key={entry.name} entry={entry} />)}</ul>
      </section>
      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">Projects</h2>
        <ul className="profile-list">{projects.map(entry => <ProfileRow key={entry.name} entry={entry} />)}</ul>
      </section>
      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills">Skills</h2>
        <ul className="skills">{profile.skills.map(skill => <li key={skill}><Badge>{skill}</Badge></li>)}</ul>
      </section>
    </main>
  );
}
