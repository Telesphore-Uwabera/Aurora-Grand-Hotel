import { Link } from "react-router-dom";
import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

const eventSpaces = [
  {
    name: "Aurora Ballroom",
    capacity: "Up to 320 guests",
    image:
      "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    description:
      "Dramatic chandeliers, customizable lighting, and modular staging ideal for galas and weddings.",
    inclusions: ["LED wall backdrop", "Dedicated green room", "Multi-camera AV suite"],
  },
  {
    name: "Skyline Pavilion",
    capacity: "Up to 120 guests",
    image:
      "https://images.pexels.com/photos/1704118/pexels-photo-1704118.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    description:
      "Glass-enclosed rooftop with retractable roof panels for open-air cocktails and ceremonies.",
    inclusions: ["360° city views", "Outdoor fire tables", "Curated lounge seating"],
  },
  {
    name: "Executive Boardroom",
    capacity: "Up to 18 guests",
    image:
      "https://images.pexels.com/photos/3183171/pexels-photo-3183171.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    description:
      "State-of-the-art boardroom with integrated conferencing technology and designer furnishings.",
    inclusions: ["Dual 8K displays", "Acoustic paneling", "Private refreshment pantry"],
  },
];

export default function Events() {
  useReveal({ stagger: 70 });

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-50 via-white to-blue-100 py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-4 reveal" data-reveal-order="0">
            <p className="text-xs uppercase tracking-[0.45em] text-blue-500">
              Meetings & Celebrations
            </p>
            <h1 className="font-serif text-4xl text-slate-900 md:text-5xl">Elevated Events</h1>
            <p className="text-slate-600">
              Host inspired gatherings with versatile venues, custom culinary programs, and
              a dedicated planning team. From global conferences to intimate ceremonies, the
              Aurora Grand delivers flawless execution.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Submit RFP
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center rounded-full border border-blue-200 px-5 py-3 text-sm text-blue-700 transition hover:-translate-y-0.5 hover:border-blue-400"
              >
                View Past Events
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-blue-900/90 to-blue-600/70 p-8 text-white reveal" data-reveal-order="1">
            <h2 className="font-serif text-2xl">Dedicated Planning</h2>
            <p className="mt-3 text-white/80">
              Partner with a senior event strategist, culinary designer, and technical
              director to fine-tune every detail—site visits, décor mockups, run-of-show, and
              on-site wow moments.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li>• Multi-day conference coordination</li>
              <li>• Bridal suites & milestone celebration packages</li>
              <li>• Hybrid event production & livestream support</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-100 via-white to-indigo-200 py-16 md:py-24">
        <div className="container grid gap-10 md:grid-cols-3">
          {eventSpaces.map((space, index) => (
            <article
              key={space.name}
              className="overflow-hidden rounded-3xl border border-blue-200 bg-white/85 shadow-md transition hover:-translate-y-2 hover:bg-white reveal"
              data-reveal-order={index + 2}
            >
              <div className="relative aspect-[4/3]">
                <ImageWithFallback
                  src={space.image}
                  alt={space.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue-700 shadow">
                  {space.capacity}
                </span>
              </div>
              <div className="space-y-4 p-6">
                <div>
                  <h2 className="font-serif text-2xl text-slate-900">{space.name}</h2>
                  <p className="mt-2 text-slate-600">{space.description}</p>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {space.inclusions.map((inclusion) => (
                    <li key={inclusion} className="flex items-center gap-2">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
                      <span>{inclusion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-blue-500/30 bg-slate-900/80 p-8 text-white shadow-xl reveal" data-reveal-order="5">
            <h3 className="font-serif text-2xl">Technology & Production</h3>
            <p className="mt-3 text-slate-300">
              Integrated audiovisual solutions support hybrid programming with seamless
              streaming, multi-language translation, and interactive experiences.
            </p>
            <div className="mt-5 grid gap-4 text-sm text-slate-300">
              <p>• 5G-ready infrastructure and redundant connectivity</p>
              <p>• Dedicated control room with broadcast-quality switching</p>
              <p>• Interactive display walls and digital signage packages</p>
            </div>
          </div>
          <div className="rounded-3xl border border-blue-500/30 bg-slate-900/60 p-8 text-white shadow-inner reveal" data-reveal-order="6">
            <h3 className="font-serif text-2xl">Culinary Collaboration</h3>
            <p className="mt-3 text-slate-300">
              Tailor menus with our culinary team—from elevated tasting menus to themed
              stations and plant-forward dining. Tastings available upon request.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>• Bespoke wine pairings and craft cocktail bars</li>
              <li>• Regional and international specialty menus</li>
              <li>• Dietary customization with dedicated nutritionist</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

