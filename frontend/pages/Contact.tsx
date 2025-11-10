import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

export default function Contact() {
  useReveal({ stagger: 60 });
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 md:py-24">
        <div className="container grid items-start gap-10 text-white md:grid-cols-[1.05fr_1fr]">
          <div className="reveal space-y-4" data-reveal-order="0">
            <span className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-300">
              Contact & location
            </span>
            <h1 className="font-serif text-4xl md:text-5xl">Stay connected with Aurora Grand</h1>
            <p className="max-w-xl text-slate-200">
              We're here to help—reach out for bookings, events, or special requests. Our concierge
              team responds within moments any time of day.
            </p>

            <div className="mt-6 grid gap-4 text-sm">
              <div className="reveal rounded-2xl border border-blue-500/30 bg-slate-900/80 p-5" data-reveal-order="1">
                <h3 className="font-semibold text-white">Reservations</h3>
                <p className="mt-1 text-slate-300">booking@auroragrand.com · +1 (555) 012-3456</p>
              </div>
              <div className="reveal rounded-2xl border border-blue-500/30 bg-slate-900/80 p-5" data-reveal-order="2">
                <h3 className="font-semibold text-white">General Inquiries</h3>
                <p className="mt-1 text-slate-300">info@auroragrand.com · concierge@auroragrand.com</p>
              </div>
              <div className="reveal rounded-2xl border border-blue-500/30 bg-slate-900/80 p-5" data-reveal-order="3">
                <h3 className="font-semibold text-white">Address</h3>
                <p className="mt-1 text-slate-300">100 Aurora Ave, Downtown, New York, NY 10001</p>
              </div>
            </div>
          </div>

          <div className="reveal overflow-hidden rounded-3xl border border-blue-500/30" data-reveal-order="1">
            <ImageWithFallback
              src="https://images.pexels.com/photos/3142198/pexels-photo-3142198.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1"
              alt="Map"
              className="h-full w-full object-cover"
            />
            <div className="bg-gradient-to-t from-slate-950/70 to-transparent p-6 text-sm">
              <p className="font-semibold uppercase tracking-[0.3em] text-white/70">Visiting tip</p>
              <p className="text-white/90">
                Complimentary town car transfers within a 3-mile radius when you schedule 2 hours in advance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
