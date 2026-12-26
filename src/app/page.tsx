import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ProfileRow } from "@/components/profile-row";
import { SubscribeForm } from "@/components/subscribe-form";
import { Badge } from "@/components/ui/badge";
import { education, experience, profile, projects } from "@/lib/profile";

export default function HomePage() {
  return (
    <main id="main" className="site-page">
      <header className="intro">
        <div>
          <h1>Hi, Adil here.</h1>
          <p className="role">Platform Engineer</p>
          <p className="location"><MapPin size={14} aria-hidden="true" /> Delhi, India</p>
        </div>
        <Image
          className="profile-avatar"
          src={profile.avatar}
          alt="Silver Möbius strip sculpture on a charcoal background"
          width={112}
          height={112}
          priority
        />
      </header>

      <section aria-labelledby="about">
        <h2 id="about">About</h2>
        <div className="prose">
          <p>Somewhere between debugging containers and reading about collapsed empires.</p>
          <p>I’m fascinated by how complex systems work, why they fail, and what it takes to keep them running.</p>
          <p>That applies to both software and civilizations.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/blog/seven-lessons-from-history/">What I took from 10,000 years of history</Link>
            <Link href="/quotes/">Lines worth remembering</Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="work">
        <h2 id="work">where I clock in</h2>
        <ul className="profile-list">{experience.map(entry => <ProfileRow key={entry.name} entry={entry} />)}</ul>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">what I ship after class</h2>
        <ul className="profile-list">{projects.map(entry => <ProfileRow key={entry.name} entry={entry} project />)}</ul>
      </section>

      <section aria-labelledby="education">
        <h2 id="education">education</h2>
        <ul className="profile-list">{education.map(entry => <ProfileRow key={entry.name} entry={entry} />)}</ul>
      </section>

      <section className="updates" aria-labelledby="updates">
        <h2 id="updates">stay updated</h2>
        <p id="subscribe-help">Get project updates by email.</p>
        <SubscribeForm emailOnly={!process.env.RESEND_API_KEY || !process.env.RESEND_SEGMENT_ID} />
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills">skills</h2>
        <ul className="skills">{profile.skills.map(skill => <li key={skill}><Badge>{skill}</Badge></li>)}</ul>
      </section>

      <footer className="contact">
        <p>say hello on <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        <a className="contact-email" href={"mailto:" + profile.email}>{profile.email}</a>
        <Link className="resume-text" href="/resume/">View résumé <ArrowUpRight size={13} aria-hidden="true" /></Link>
      </footer>
    </main>
  );
}
