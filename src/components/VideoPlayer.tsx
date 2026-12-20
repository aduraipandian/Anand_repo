"use client";

import { useEffect, useState } from "react";
import { videoFrames } from "@/lib/lesson";

export function VideoPlayer() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = videoFrames[index];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => {
        if (current >= videoFrames.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  return (
    <section className="video-player" aria-label="Compounding lesson video">
      <div className="video-frame">
        <img src={frame.image} alt={frame.alt} />
      </div>
      <div className="slide-side">
      <p className="video-line lede">{frame.line}</p>
      <p className="note">
        Scene {index + 1} of {videoFrames.length}
      </p>
      <div className="controls">
        <button
          className="button secondary"
          type="button"
          onClick={() => {
            setPlaying(false);
            setIndex((current) => Math.max(0, current - 1));
          }}
        >
          Previous
        </button>
        <button
          className="button"
          type="button"
          onClick={() => {
            if (index >= videoFrames.length - 1) {
              setIndex(0);
            }
            setPlaying((value) => !value);
          }}
        >
          {playing ? "Pause" : index >= videoFrames.length - 1 ? "Play again" : "Play"}
        </button>
        <button
          className="button secondary"
          type="button"
          onClick={() => {
            setPlaying(false);
            setIndex((current) => Math.min(videoFrames.length - 1, current + 1));
          }}
        >
          Next
        </button>
      </div>
      </div>
    </section>
  );
}
