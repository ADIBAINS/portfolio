import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DelhiTime } from "@/components/delhi-time";
import { ProfileRow } from "@/components/profile-row";
import { SubscribeForm } from "@/components/subscribe-form";
import { Badge } from "@/components/ui/badge";
import { education, profile, projects } from "@/lib/profile";

export default function HomePage() {
  return (
    <main id="main" className="site-page">
      <header className="intro">
        <div>
          <h1>Hi, Adil here.</h1>
          <p><DelhiTime /></p>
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
          <p>I’m a CS student at MSIT in Delhi, and I love backend engineering and DevOps. I like building APIs and background workers, then figuring out how to deploy them and keep them running.</p>
          <p><Link href="/quotes/">My favorite quotes</Link> · <Link href="/blog/">Blog</Link></p>
        </div>
      </section>

      <section aria-labelledby="work">
        <h2 id="work">work experience</h2>
        <p className="work-preview"><strong>Next up</strong><span>An internship is on the horizon.</span></p>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">things I’ve built</h2>
        <ul className="profile-list">{projects.map(entry => <ProfileRow key={entry.name} entry={entry} />)}</ul>
      </section>

      <section aria-labelledby="education">
        <h2 id="education">education</h2>
        <ul className="profile-list">{education.map(entry => <ProfileRow key={entry.name} entry={entry} />)}</ul>
      </section>

      <section className="updates" aria-labelledby="updates">
        <h2 id="updates">stay updated</h2>
        <p id="subscribe-help">Request project updates from your email app.</p>
        <SubscribeForm />
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills">skills</h2>
        <ul className="skills">{profile.skills.map(skill => <li key={skill}><Badge>{skill}</Badge></li>)}</ul>
      </section>

      <footer className="contact">
        <span className="footer-mark" aria-hidden="true"></span>
        <p>say hello by <a href={"mailto:" + profile.email}>email <ArrowUpRight size={13} aria-hidden="true" /></a></p>
        <a className="resume-text" href={profile.resume} target="_blank" rel="noopener">résumé <ArrowUpRight size={12} aria-hidden="true" /></a>
      </footer>
    </main>
  );
}
