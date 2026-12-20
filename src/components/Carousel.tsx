"use client";

import { useState } from "react";
import { carouselSlides } from "@/lib/lesson";

export function Carousel() {
  const [index, setIndex] = useState(0);
  const slide = carouselSlides[index];

  function go(next: number) {
    const total = carouselSlides.length;
    setIndex((next + total) % total);
  }

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label="Compounding lesson carousel">
      <img src={slide.image} alt={slide.alt} />
      <div className="slide-side">
        <div className="slide-copy">
          <p className="eyebrow">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <p className="lede">{slide.body}</p>
        </div>
        <div className="controls">
          <button className="button secondary" type="button" onClick={() => go(index - 1)}>
            Previous
          </button>
          <div className="dots" aria-label="Slides">
            {carouselSlides.map((item, slideIndex) => (
              <button
                key={item.title}
                className="dot"
                type="button"
                aria-label={`Go to slide ${slideIndex + 1}`}
                aria-current={slideIndex === index}
                onClick={() => setIndex(slideIndex)}
              />
            ))}
          </div>
          <button className="button" type="button" onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
