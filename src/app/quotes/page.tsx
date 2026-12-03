import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Favorite quotes",
  description: "Two favorite passages from geopolitics and the Rigveda.",
};

const quotes = [
  {
    theme: "Geopolitics",
    text: "We have no eternal allies, and we have no perpetual enemies. Our interests are eternal and perpetual …",
    credit: "Lord Palmerston",
    work: "House of Commons, 1 March 1848",
    source: "https://api.parliament.uk/historic-hansard/commons/1848/mar/01/treaty-of-adrianople-charges-against.",
  },
  {
    theme: "Creation",
    text: "Whose eye controls this world in highest heaven, he verily knows it, or perhaps he knows not.",
    sanskrit: "यो अस्याध्यक्षः परमे व्योमन्त्सो अङ्ग वेद यदि वा न वेद॥७॥",
    credit: "Translated by Ralph T. H. Griffith",
    work: "Nāsadīya Sūkta, Rigveda 10.129.7",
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
