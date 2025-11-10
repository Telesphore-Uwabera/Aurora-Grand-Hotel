import { Link } from "react-router-dom";
import useReveal from "@/hooks/use-reveal";
import ImageWithFallback from "@/components/ImageWithFallback";

const offers = [
  {
    title: "Stay Longer, Save More",
    description:
      "Complimentary fourth night with breakfast for two and late checkout guaranteed.",
    image:
      "https://images.pexels.com/photos/2026453/pexels-photo-2026453.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    perks: ["Daily breakfast", "Late checkout", "Welcome amenity", "Flexible dates"],
    tag: "Best Value",
  },
  {
    title: "Wellness Escape",
    description:
      "Tailored spa rituals, healthy dining, and guided sunrise yoga on the terrace.",
    image:
      "https://images.pexels.com/photos/6621151/pexels-photo-6621151.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    perks: [
      "60-min signature massage",
      "Wellness tasting menu",
      "Personalized yoga session",
      "Hydrotherapy access",
    ],
    tag: "Signature",
  },
  {
    title: "Gastronomy Journey",
    description:
      "Culinary experiences curated by our executive chef, including a chef’s table dinner.",
    image:
      "https://images.pexels.com/photos/5531550/pexels-photo-5531550.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    perks: [
      "Chef’s table seating",
      "Wine pairing flight",
      "Kitchen tour",
      "Daily dining credit",
    ],
    tag: "Limited",
  },
];

export default function Offers() {
  useReveal({ stagger: 80 });

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-b from-blue-900/60 to-background py-16 md:py-20 text-white">
        <div className="container">
          <div className="max-w-2xl space-y-4 reveal" data-reveal-order="0">
            <p className="text-xs uppercase tracking-[0.32em] text-white/70">
              Packages & Exclusives
            </p>
            <h1 className="font-serif text-4xl md:text-5xl">Special Offers</h1>
            <p className="text-white/80">
              Unlock curated experiences tailored for every type of stay—from romantic
              escapes to extended business travel. Reserve directly for the best value and
              added privileges.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="inline-flex items-center rounded-full bg-white/90 px-5 py-3 text-sm font-semibold text-blue-900 hover:bg-white transition"
              >
                View Availability
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-white/40 px-5 py-3 text-sm hover:bg-white/10 transition"
              >
                Speak with Concierge
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-amber-50 via-white to-rose-100 py-16 md:py-24">
        <div className="container grid gap-10">
          {offers.map((offer, index) => (
            <article
              key={offer.title}
              className="grid gap-6 overflow-hidden rounded-3xl border border-amber-200 bg-white/85 shadow-md transition hover:-translate-y-2 lg:grid-cols-[1.1fr_1.2fr] reveal"
              data-reveal-order={index + 1}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full">
                <ImageWithFallback
                  src={offer.image}
                  alt={offer.title}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-amber-700 shadow">
                  {offer.tag}
                </span>
              </div>
              <div className="flex h-full flex-col justify-center gap-6 p-8">
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl text-amber-900">{offer.title}</h2>
                  <p className="text-amber-700">{offer.description}</p>
                  <ul className="grid gap-2 text-sm text-amber-700">
                    {offer.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <span className="mt-[6px] inline-block h-2 w-2 rounded-full bg-amber-500" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/booking"
                    className="inline-flex items-center rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-400 transition"
                  >
                    Book This Offer
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center rounded-xl border border-amber-200 px-5 py-2.5 text-sm text-amber-800 hover:bg-amber-100 transition"
                  >
                    Request Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 md:py-24">
        <div className="container grid gap-8 md:grid-cols-[1.1fr_1fr]">
          <div className="reveal space-y-3 text-white" data-reveal-order="4">
            <span className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-300">
              Tailored gatherings
            </span>
            <h2 className="font-serif text-3xl md:text-4xl">Private Celebrations</h2>
            <p className="mt-3 text-slate-300">
              Celebrate milestones with bespoke décor, custom menus, and a dedicated
              planning team. From engagements to corporate retreats, every detail is
              curated around your story.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>• Rooftop proposals with photographer coordination</li>
              <li>• Executive boardroom with integrated conferencing</li>
              <li>• Custom floral styling and entertainment booking</li>
              <li>• VIP transfers and private check-in lounge</li>
            </ul>
            <Link
              to="/events"
              className="mt-6 inline-flex items-center rounded-full bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-400 transition"
            >
              Explore Event Services
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "Extended Stays",
                copy: "Preferential monthly rates with housekeeping, laundry, and business concierge.",
              },
              {
                title: "Family Experiences",
                copy: "Connecting rooms, kids’ amenities, and curated itineraries for all ages.",
              },
              {
                title: "Loyalty Benefits",
                copy: "Earn upgrade credits, dining privileges, and spa access with every stay.",
              },
              {
                title: "Corporate Accounts",
                copy: "Negotiated rates, expense reporting, and dedicated booking channels.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-blue-500/30 bg-slate-900/80 p-6 text-white shadow-xl reveal"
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

