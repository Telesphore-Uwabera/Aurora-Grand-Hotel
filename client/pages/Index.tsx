import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookingBar } from "@/components/BookingBar";
import { RoomCard } from "@/components/RoomCard";
import ImageWithFallback from "@/components/ImageWithFallback";
import { motion } from "framer-motion";

export default function Index() {
  useEffect(() => {
    // Preload hero image for smooth appearance
    const img = new Image();
    img.src =
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop";
  }, []);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury hotel lobby with modern design"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
        </div>

        <div className="relative">
          <div className="container grid min-h-[70vh] items-end pb-8 md:min-h-[78vh]">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl text-white"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-white/80">
                City • Luxury • Comfort
              </p>
              <h1 className="font-serif text-4xl leading-tight md:text-6xl">
                Aurora Grand Hotel
              </h1>
              <p className="mt-3 text-white/85 md:text-lg">
                Experience timeless elegance and contemporary comfort. High
                quality visuals, fast performance, and a seamless booking
                experience.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/booking"
                  className="inline-flex items-center rounded-full bg-primary px-5 py-3 text-primary-foreground font-semibold hover:opacity-90"
                >
                  Book Now
                </Link>
                <Link
                  to="/rooms"
                  className="inline-flex items-center rounded-full border border-white/30 px-5 py-3 text-white hover:bg-white/10"
                >
                  Explore Rooms
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <div id="booking" className="container -mt-10 md:-mt-14">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <BookingBar />
          </motion.div>
        </div>
      </section>

      {/* Rooms */}
      <motion.section
        id="rooms"
        className="container py-16 md:py-24"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Rooms & Suites</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Beautifully appointed spaces with premium linens, rainfall
              showers, and skyline views.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <RoomCard
            image="https://images.unsplash.com/photo-1501117716987-c8e2a3a67cc1?q=80&w=1935&auto=format&fit=crop"
            title="Deluxe King Room"
            price="$189"
            features={["King bed", "Rainfall shower", "City view", '55" 4K TV']}
          />
          <RoomCard
            image="https://images.unsplash.com/photo-1505692794403-34d4982efd9c?q=80&w=2070&auto=format&fit=crop"
            title="Signature Suite"
            price="$299"
            features={[
              "Separate lounge",
              "Free minibar",
              "Soaking tub",
              "Corner skyline view",
            ]}
          />
          <RoomCard
            image="https://images.unsplash.com/photo-1551882547-ffb8f7b9d2a0?q=80&w=2070&auto=format&fit=crop"
            title="Superior Twin"
            price="$169"
            features={[
              "Two twin beds",
              "Workspace",
              "Walk-in shower",
              "Streaming-ready TV",
            ]}
          />
        </div>
      </motion.section>

      {/* Amenities */}
      <motion.section
        id="amenities"
        className="bg-muted/30 py-16 md:py-24"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="container">
          <h2 className="font-serif text-3xl md:text-4xl">
            Amenities & Services
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Spa, transportation, gym, and heated rooftop pool. Everything
            curated for comfort.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Rooftop Pool", desc: "Heated infinity pool with bar" },
              { title: "Wellness Spa", desc: "Holistic treatments & sauna" },
              { title: "City Shuttle", desc: "Airport and local transfers" },
              { title: "Fitness Studio", desc: "24/7 gym with Peloton" },
              {
                title: "Gourmet Dining",
                desc: "Signature restaurant & lounge",
              },
              { title: "High-speed Wi‑Fi", desc: "Secure and fast throughout" },
              { title: "Concierge", desc: "Local tips and reservations" },
              { title: "Business Center", desc: "Meeting rooms & printing" },
            ].map((a) => (
              <motion.div
                key={a.title}
                className="rounded-2xl border bg-card p-6"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Reviews */}
      <motion.section
        id="reviews"
        className="container py-16 md:py-24"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="font-serif text-3xl md:text-4xl">
          Reviews & Testimonials
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Real guests. Unfiltered experiences.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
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
          ].map((t) => (
            <motion.figure
              key={t.author}
              className="rounded-2xl border bg-card p-6"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <blockquote className="text-sm leading-relaxed">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-muted-foreground">
                — {t.author}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.section>

      {/* Offers */}
      <motion.section
        id="offers"
        className="bg-muted/30 py-16 md:py-24"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className="container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl">
                Special Offers
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Exclusive discounts, packages, and last-minute deals.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Stay 3, Pay 2",
                desc: "Complimentary night on us.",
                tag: "Limited",
              },
              {
                title: "Romance Package",
                desc: "Champagne, flowers, late checkout.",
                tag: "Popular",
              },
              {
                title: "Advance Purchase -20%",
                desc: "Book early and save.",
                tag: "Save",
              },
            ].map((o) => (
              <motion.div
                key={o.title}
                className="overflow-hidden rounded-2xl border bg-card"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.18 }}
              >
                <div className="relative aspect-[16/9]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1501117716987-c8e2a3a67cc1?q=80&w=1935&auto=format&fit=crop"
                    alt={o.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium">
                    {o.tag}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{o.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{o.desc}</p>
                  <div className="mt-4">
                    <Link
                      to="/booking"
                      className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90"
                    >
                      Claim Offer
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact & Local Info */}
      <motion.section
        id="contact"
        className="container py-16 md:py-24"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">
              Contact & Location
            </h2>
            <p className="mt-2 max-w-prose text-muted-foreground">
              We're centrally located near top restaurants, theaters, and
              museums. Our team can arrange transportation and curated
              itineraries.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <strong>Email:</strong> info@auroragrand.com •
                booking@auroragrand.com • admin@auroragrand.com
              </li>
              <li>
                <strong>Phone:</strong> +1 (555) 012-3456
              </li>
              <li>
                <strong>Address:</strong> 100 Aurora Ave, Downtown
              </li>
              <li>
                <strong>Hours:</strong> 24/7 Reception
              </li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl border">
            <ImageWithFallback
              src="/placeholder.svg"
              alt="City view near the hotel"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
