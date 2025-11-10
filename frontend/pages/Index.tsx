import { Link } from "react-router-dom";
import { BookingBar } from "@/components/BookingBar";
import { RoomCard } from "@/components/RoomCard";
import ImageWithFallback from "@/components/ImageWithFallback";
import { Reveal } from "@/components/animation/Reveal";
import { Sparkles, ArrowRight, Crown, MapPin, Clock, Star } from "lucide-react";

const heroMetrics = [
  {
    label: "Suites crafted for every stay",
    value: "120+",
    image:
      "https://images.pexels.com/photos/6585751/pexels-photo-6585751.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    label: "Guest satisfaction score",
    value: "4.9/5",
    image:
      "https://images.pexels.com/photos/925772/pexels-photo-925772.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    label: "Michelin-inspired dining venues",
    value: "3",
    image:
      "https://images.pexels.com/photos/5531557/pexels-photo-5531557.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
];

const amenityHighlights = [
  {
    title: "Rooftop Infinity Pool",
    desc: "Sunrise swims set against panoramic city views.",
    image:
      "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    title: "Aurora Wellness Spa",
    desc: "Holistic rituals from aromatherapy to signature massages.",
    image:
      "https://images.pexels.com/photos/6621376/pexels-photo-6621376.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    title: "Culinary Theatre",
    desc: "Chef-led degustation menus with wine pairings.",
    image:
      "https://images.pexels.com/photos/5531555/pexels-photo-5531555.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    title: "Curated City Transfer",
    desc: "Private chauffeurs and bespoke excursion itineraries.",
    image:
      "https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
];

const offers = [
  {
    title: "Stay 3, Indulge 4",
    desc: "Arrive midweek, enjoy a complimentary fourth night with breakfast.",
    tag: "Limited",
    image:
      "https://images.pexels.com/photos/5185575/pexels-photo-5185575.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    title: "Romance Under The Stars",
    desc: "Champagne welcome, floral styling, and private spa access.",
    tag: "Signature",
    image:
      "https://images.pexels.com/photos/5563471/pexels-photo-5563471.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
  {
    title: "Executive Retreat",
    desc: "Dedicated concierge, boardroom access, and chauffeured transfers.",
    tag: "Corporate",
    image:
      "https://images.pexels.com/photos/2451645/pexels-photo-2451645.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
  },
];

const testimonials = [
  {
    text: "The concierge curated a dream anniversary weekend—every detail was flawless.",
    author: "Olivia & Marco",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
  },
  {
    text: "Best hotel gym I’ve seen. The recovery lounge had me refreshed for meetings.",
    author: "Natalie R.",
    avatar:
      "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=400&auto=format&fit=crop",
  },
  {
    text: "Front-row tickets, private driver, chef’s table—they thought of everything.",
    author: "Jasper T.",
    avatar:
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=400&auto=format&fit=crop",
  },
];

export default function Index() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
            alt="Lobby with modern chandelier"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/85 via-blue-900/70 to-background/95" />
        </div>
        <div className="relative">
          <div className="container grid min-h-[78vh] items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6 text-white">
              <Reveal variant="fade">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80">
                  <img src="/aurora-icon.svg" alt="" className="h-5 w-5" />
                  Curated luxury in the heart of the city
                </div>
              </Reveal>
              <Reveal>
                <h1 className="font-serif text-4xl leading-tight md:text-6xl">
                  A sanctuary of design, gastronomy, and impeccable service.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-xl text-white/80 md:text-lg">
                  From skyline suites to immersive wellness journeys, Aurora Grand crafts
                  stays that feel personal. Settle into elevated comfort and awaken each
                  day to bespoke experiences tailored to you.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/booking"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:translate-y-[-2px] hover:shadow-xl"
                  >
                    Reserve your stay
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/rooms"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore suites
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 grid gap-4 text-sm text-white/70 sm:grid-cols-3">
                  {[
                    { icon: Crown, label: "Five-star concierge & butler services" },
                    { icon: MapPin, label: "Steps from theaters, galleries & boutiques" },
                    { icon: Clock, label: "24/7 private dining & wellness access" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon className="mt-1 h-5 w-5 text-primary" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="grid gap-4">
              {heroMetrics.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.08} variant="rise">
                  <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lg backdrop-blur transition hover:border-primary/50">
                    <ImageWithFallback
                      src={metric.image}
                      alt={metric.label}
                      className="absolute inset-0 h-full w-full object-cover opacity-70 transition group-hover:scale-105 group-hover:opacity-90"
                    />
                    <div className="relative space-y-1 p-6 text-white">
                      <p className="text-sm uppercase tracking-[0.3em] text-white/70">
                        {metric.label}
                      </p>
                      <div className="text-3xl font-semibold">{metric.value}</div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-background/60" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <div id="booking" className="container -mt-12 md:-mt-16">
          <BookingBar />
        </div>
      </section>

      {/* Rooms */}
      <section
        id="rooms"
        className="bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-20 md:py-28"
      >
        <div className="container space-y-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.45em] text-indigo-500">
                Suites & residences
              </span>
              <h2 className="font-serif text-4xl leading-tight text-slate-900 md:text-5xl">
                Light-filled rooms curated for downtime and discovery.
              </h2>
              <p className="text-slate-600 md:text-base">
                Floor-to-ceiling windows, bespoke furniture, and intuitive technology
                complement awe-inspiring skyline vistas. Each category is crafted with a
                signature mood—choose what resonates with your travel story.
              </p>
            </div>
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 px-6 py-2 text-sm font-semibold text-indigo-600 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-700"
            >
              View all residences
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <RoomCard
              image="https://images.pexels.com/photos/6585754/pexels-photo-6585754.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
              title="Deluxe King Room"
              price="$189"
              features={["Panoramic king bed", "Rainfall shower", "Nightly turndown", "55″ OLED"]}
              className="bg-white/80"
            />
            <RoomCard
              image="https://images.pexels.com/photos/462235/pexels-photo-462235.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
              title="Signature Corner Suite"
              price="$299"
              features={[
                "Wrap-around lounge",
                "Bespoke minibar",
                "Marble soaking tub",
                "Skyline terrace",
              ]}
              className="bg-white/80"
            />
            <RoomCard
              image="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
              title="Residence Loft"
              price="$389"
              features={[
                "Private dining area",
                "In-suite wellness tech",
                "Dedicated host",
                "Complimentary breakfast",
              ]}
              className="bg-white/80"
            />
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section
        id="amenities"
        className="bg-gradient-to-r from-emerald-50 via-white to-emerald-100 py-20 md:py-28"
      >
        <div className="container space-y-12">
          <Reveal className="grid gap-6 lg:grid-cols-[0.6fr_1fr] lg:items-center">
            <div className="rounded-3xl border border-emerald-200 bg-white/80 p-6 shadow-lg">
              <h2 className="font-serif text-3xl text-emerald-900 md:text-4xl">
                Wellness rituals, vibrant dining, and curated city adventures.
              </h2>
              <p className="mt-3 text-emerald-700">
                Choose from a constellation of amenities crafted to balance serenity and
                energy. From sunrise yoga to chef-led degustations, every moment is
                choreographed.
              </p>
              <Link
                to="/amenities"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:-translate-y-0.5 hover:border-emerald-500"
              >
                Explore amenities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {amenityHighlights.map((amenity, idx) => (
                <Reveal key={amenity.title} delay={idx * 0.05}>
                  <div className="group relative overflow-hidden rounded-3xl border border-emerald-200 bg-white/70 p-5 shadow transition hover:-translate-y-1.5 hover:bg-white">
                    <ImageWithFallback
                      src={amenity.image}
                      alt={amenity.title}
                      className="h-24 w-full rounded-2xl object-cover"
                    />
                    <h3 className="mt-4 font-semibold text-emerald-900">{amenity.title}</h3>
                    <p className="mt-1 text-sm text-emerald-700">{amenity.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-slate-950 py-20 md:py-28">
        <div className="container space-y-10 text-white">
          <Reveal className="space-y-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.5em] text-blue-300">
              Guest stories
            </span>
            <h2 className="font-serif text-4xl md:text-5xl">
              Moments that linger long after checkout.
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              Our guests share their Aurora journeys—from milestone celebrations to mindful
              business retreats. Your story is next.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, idx) => (
              <Reveal key={testimonial.author} delay={idx * 0.08}>
                <figure className="relative flex h-full flex-col gap-4 rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl transition hover:-translate-y-2 hover:border-blue-500/40">
                  <span className="absolute left-4 top-4 text-4xl text-blue-500">“</span>
                  <div className="flex items-center gap-3">
                    <ImageWithFallback
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-white">{testimonial.author}</p>
                      <div className="flex items-center gap-1 text-xs text-blue-300">
                        <Star className="h-3 w-3 fill-blue-300" />
                        5.0 stay score
                      </div>
                    </div>
                  </div>
                  <blockquote className="text-sm leading-relaxed text-slate-200">
                    “{testimonial.text}”
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offers */}
      <section
        id="offers"
        className="bg-gradient-to-br from-amber-50 via-white to-rose-50 py-20 md:py-28"
      >
        <div className="container space-y-12">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.45em] text-amber-500">
                Seasonal offers
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-amber-900">
                Crafted packages for romantic escapes, wellness resets, and corporate
                retreats.
              </h2>
              <p className="text-amber-700">
                Reserve directly for exclusive perks, guaranteed upgrades, and itineraries
                curated by our concierge.
              </p>
            </div>
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 rounded-full border border-amber-200 px-6 py-2 text-sm font-semibold text-amber-700 transition hover:-translate-y-0.5 hover:border-amber-400"
            >
              View all offers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {offers.map((offer, idx) => (
              <Reveal key={offer.title} delay={idx * 0.08}>
                <article className="group overflow-hidden rounded-3xl border border-amber-200 bg-white/80 shadow-lg transition hover:-translate-y-2 hover:bg-white">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={offer.image}
                      alt={offer.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 shadow">
                      {offer.tag}
                    </span>
                  </div>
                  <div className="space-y-3 p-6">
                    <h3 className="font-serif text-xl text-amber-900">{offer.title}</h3>
                    <p className="text-sm text-amber-700">{offer.desc}</p>
                    <Link
                      to="/booking"
                      className="inline-flex items-center gap-2 rounded-full bg-amber-500/90 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-500"
                    >
                      Claim this experience
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Local Info */}
      <section
        id="contact"
        className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-24 pt-12 text-white md:pb-32"
      >
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.5em] text-blue-300">
              Visit Aurora Grand
            </span>
            <h2 className="font-serif text-4xl md:text-5xl">
              Steps from the theatre district, moments from the waterfront.
            </h2>
            <p className="text-slate-200">
              Whether you’re joining us for a cultural weekend, business summit, or a
              restorative retreat, our concierge team ensures seamless arrivals and
              inspired itineraries. Reach out anytime—day or night.
            </p>
            <div className="grid gap-4 text-sm">
              <div className="rounded-2xl border border-blue-500/30 bg-white/5 p-5">
                <p className="font-semibold text-white">Aurora Grand Hotel</p>
                <p className="text-slate-200">
                  100 Aurora Avenue, Downtown Core, New York, NY 10001
                </p>
              </div>
              <div className="rounded-2xl border border-blue-500/30 bg-white/5 p-5">
                <p className="font-semibold text-white">Concierge Hotline</p>
                <p className="text-slate-200">
                  +1 (555) 012-3456 · concierge@auroragrand.com
                </p>
              </div>
              <div className="rounded-2xl border border-blue-500/30 bg-white/5 p-5">
                <p className="font-semibold text-white">Arrivals & Departures</p>
                <p className="text-slate-200">
                  Check-in: 3:00 PM · Check-out: 12:00 PM · 24/7 reception & luggage
                  service.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl border border-blue-500/30">
            <ImageWithFallback
              src="https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
              alt="City skyline near the hotel"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 text-sm text-white">
              <p className="font-semibold uppercase tracking-[0.3em] text-white/70">
                Concierge Tip
              </p>
              <p>
                Sunset cocktails on our rooftop lounge are followed by a curated theatre
                experience just three blocks away.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
