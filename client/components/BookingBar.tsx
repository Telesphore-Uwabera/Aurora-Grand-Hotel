import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function BookingBar({ className }: { className?: string }) {
  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(today);
  const [guests, setGuests] = useState<number>(2);
  const [promo, setPromo] = useState<string>("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { checkIn, checkOut, guests, promo };
    // In a real app, integrate with a booking engine API here
    alert(`Searching availability: ${JSON.stringify(payload, null, 2)}`);
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "grid w-full gap-3 rounded-2xl border bg-card/70 p-4 backdrop-blur md:grid-cols-5 md:items-end",
        className,
      )}
    >
      <div className="grid gap-1">
        <label className="text-xs text-muted-foreground" htmlFor="checkIn">
          Check-in
        </label>
        <input
          id="checkIn"
          aria-label="Check-in date"
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="h-12 rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>
      <div className="grid gap-1">
        <label className="text-xs text-muted-foreground" htmlFor="checkOut">
          Check-out
        </label>
        <input
          id="checkOut"
          aria-label="Check-out date"
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="h-12 rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>
      <div className="grid gap-1">
        <label className="text-xs text-muted-foreground" htmlFor="guests">
          Guests
        </label>
        <select
          id="guests"
          aria-label="Number of guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="h-12 rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-primary"
        >
          {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-1">
        <label className="text-xs text-muted-foreground" htmlFor="promo">
          Promo Code
        </label>
        <input
          id="promo"
          aria-label="Promo code"
          type="text"
          placeholder="Optional"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
          className="h-12 rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <button
        type="submit"
        className="h-12 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
      >
        Book Now
      </button>
    </motion.form>
  );
}
