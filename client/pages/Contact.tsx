import ImageWithFallback from "@/components/ImageWithFallback";

export default function Contact() {
  return (
    <div className="pt-20">
      <div className="container py-12 grid gap-8 md:grid-cols-2 items-start">
        <div>
          <h1 className="font-serif text-3xl">Contact & Location</h1>
          <p className="mt-2 text-muted-foreground max-w-xl">
            We're here to help—reach out for bookings, events, or special
            requests. Our concierge team is available 24/7.
          </p>

          <div className="mt-6 grid gap-4">
            <div className="rounded-xl border bg-card p-4">
              <h3 className="font-semibold">Reservations</h3>
              <p className="mt-1 text-sm">booking@auroragrand.com</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <h3 className="font-semibold">General Inquiries</h3>
              <p className="mt-1 text-sm">info@auroragrand.com</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <h3 className="font-semibold">Address</h3>
              <p className="mt-1 text-sm">100 Aurora Ave, Downtown</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border">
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
