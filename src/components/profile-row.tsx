import Image from "next/image";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { DockIcons } from "@/components/dock-icons";
import type { ProfileEntry } from "@/lib/profile";

export function ProfileRow({ entry, project = false }: { entry: ProfileEntry; project?: boolean }) {
  const meta = <span className="row-meta">{entry.meta}</span>;
  const summary = (
    <>
      <span className="row-avatar" data-unmasked={entry.preserveShape} aria-hidden="true">
        <Image src={entry.logo} width={44} height={44} alt="" />
      </span>
      <span className="row-title">
        {entry.name}
        {entry.tagline && <ChevronRight size={14} aria-hidden="true" />}
      </span>
      <span className="row-subtitle">{entry.subtitle}{project && meta}</span>
      {!project && meta}
    </>
  );

  if (!entry.tagline) return <li className="profile-row">{summary}</li>;

  return (
    <li className="entry-row">
      <details className="entry">
        <summary className="profile-row">{summary}</summary>
        <p className="entry-description">{entry.tagline}</p>
      </details>
      {(entry.liveUrl || entry.githubUrl) && (
        <div className="project-links">
          {entry.liveUrl && (
            <a href={entry.liveUrl} aria-label={`Open ${entry.name} live site`} title="Live site">
              <ArrowUpRight size={17} aria-hidden="true" /><span>Live</span>
            </a>
          )}
          {entry.githubUrl && (
            <a href={entry.githubUrl} aria-label={`View ${entry.name} on GitHub`} title="GitHub">
              <DockIcons.github width={15} height={15} aria-hidden="true" /><span>GitHub</span>
            </a>
          )}
        </div>
      )}
    </li>
  );
}
