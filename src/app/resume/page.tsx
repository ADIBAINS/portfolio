import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Résumé" };

export default function ResumePage() {
  return (
    <main id="main" className="site-page resume-page">
      <Link href="/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Home</Link>
      <header>
        <h1>Résumé</h1>
        <a className={buttonVariants()} href={profile.resume} download>
          <Download size={16} aria-hidden="true" /> Download PDF
        </a>
      </header>
      <Image
        className="resume-preview"
        src="/assets/adil-resume-preview.webp"
        width={1120}
        height={1460}
        alt="Adil Bains’s résumé, including education, technical skills, projects, and hackathons. A text-readable PDF is available above."
        priority
      />
    </main>
  );
}
