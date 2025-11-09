import useReveal from "@/hooks/use-reveal";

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

export default function Reviews() {
  useReveal({ stagger: 65 });

  return (
    <div className="pt-20">
      <div className="container py-12">
        <div className="reveal" data-reveal-order="0">
          <h1 className="font-serif text-3xl">Guest Reviews</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Real stories from real guests. We value every review and use feedback to improve.
          </p>
        </div>

        <div
          className="reveal mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          data-reveal-order="1"
        >
          {reviews.map((r, index) => (
            <figure
              key={r.author}
              className="reveal rounded-2xl border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
              data-reveal-order={`1.${index}`}
            >
              <blockquote className="text-sm leading-relaxed">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-muted-foreground">
                — {r.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
