import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Favorite quotes",
  description: "A selection of lines on art, love, war, and spirituality.",
};

const quotes = [
  {
    theme: "Art",
    text: "To affect the quality of the day, that is the highest of arts.",
    credit: "Henry David Thoreau",
    work: "Walden",
    source: "https://henrythoreau.org/walden/chapter02-where_i_lived.html",
  },
  {
    theme: "Love",
    text: "Love looks not with the eyes but with the mind;",
    credit: "William Shakespeare",
    work: "A Midsummer Night’s Dream, 1.1",
    source: "https://www.folger.edu/explore/shakespeares-works/a-midsummer-nights-dream/read/1/1/",
  },
  {
    theme: "War",
    text: "The subject of it is War, and the pity of War. The Poetry is in the pity.",
    credit: "Wilfred Owen",
    work: "Preface to Poems",
    source: "https://en.wikisource.org/wiki/Page:Poems_(Owen,_1920).djvu/15",
  },
  {
    theme: "Spirituality",
    text: "Such equanimity is called Yog.",
    sanskrit: "समत्वं योग उच्यते",
    credit: "Translated by Swami Mukundananda",
    work: "Bhagavad Gita 2.48",
    source: "https://www.holy-bhagavad-gita.org/chapter/2/verse/48/",
  },
  {
    theme: "Creation",
    text: "Who verily knows and who can here declare it, whence it was born and whence comes this creation?",
    credit: "Translated by Ralph T. H. Griffith",
    work: "Rigveda 10.129.6",
    source: "https://sacred-texts.com/book/the-rig-veda/rig-veda-book-10-hymn-cxxix-creation",
  },
];

export default function QuotesPage() {
  return (
    <main id="main" className="site-page quotes-page">
      <Link href="/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Home</Link>
      <header className="arrive">
        <h1>Favorite quotes</h1>
      </header>
      <ul className="quote-list arrive" role="list">
        {quotes.map(({ theme, text, sanskrit, credit, work, source }) => (
          <li key={work}>
            <figure>
              <p className="quote-theme">{theme}</p>
              <blockquote cite={source}>
                {sanskrit && <p className="quote-sanskrit" lang="sa">{sanskrit}</p>}
                <p>“{text}”</p>
              </blockquote>
              <figcaption>
                <span>{credit}</span>
                <a href={source}>
                  <cite>{work}</cite>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </main>
  );
}
