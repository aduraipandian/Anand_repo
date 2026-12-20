import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { lesson } from "@/lib/lesson";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">One example</p>
          <h1>{lesson.title}</h1>
          <p className="lede">{lesson.question}</p>
        </div>
        <img src="/images/hero-village.jpg" alt="A riverside village with a banyan tree, fields, and tiled cottages" />
      </section>

      <section className="panel">
        <div className="answer-box">
          <div className="stat">
            Person A, saved 10 years
            <strong>{lesson.answerA}</strong>
            Deposited {lesson.depositedA}
          </div>
          <div className="stat">
            Person B, saved 30 years
            <strong>{lesson.answerB}</strong>
            Deposited {lesson.depositedB}
          </div>
        </div>
        <p className="note">
          At a 12% yearly illustration, Person A finishes with more. {lesson.caveat} {lesson.smallerAmounts}
        </p>
        <div className="actions">
          <Link className="button" href="/sketch">
            See the sketch
          </Link>
          <Link className="button secondary" href="/carousel">
            Open the carousel
          </Link>
          <Link className="button secondary" href="/video">
            Play the sequence
          </Link>
        </div>
      </section>

      <NewsletterForm />

      <section className="disclaimer card">
        <h2>How to read the numbers</h2>
        <p className="note">Assumptions: {lesson.assumptions}</p>
        <p className="note">This is education, not personal investment advice.</p>
      </section>
    </main>
  );
}
