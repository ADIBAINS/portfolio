import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <main id="main" className="site-page notes">
      <Link href="/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Home</Link>
      <header className="arrive"><h1>Blog</h1></header>
      <section className="prose">
        <h2><Link href="/blog/seven-lessons-from-history/">What I took from 10,000 years of history</Link></h2>
        <p>My notes on Abhijit Chavda’s seven lessons and what they ask of India today.</p>
      </section>
    </main>
  );
}
