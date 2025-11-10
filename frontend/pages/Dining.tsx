import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

const venues = [
  {
    name: "Celestial Table",
    description:
      "Panoramic fine dining with a seasonal tasting menu, crafted by Michelin-trained chefs and sourced from local farms.",
    image:
      "https://images.pexels.com/photos/3298637/pexels-photo-3298637.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    highlights: ["8-course tasting", "Wine pairing library", "Chef’s counter", "Skyline views"],
  },
  {
    name: "Aurora Lounge",
    description:
      "Signature cocktails, live jazz, and a curated tapas list ideal for pre-dinner gatherings or late-night unwinding.",
    image:
      "https://images.pexels.com/photos/5531558/pexels-photo-5531558.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    highlights: ["Mixology lab", "Seasonal tapas", "Weekly live sets", "Private booths"],
  },
  {
    name: "Dawn & Dusk Café",
    description:
      "A sun-drenched atrium offering barista-crafted coffee, patisserie, and fresh breakfast bowls throughout the day.",
    image:
      "https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    highlights: ["Single-origin espresso", "Artisanal pastries", "Healthy bowls", "Outdoor terrace"],
  },
];

export default function Dining() {
  useReveal({ stagger: 80 });

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.pexels.com/photos/5531554/pexels-photo-5531554.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
            alt="Fine dining restaurant interior"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-950/70" />
        </div>
        <div className="relative">
          <div className="container grid min-h-[60vh] place-items-center py-16 text-center text-white">
            <div className="max-w-3xl space-y-5 reveal" data-reveal-order="0">
              <p className="text-xs uppercase tracking-[0.32em] text-white/60">
                Culinary Experiences
              </p>
              <h1 className="font-serif text-4xl md:text-5xl">Dining at Aurora Grand</h1>
              <p className="text-white/80">
                From sunrise espresso rituals to moonlit tasting menus, discover venues that
                celebrate global flavors and local terroir. Each space is designed to capture
                the hotel’s spirit of contemporary luxury.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-amber-50 via-white to-rose-100 py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12">
            {venues.map((venue, index) => (
              <article
                key={venue.name}
                className="grid items-center gap-8 rounded-3xl border border-amber-200 bg-white/80 p-6 shadow-md transition hover:-translate-y-2 md:grid-cols-[1.05fr_1fr] md:p-10 reveal"
                data-reveal-order={index + 1}
              >
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl text-foreground">{venue.name}</h2>
                  <p className="text-muted-foreground">{venue.description}</p>
                  <ul className="grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
                    {venue.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative overflow-hidden rounded-2xl">
                  <ImageWithFallback
                    src={venue.image}
                    alt={venue.name}
                    className="h-full w-full scale-105 object-cover transition-transform duration-[900ms] hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/20 to-transparent" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 reveal" data-reveal-order="4">
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-300">
              Signature pairings
            </span>
            <h2 className="font-serif text-3xl text-white md:text-4xl">Chef’s Table & Mixology Lab</h2>
            <p className="text-slate-300">
              Intimate experiences designed for culinary enthusiasts. Reserve the chef’s table
              to observe the artistry behind each course or join an immersive cocktail class
              led by our head mixologist.
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>• Seasonal chef’s table menu with sommelier pairings</li>
              <li>• Private cocktail workshops for groups up to 12 guests</li>
              <li>• Ingredient-focused masterclasses with local purveyors</li>
            </ul>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "In-Room Dining",
                copy: "24/7 service with tailored menus for wellness, comfort, and celebration.",
              },
              {
                title: "Garden Brunch",
                copy: "Weekend botanical brunch featuring live stations and acoustic sets.",
              },
              {
                title: "Private Catering",
                copy: "Custom menus for board meetings, weddings, and rooftop soirées.",
              },
              {
                title: "Wine Cellar",
                copy: "Curated global selection with rare vintages and tasting flights.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-blue-500/30 bg-slate-900/80 p-6 text-white shadow-lg reveal"
                data-reveal-order={5 + idx}
              >
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

