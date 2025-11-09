import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

export default function Contact() {
  useReveal({ stagger: 60 });
  return (
    <div className="pt-20">
      <div className="container grid items-start gap-8 py-12 md:grid-cols-2">
        <div className="reveal" data-reveal-order="0">
          <h1 className="font-serif text-3xl">Contact & Location</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            We're here to help—reach out for bookings, events, or special requests. Our
            concierge team is available 24/7.
          </p>

          <div className="mt-6 grid gap-4">
            <div className="reveal rounded-xl border bg-card p-4" data-reveal-order="1">
              <h3 className="font-semibold">Reservations</h3>
              <p className="mt-1 text-sm">booking@auroragrand.com</p>
            </div>
            <div className="reveal rounded-xl border bg-card p-4" data-reveal-order="2">
              <h3 className="font-semibold">General Inquiries</h3>
              <p className="mt-1 text-sm">info@auroragrand.com</p>
            </div>
            <div className="reveal rounded-xl border bg-card p-4" data-reveal-order="3">
              <h3 className="font-semibold">Address</h3>
              <p className="mt-1 text-sm">100 Aurora Ave, Downtown</p>
            </div>
          </div>
        </div>

        <div className="reveal overflow-hidden rounded-2xl border" data-reveal-order="1">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2069&auto=format&fit=crop"
            alt="Map"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
