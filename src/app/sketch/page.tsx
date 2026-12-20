import { lesson } from "@/lib/lesson";

export default function SketchPage() {
  return (
    <main>
      <p className="eyebrow">Sketch</p>
      <h1>Two groves, one surprise</h1>
      <p className="lede">
        The picture is a village metaphor. The person resting under the large tree stands for the
        early start. The person still planting stands for the later start.
      </p>
      <figure className="sketch-frame">
        <img
          src="/images/sketch-two-groves.jpg"
          alt="A person rests under a large riverside tree while another person plants a row of smaller trees"
        />
        <figcaption className="caption">
          Person A plants for ten years, then rests. The trees keep growing. Person B starts later and
          plants for thirty years.
        </figcaption>
      </figure>
      <section className="card">
        <h2>The answer</h2>
        <p className="lede">
          Person A finishes with more. In the 12% illustration, Person A has {lesson.answerA} at 60.
          Person B has {lesson.answerB}.
        </p>
        <p className="note">{lesson.caveat}</p>
        <p className="note">{lesson.smallerAmounts}</p>
      </section>
    </main>
  );
}
