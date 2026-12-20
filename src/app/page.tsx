import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

const topics = [
  { title: "Money Basics", line: "Picture later", ready: false, icon: "/images/rupee/icon-coins.jpg" },
  { title: "Investing", line: "One compounding picture", ready: true, icon: "/images/rupee/totals.jpg" },
  { title: "Loans & Debt", line: "Picture later", ready: false, icon: "/images/rupee/icon-house.jpg" },
  { title: "Tax & Savings", line: "Picture later", ready: false, icon: "/images/rupee/icon-tax.jpg" },
  { title: "Retirement", line: "Picture later", ready: false, icon: "/images/rupee/icon-piggy.jpg" },
  { title: "Protection", line: "Picture later", ready: false, icon: "/images/rupee/icon-shield.jpg" },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero rupee-hero">
        <div>
          <h1>
            Make sense of your <span className="mark">money.</span>
          </h1>
          <p className="lede">Big financial ideas. Little pictures.</p>
          <div className="actions">
            <Link className="button" href="/compound">
              See the one example
            </Link>
          </div>
        </div>
        <img src="/images/rupee/hero.jpg" alt="A person thinking about a home, savings, growth, and protection" />
      </section>

      <section id="topics">
        <h2>Explore by topic</h2>
        <div className="topic-grid">
          {topics.map((topic) =>
            topic.ready ? (
              <Link className="topic-card" href="/compound" key={topic.title}>
                <img src="/images/rupee/totals.jpg" alt="" />
                <strong>{topic.title}</strong>
                <span>{topic.line}</span>
              </Link>
            ) : (
              <div className="topic-card muted-card" key={topic.title}>
                <img className="topic-icon" src={topic.icon} alt="" />
                <strong>{topic.title}</strong>
                <span>{topic.line}</span>
              </div>
            ),
          )}
        </div>
      </section>

      <section>
        <h2>The one explanation</h2>
        <Link className="feature-card" href="/compound">
          <img src="/images/rupee/totals.jpg" alt="A tall coin stack beside a shorter coin stack" />
          <div>
            <strong>Who finishes with more?</strong>
            <span>Person A stops at 30. Person B keeps going to 60.</span>
          </div>
        </Link>
      </section>

      <NewsletterForm />
    </main>
  );
}
