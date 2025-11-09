import { BookingBar } from "@/components/BookingBar";
import { useEffect } from "react";

export default function Booking() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal')) as HTMLElement[];
    els.forEach((el, i) => setTimeout(() => el.classList.add('show'), i * 60));
  }, []);
  return (
    <div className="pt-20">
      <div className="container py-12">
        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-3xl"
        >
          Make a Reservation
        </motion.h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          Select dates, guests, and any promo codes. Our secure booking engine
          will guide you through the process.
        </p>

        <div className="mt-8 max-w-3xl">
          <BookingBar />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-semibold">Check-in / Check-out</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Flexible times available on request.
            </p>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-semibold">Payments & Policies</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Secure payment and transparent cancellation policy.
            </p>
          </div>
          <div className="rounded-2xl border bg-card p-6">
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
