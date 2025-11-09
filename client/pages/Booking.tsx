import { BookingBar } from "@/components/BookingBar";
import useReveal from "@/hooks/use-reveal";

export default function Booking() {
  useReveal({ stagger: 60 });
  return (
    <div className="pt-20">
      <div className="container py-12">
        <div className="reveal" data-reveal-order="0">
          <h1 className="font-serif text-3xl">Make a Reservation</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Select dates, guests, and any promo codes. Our secure booking engine will guide
            you through the process.
          </p>
        </div>

        <div className="reveal mt-8 max-w-3xl" data-reveal-order="1">
          <BookingBar />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="reveal rounded-2xl border bg-card p-6" data-reveal-order="2">
            <h3 className="font-semibold">Check-in / Check-out</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Flexible times available on request.
            </p>
          </div>
          <div className="reveal rounded-2xl border bg-card p-6" data-reveal-order="3">
            <h3 className="font-semibold">Payments & Policies</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Secure payment and transparent cancellation policy.
            </p>
          </div>
          <div className="reveal rounded-2xl border bg-card p-6" data-reveal-order="4">
            <h3 className="font-semibold">Need Help?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Contact bookings at booking@auroragrand.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
