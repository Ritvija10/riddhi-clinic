"use client";
import { reviews } from "@/data/content";
import Marquee from "./Marquee";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="reviews" className="reviews">
      <div className="pad">
        <Reveal><h2 className="display">Thoughtful care.<br />Healthier skin.</h2></Reveal>
      </div>
      <Marquee duration={70}>
        {reviews.map((r) => (
          <figure className="review" key={r.name}>
            <q>{r.quote}</q>
            <figcaption><b>{r.name}</b><span>{r.meta}</span></figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
