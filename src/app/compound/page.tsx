import Link from "next/link";
import { lesson } from "@/lib/lesson";

const panels = [
  {
    image: "/images/rupee/start-early.jpg",
    alt: "A young person adds coins to a jar as calendar pages pass",
    label: "Age 20 to 30",
    line: "Person A invests Rs 1 lakh a month.",
  },
  {
    image: "/images/rupee/stops-growing.jpg",
    alt: "A person rests while a tall stack of coins keeps growing",
    label: "Age 30",
    line: "Person A stops. The money keeps growing.",
  },
  {
    image: "/images/rupee/start-late.jpg",
    alt: "A person starts later and adds coins to a jar",
    label: "Age 30 to 60",
    line: "Person B invests Rs 1 lakh a month.",
  },
  {
    image: "/images/rupee/totals.jpg",
    alt: "A tall coin stack beside a much shorter coin stack",
    label: "Age 60",
    line: "Person A finishes with the taller stack.",
  },
];

export default function CompoundPage() {
  return (
    <main className="article">
      <p className="eyebrow">Investing · one picture story</p>
      <h1>Who finishes with more?</h1>
      <p className="lede">{lesson.question}</p>

      <div className="picture-grid">
        {panels.map((panel) => (
          <figure className="picture-card" key={panel.label}>
            <img src={panel.image} alt={panel.alt} />
            <figcaption>
              <strong>{panel.label}</strong>
              <span>{panel.line}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <section className="result-row">
        <div className="result-pill">
          <span>Person A · saved 10 years</span>
          <strong>{lesson.answerA}</strong>
        </div>
        <div className="result-pill">
          <span>Person B · saved 30 years</span>
          <strong>{lesson.answerB}</strong>
        </div>
      </section>

      <p className="note">
        At a 12% yearly illustration, Person A finishes with more. Below about 6.1% a year, Person B
        finishes ahead. This is an illustration, not a promise.
      </p>

      <div className="actions">
        <Link className="button secondary" href="/sketch">
          Sketch
        </Link>
        <Link className="button secondary" href="/carousel">
          Carousel
        </Link>
        <Link className="button secondary" href="/video">
          Pictures in order
        </Link>
      </div>
    </main>
  );
}
