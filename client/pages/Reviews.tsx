const reviews = [
  {
    text: "Impeccable service and the most comfortable bed I've ever slept in.",
    author: "Sofia R.",
  },
  {
    text: "The rooftop pool alone is worth the stay. Stunning views!",
    author: "Daniel K.",
  },
  {
    text: "Booking was effortless and the suite was spotless.",
    author: "Harper M.",
  },
  { text: "Fantastic location and very helpful staff.", author: "Owen P." },
];

import { useEffect } from "react";

export default function Reviews() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal')) as HTMLElement[];
    els.forEach((el, i) => setTimeout(() => el.classList.add('show'), i * 60));
  }, []);

  return (
    <div className="pt-20">
      <div className="container py-12">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-3xl"
        >
          Guest Reviews
        </motion.h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          Real stories from real guests. We value every review and use feedback
          to improve.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <motion.figure
              key={r.author}
              className="rounded-2xl border bg-card p-6"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <blockquote className="text-sm leading-relaxed">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-muted-foreground">
                — {r.author}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </div>
  );
}
