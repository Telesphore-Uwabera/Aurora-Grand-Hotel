import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

const experiences = [
  {
    title: "Architecture Walk",
    description:
      "Discover the city’s iconic skyline with a private guide, including behind-the-scenes access to landmark buildings.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2069&auto=format&fit=crop",
    duration: "2.5 hours",
    intensity: "Leisurely",
  },
  {
    title: "Gourmet Market Tour",
    description:
      "Sample artisan produce and learn local culinary stories with our chef, finishing with a cooking demonstration.",
    image:
      "https://images.unsplash.com/photo-1523365280197-f1783db9fe62?q=80&w=2069&auto=format&fit=crop",
    duration: "3 hours",
    intensity: "Moderate",
  },
  {
    title: "Sunrise Rooftop Yoga",
    description:
      "Calming Vinyasa on our rooftop terrace overlooking the city, followed by a wellness breakfast infusion.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    duration: "1 hour",
    intensity: "Gentle",
  },
];

export default function Experiences() {
  useReveal({ stagger: 70 });

  return (
    <div className="pt-20">
      <section className="container py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1.05fr_1fr]">
          <div className="space-y-4 reveal" data-reveal-order="0">
            <p className="text-xs uppercase tracking-[0.32em] text-primary">
              Experiences
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground">
              Curated Moments, Crafted Memories
            </h1>
            <p className="text-muted-foreground">
              Explore the city and beyond with guided adventures, immersive workshops, and
              behind-the-scenes encounters curated exclusively for Aurora Grand guests.
            </p>
            <p className="text-muted-foreground">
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

      <section className="bg-muted/40 py-16 md:py-24">
        <div className="container grid gap-10 md:grid-cols-3">
          {experiences.map((experience, index) => (
            <article
              key={experience.title}
              className="overflow-hidden rounded-3xl border bg-card shadow-sm reveal"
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
                  <h2 className="font-serif text-2xl">{experience.title}</h2>
                  <p className="mt-2 text-muted-foreground">{experience.description}</p>
                </div>
                <div className="flex items-center gap-4 text-xs uppercase text-muted-foreground">
                  <span className="rounded-full bg-muted px-3 py-1">
                    Duration: {experience.duration}
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1">
                    Intensity: {experience.intensity}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 reveal" data-reveal-order="5">
            <h2 className="font-serif text-3xl">Seasonal Highlights</h2>
            <p className="text-muted-foreground">
              Each season brings fresh itineraries—think rooftop cinema nights in summer,
              art district gallery crawls in autumn, and candlelit spa rituals in winter.
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>• Winter: Fireside tasting menus & après-ski spa therapies</li>
              <li>• Spring: Botanical garden tours with resident horticulturist</li>
              <li>• Summer: Yacht charter sunsets & open-air cinema screenings</li>
              <li>• Autumn: Artisan market trails & private museum salons</li>
            </ul>
          </div>
          <div className="rounded-3xl border bg-card p-8 shadow-sm reveal" data-reveal-order="6">
            <h3 className="font-serif text-2xl">Tailor Your Journey</h3>
            <p className="mt-3 text-muted-foreground">
              Share your interests with our concierge team 48 hours before arrival and
              receive a personalized itinerary complete with reservations, transportation,
              and insider recommendations.
            </p>
            <div className="mt-6 grid gap-4 text-sm text-muted-foreground">
              <div>
                <span className="font-semibold text-foreground">Adventure:</span> Hot-air
                balloon rides, coastal kayaking, mountain treks.
              </div>
              <div>
                <span className="font-semibold text-foreground">Culture:</span> Private
                museum tours, artisan ateliers, theatre backstage access.
              </div>
              <div>
                <span className="font-semibold text-foreground">Wellness:</span> Forest
                bathing, breathwork workshops, nutrition consultations.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

