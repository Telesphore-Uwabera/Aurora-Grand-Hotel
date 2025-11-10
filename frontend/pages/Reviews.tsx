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
  {
    text: "Our family suite felt like a second home—spacious, spotless, and thoughtful.", 
    author: "The Martins",
  },
  {
    text: "Loved the concierge team; they secured last-minute theatre seats and dinner reservations.",
    author: "Priya S.",
  },
];

export default function Reviews() {
  useReveal({ stagger: 65 });

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-[url('https://images.pexels.com/photos/1454810/pexels-photo-1454810.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1')] bg-cover bg-center opacity-30" />
        </div>
        <div className="relative">
          <div className="container grid gap-6 py-16 text-white md:grid-cols-[0.6fr_1.4fr]">
            <div className="space-y-4 reveal" data-reveal-order="0">
              <span className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-300">
                Guest reflections
              </span>
              <h1 className="font-serif text-4xl md:text-5xl">Guest Reviews</h1>
              <p className="max-w-xl text-slate-200">
                Real stories from real guests. We cultivate feedback to continuously elevate every
                stay—from pillow menus to private excursions.
              </p>
            </div>
            <div
              className="reveal grid gap-6 md:grid-cols-2"
              data-reveal-order="1"
            >
              {reviews.slice(0, 4).map((r, index) => (
                <figure
                  key={r.author}
                  className="rounded-3xl border border-blue-500/30 bg-slate-900/70 p-6 text-slate-200 shadow-xl transition hover:-translate-y-2 hover:border-blue-400/50"
                  data-reveal-order={`1.${index}`}
                >
                  <span className="text-3xl text-blue-400">“</span>
                  <blockquote className="text-sm leading-relaxed">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-4 text-xs uppercase tracking-[0.3em] text-blue-300">
                    {r.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-50 via-white to-blue-100 py-16 md:py-24">
        <div className="container">
          <div className="reveal max-w-2xl space-y-3" data-reveal-order="2">
            <span className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-500">
              More stories
            </span>
            <h2 className="font-serif text-3xl text-slate-900 md:text-4xl">
              Voices from recent stays
            </h2>
            <p className="text-slate-600">
              Hear from returning guests, business travellers, and families who made Aurora Grand
              their home base in the city.
            </p>
          </div>

          <div className="reveal mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal-order="3">
            {reviews.slice(4).map((r, index) => (
              <figure
                key={r.author}
                className="rounded-3xl border border-blue-200 bg-white/85 p-6 text-slate-700 shadow-md transition hover:-translate-y-2 hover:bg-white"
                data-reveal-order={`3.${index}`}
              >
                <blockquote className="text-sm leading-relaxed">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.3em] text-blue-500">
                  {r.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
