import { BookingBar } from "@/components/BookingBar";
import useReveal from "@/hooks/use-reveal";
import { CalendarRange, ShieldCheck, LifeBuoy } from "lucide-react";

export default function Booking() {
  useReveal({ stagger: 60 });
  const infoCards = [
    {
      title: "Check-in / Check-out",
      body: "Flexible times available on request.",
      icon: CalendarRange,
    },
    {
      title: "Payments & Policies",
      body: "Secure payment and transparent cancellation policy.",
      icon: ShieldCheck,
    },
    {
      title: "Need Help?",
      body: "Contact bookings at booking@auroragrand.com",
      icon: LifeBuoy,
    },
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-50 via-white to-indigo-100 py-12">
        <div className="container">
          <div className="reveal space-y-3" data-reveal-order="0">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.45em] text-indigo-600">
              Plan your stay
            </span>
            <h1 className="font-serif text-4xl text-slate-900 md:text-5xl">Make a Reservation</h1>
            <p className="max-w-xl text-slate-600">
              Select dates, guests, and any promo codes. Our secure booking engine will guide you
              through the process.
            </p>
          </div>

          <div
            className="reveal mt-8 rounded-[2.5rem] bg-gradient-to-r from-indigo-200/40 via-white to-indigo-200/40 p-[2px]"
            data-reveal-order="1"
          >
            <div className="rounded-[2.35rem] bg-white/60 p-1">
              <BookingBar tone="surface" className="w-full" />
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {infoCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="reveal group relative overflow-hidden rounded-[1.8rem] border border-indigo-200 bg-white/85 p-6 shadow-lg transition hover:-translate-y-2 hover:bg-white"
                  data-reveal-order={index + 2}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 via-transparent to-blue-200 opacity-0 transition group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-600 shadow-inner">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{card.title}</h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.35em] text-indigo-500/70">
                          {index === 0 ? "Arrival" : index === 1 ? "Peace of mind" : "Concierge"}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-indigo-500 group-hover:text-indigo-600">
                      24/7
                    </span>
                  </div>
                  <p className="relative mt-4 text-sm text-slate-600">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 md:py-24">
        <div className="container grid gap-8 text-white md:grid-cols-2">
          <div className="reveal space-y-3" data-reveal-order="5">
            <span className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-300">
              Concierge assurance
            </span>
            <h2 className="font-serif text-3xl md:text-4xl">Your booking concierge</h2>
            <p className="text-slate-300">
              Need personalised assistance? Our team crafts itineraries, handles group blocks, and
              secures exclusive upgrades tailored to your journey.
            </p>
          </div>
          <div className="grid gap-4 text-sm text-slate-300">
            {["Group reservations for events up to 150 guests", "Dedicated corporate travel desk with invoicing", "Pre-arrival amenity planning and room customisation"].map((item, idx) => (
              <div
                key={item}
                className="reveal rounded-2xl border border-blue-500/30 bg-slate-900/80 p-5"
                data-reveal-order={6 + idx}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
