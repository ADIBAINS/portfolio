import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "What I took from 10,000 years of history",
  description: "Adil Bains on seven lessons from Abhijit Chavda’s talk about history and geopolitics.",
};

export default function HistoryPost() {
  return (
    <main id="main" className="site-page">
      <Link href="/blog/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Blog</Link>
      <article className="notes">
        <header>
          <h1>What I took from 10,000 years of history</h1>
          <p>By {profile.name}</p>
        </header>
        <p>There’s a moment in Abhijit Chavda’s talk when he puts a statue on screen and asks what good a monument does if the people walking past it barely know the story. That question stayed with me. Here’s what I took from his seven lessons.</p>
        <section>
          <h2>Ask what the evidence can tell you</h2>
          <p>Chavda opens with competing accounts of ancient migrations. A change in pottery, a burial site and a DNA sample each let us ask a different question. I’d want to know which piece of evidence supports which claim before accepting a sweeping account of who moved where. That goes for the speaker’s account too.</p>
        </section>
        <section>
          <h2>Look past the textbook</h2>
          <p>The statue commemorates Arminius, who led a coalition that defeated Roman legions in the Teutoburg Forest. Chavda uses him to ask who gets remembered. It makes me wonder how many names I recognise around Delhi without knowing enough to explain why a road or a building bears them.</p>
        </section>
        <section>
          <h2>Read a rivalry from both sides</h2>
          <p>Athens built a fleet and gained influence. From Sparta, the same fleet looked like a threat. Chavda calls this the Thucydides trap and draws a parallel with the US and China. What I find useful is the question it opens up. How does a decision that feels defensive in one capital look from the other?</p>
        </section>
        <section>
          <h2>Leave room for an unlikely career</h2>
          <p>Napoleon enters the story as a boy from Corsica learning French. His classmates teased him about his accent. His teachers noticed he could do geometry. I like that detail because, long before he became emperor, there was a student with an aptitude for maths and a choice about what to do with it. Looking backwards can make someone’s rise seem far more predictable than it was.</p>
        </section>
        <section>
          <h2>Notice when confidence becomes expensive</h2>
          <p>Chavda uses the second half of Napoleon’s life to complicate the first. Each new enemy added another demand on the same army. Past victories could give Napoleon the confidence to take on a bigger campaign, but they couldn’t move supplies any faster. It’s the part of the talk that feels closest to engineering for me. The plan still owes someone an answer to “How are we actually going to run this?”</p>
        </section>
        <section>
          <h2>Ask who takes over</h2>
          <p>Chavda follows the Mongol Empire beyond Genghis Khan and finds a similar question in the history of the Marathas. An empire can keep expanding after its founder dies and still have a succession problem. I usually remember the person who built something. This made me more curious about the people who inherited it, how they were chosen and whether anyone had prepared them for the job.</p>
        </section>
        <section>
          <h2>Think about what a country can sustain</h2>
          <p>Chavda closes by asking what it would take for India to thrive across generations. He calls for strength in science and technology, capable leadership, and a shared identity. The connection I draw is practical. A country can educate excellent scientists and still struggle to back their work. A leader can fund a research programme, but it may take several governments before anyone sees a result. For me, the hardest question in the talk is what makes people willing to keep that promise to one another.</p>
        </section>
        <footer className="prose">
          <a href="https://www.youtube.com/watch?v=0F4w7BVLZvE&amp;t=104s">Watch Abhijit Chavda’s “7 Timeless Lessons From 10,000 Years Of History”</a>
        </footer>
      </article>
    </main>
  );
}
