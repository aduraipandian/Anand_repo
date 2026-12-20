import { lesson } from "@/lib/lesson";

export default function SketchPage() {
  return (
    <main>
      <p className="eyebrow">Sketch</p>
      <h1>Two stacks at 60</h1>
      <figure className="sketch-frame">
        <img src="/images/rupee/totals.jpg" alt="A tall coin stack beside a much shorter coin stack" />
        <figcaption className="caption">
          Person A stops at 30. Person B keeps going to 60. The taller stack is Person A.
        </figcaption>
      </figure>
      <section className="card">
        <p className="lede">
          Person A: {lesson.answerA}. Person B: {lesson.answerB}.
        </p>
        <p className="note">Below about 6.1% a year, Person B finishes ahead. Illustration, not a promise.</p>
      </section>
    </main>
  );
}
