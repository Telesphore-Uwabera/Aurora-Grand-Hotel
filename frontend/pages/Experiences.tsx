import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

const experiences = [
  {
    title: "Architecture Walk",
    description:
      "Discover the city’s iconic skyline with a private guide, including behind-the-scenes access to landmark buildings.",
    image:
      "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    duration: "2.5 hours",
    intensity: "Leisurely",
  },
  {
    title: "Gourmet Market Tour",
    description:
      "Sample artisan produce and learn local culinary stories with our chef, finishing with a cooking demonstration.",
    image:
      "https://images.pexels.com/photos/5639331/pexels-photo-5639331.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    duration: "3 hours",
    intensity: "Moderate",
  },
  {
    title: "Sunrise Rooftop Yoga",
    description:
      "Calming Vinyasa on our rooftop terrace overlooking the city, followed by a wellness breakfast infusion.",
    image:
      "https://images.pexels.com/photos/4397878/pexels-photo-4397878.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    duration: "1 hour",
    intensity: "Gentle",
  },
];

export default function Experiences() {
  useReveal({ stagger: 70 });

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-50 via-white to-blue-100 py-16 md:py-24">
        <div className="container grid gap-10 md:grid-cols-[1.05fr_1fr]">
          <div className="space-y-4 reveal" data-reveal-order="0">
            <p className="text-xs uppercase tracking-[0.32em] text-primary">
              Experiences
            </p>
            <h1 className="font-serif text-4xl text-slate-900 md:text-5xl">
              Curated Moments, Crafted Memories
            </h1>
            <p className="text-slate-600">
              Explore the city and beyond with guided adventures, immersive workshops, and
              behind-the-scenes encounters curated exclusively for Aurora Grand guests.
            </p>
            <p className="text-slate-600">
              Our concierge team personalizes itineraries based on your interests. Whether
              you’re chasing adrenaline or seeking restorative calm, every experience is
              thoughtfully designed and seamlessly managed.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-blue-900/85 to-blue-600/60 p-8 text-white reveal" data-reveal-order="1">
            <h2 className="font-serif text-2xl">Signature Concierge</h2>
            <p className="mt-3 text-white/80">
              A dedicated lifestyle curator is available 24/7 to coordinate reservations,
              secure exclusive access, and tailor your stay in real-time.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li>• Priority access to sold-out shows and gallery previews</li>
              <li>• Custom wellness consultations and in-suite treatments</li>
              <li>• Helicopter transfers and luxury vehicle charters</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-100 py-16 md:py-24">
        <div className="container grid gap-10 md:grid-cols-3">
          {experiences.map((experience, index) => (
            <article
              key={experience.title}
              className="overflow-hidden rounded-3xl border border-blue-200 bg-white/85 shadow-md transition hover:-translate-y-2 hover:bg-white reveal"
              data-reveal-order={index + 2}
            >
              <div className="relative aspect-[4/3]">
                <ImageWithFallback
                  src={experience.image}
                  alt={experience.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 to-transparent" />
              </div>
              <div className="space-y-4 p-6">
                <div>
                  <h2 className="font-serif text-2xl text-slate-900">{experience.title}</h2>
                  <p className="mt-2 text-slate-600">{experience.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase text-blue-700">
                  <span className="rounded-full bg-blue-100 px-3 py-1">
                    Duration: {experience.duration}
                  </span>
                  <span className="rounded-full bg-blue-100 px-3 py-1">
                    Intensity: {experience.intensity}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 reveal" data-reveal-order="5">
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-300">
              Seasonal highlights
            </span>
            <h2 className="font-serif text-3xl text-white md:text-4xl">Seasonal Highlights</h2>
            <p className="text-slate-300">
              Each season brings fresh itineraries—think rooftop cinema nights in summer,
              art district gallery crawls in autumn, and candlelit spa rituals in winter.
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>• Winter: Fireside tasting menus & après-ski spa therapies</li>
              <li>• Spring: Botanical garden tours with resident horticulturist</li>
              <li>• Summer: Yacht charter sunsets & open-air cinema screenings</li>
              <li>• Autumn: Artisan market trails & private museum salons</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-blue-500/30 bg-slate-900/80 p-8 text-white shadow-xl reveal" data-reveal-order="6">
            <h3 className="font-serif text-2xl">Tailor Your Journey</h3>
            <p className="mt-3 text-slate-300">
              Share your interests with our concierge team 48 hours before arrival and
              receive a personalized itinerary complete with reservations, transportation,
              and insider recommendations.
            </p>
            <div className="mt-6 grid gap-4 text-sm text-slate-300">
              <div>
                <span className="font-semibold text-white">Adventure:</span> Hot-air balloon
                rides, coastal kayaking, mountain treks.
              </div>
              <div>
                <span className="font-semibold text-white">Culture:</span> Private
                museum tours, artisan ateliers, theatre backstage access.
              </div>
              <div>
                <span className="font-semibold text-white">Wellness:</span> Forest
                bathing, breathwork workshops, nutrition consultations.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

