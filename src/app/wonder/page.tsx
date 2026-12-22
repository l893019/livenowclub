import Link from "next/link";
import Header from "@/components/Header";
import { getPathwayEssays } from "@/lib/essays";

export const metadata = {
  title: "Wonder | The Live Now Club",
  description: "Essays and experiments on AI, meaning, and being human. Join me as I spelunk down rabbit holes of my curiosity.",
};

// Featured essay - interactive piece
const FEATURED_ESSAY = {
  slug: "/wonder/essay",
  title: "When Purpose Is All We Have Left",
  subtitle: "What do you do when you no longer have to do anything?",
  description: "A reading of 208 sci-fi novels, and a quiz to find where you stand.",
  image: "/wonder/assets/landscapes/optimized/1.jpg",
  type: "interactive essay",
};

export default function WonderPage() {
  // Get essays from the "wonder" pathway
  const wonderEssays = getPathwayEssays("wonder");

  return (
    <>
      <Header />

      <div className="wonder-container">
        {/* Hero */}
        <section className="wonder-hero">
          <span className="wonder-label">Wonder</span>
          <h1>What happens when machines dream?</h1>
          <p>
            Essays and experiments on AI, meaning, and being human. Join me as I spelunk down rabbit holes of my curiosity.
          </p>
        </section>

        {/* Featured Interactive Essay */}
        <section className="wonder-section">
          <h2 className="wonder-section-title">Featured</h2>
          <div className="wonder-essays-grid">
            <Link href={FEATURED_ESSAY.slug} className="wonder-essay-card">
              <div className="wonder-essay-image">
                <img src={FEATURED_ESSAY.image} alt={FEATURED_ESSAY.title} />
              </div>
              <div className="wonder-essay-content">
                <span className="wonder-essay-type">{FEATURED_ESSAY.type}</span>
                <h3>{FEATURED_ESSAY.title}</h3>
                {FEATURED_ESSAY.subtitle && <p className="wonder-essay-subtitle">{FEATURED_ESSAY.subtitle}</p>}
                <p className="wonder-essay-description">{FEATURED_ESSAY.description}</p>
                <span className="text-link">Explore →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Essays from Wonder pathway */}
        <section className="wonder-section">
          <h2 className="wonder-section-title">Essays on AI and meaning</h2>
          <div className="wonder-essays-list">
            {wonderEssays.map((essay) => (
              <Link key={essay.slug} href={`/read/${essay.slug}`} className="wonder-list-item">
                {essay.image && (
                  <div className="wonder-list-image">
                    <img src={essay.image} alt={essay.title} />
                  </div>
                )}
                <div className="wonder-list-content">
                  <span className="wonder-list-type">{essay.type}</span>
                  <h3>{essay.title}</h3>
                  <p>{essay.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Coming Soon placeholder */}
        <section className="wonder-coming-soon">
          <p>More to come.</p>
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p className="footer-quote">What if now is all we have?</p>
        <nav className="footer-nav">
          <Link href="/read">Read</Link>
          <Link href="/navigate">Navigate</Link>
          <Link href="/wonder">Wonder</Link>
          <Link href="/connect">Connect</Link>
        </nav>
        <p className="footer-copy">&copy; 2026 <a className="author-site-link" href="https://louiseireland.com" target="_blank" rel="noopener noreferrer">Louise Ireland</a></p>
      </footer>
    </>
  );
}
