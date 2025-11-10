import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Users, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

type BookingBarTone = "hero" | "surface";

export function BookingBar({
  className,
  tone = "hero",
}: {
  className?: string;
  tone?: BookingBarTone;
}) {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  };

  const isSurface = tone === "surface";

  const containerClasses = isSurface
    ? "border-border/50 bg-white/95 text-foreground"
    : "border-white/20 bg-white/15 text-white";

  const gradientClasses = isSurface
    ? "from-primary/12 via-blue-500/12 to-primary/12"
    : "from-white/20 via-white/10 to-white/20";

  const headerClasses = isSurface
    ? "bg-white text-muted-foreground/80"
    : "bg-white/15 text-white/70";

  const headerGlow = isSurface ? "bg-white/70 blur-lg" : "bg-white/40 blur-3xl";

  const detailLabelClasses = isSurface ? "text-primary" : "text-primary";

  const detailHintClasses = isSurface
    ? "text-muted-foreground/80"
    : "text-white/70";

  const fieldBorderClasses = isSurface
    ? "border-border/50 hover:border-primary/40"
    : "border-white/30 hover:border-white/60";

  const fieldBackgroundClasses = isSurface
    ? "bg-white"
    : "bg-white/95";

  return (
    <motion.form
      onSubmit={submit}
      className={cn(
        "relative grid w-full gap-4 overflow-hidden rounded-[2.25rem] border p-5 shadow-2xl backdrop-blur-lg md:grid-cols-[repeat(5,minmax(0,1fr))] md:items-end",
        containerClasses,
        className,
      )}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      <div
        className={cn(
          "absolute inset-0 -z-10 bg-gradient-to-r",
          gradientClasses,
        )}
      />
      <div
        className={cn(
          "absolute inset-x-6 top-4 -z-[5] h-14 rounded-full",
          headerGlow,
        )}
      />
      <div
        className={cn(
          "md:col-span-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.4em]",
          headerClasses,
        )}
      >
        <span>Arrival details</span>
        <span>Tailor your stay</span>
      </div>

      <motion.div
        className={cn(
          "grid gap-3 rounded-2xl border px-4 pb-5 pt-4 shadow-inner transition hover:bg-white",
          fieldBorderClasses,
        )}
        variants={itemVariants}
        transition={{ delay: 0.05 }}
      >
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em]",
              detailLabelClasses,
            )}
          >
            <CalendarDays className="h-4 w-4 text-primary" />
            Check-in
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.26em]",
              detailHintClasses,
            )}
          >
            Arrival
          </span>
        </div>
        <input
          id="checkIn"
          aria-label="Check-in date"
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className={cn(
            "h-12 rounded-xl border px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20",
            fieldBorderClasses,
            fieldBackgroundClasses,
          )}
          required
        />
      </motion.div>

      <motion.div
        className={cn(
          "grid gap-3 rounded-2xl border px-4 pb-5 pt-4 shadow-inner transition hover:bg-white",
          fieldBorderClasses,
        )}
        variants={itemVariants}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em]",
              detailLabelClasses,
            )}
          >
            <CalendarDays className="h-4 w-4 text-primary" />
            Check-out
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.26em]",
              detailHintClasses,
            )}
          >
            Departure
          </span>
        </div>
        <input
          id="checkOut"
          aria-label="Check-out date"
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className={cn(
            "h-12 rounded-xl border px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20",
            fieldBorderClasses,
            fieldBackgroundClasses,
          )}
          required
        />
      </motion.div>

      <motion.div
        className={cn(
          "grid gap-3 rounded-2xl border px-4 pb-5 pt-4 shadow-inner transition hover:bg-white",
          fieldBorderClasses,
        )}
        variants={itemVariants}
        transition={{ delay: 0.15 }}
      >
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em]",
              detailLabelClasses,
            )}
          >
            <Users className="h-4 w-4 text-primary" />
            Guests
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.26em]",
              detailHintClasses,
            )}
          >
            Party size
          </span>
        </div>
        <select
          id="guests"
          aria-label="Number of guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className={cn(
            "h-12 appearance-none rounded-xl border px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20",
            fieldBorderClasses,
            fieldBackgroundClasses,
          )}
        >
          {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </motion.div>

      <motion.div
        className={cn(
          "grid gap-3 rounded-2xl border px-4 pb-5 pt-4 shadow-inner transition hover:bg-white",
          fieldBorderClasses,
        )}
        variants={itemVariants}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em]",
              detailLabelClasses,
            )}
          >
            <Tag className="h-4 w-4 text-primary" />
            Promo Code
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.26em]",
              detailHintClasses,
            )}
          >
            Optional
          </span>
        </div>
        <input
          id="promo"
          aria-label="Promo code"
          type="text"
          placeholder="Optional"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
          className={cn(
            "h-12 rounded-xl border px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20",
            fieldBorderClasses,
            fieldBackgroundClasses,
          )}
        />
      </motion.div>

      <motion.button
        type="submit"
        className="group h-12 rounded-2xl bg-gradient-to-r from-primary via-blue-600 to-primary px-8 text-sm font-semibold text-primary-foreground shadow-xl transition hover:-translate-y-[1px] hover:brightness-105 md:h-14"
        variants={itemVariants}
        transition={{ delay: 0.25 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Start Your Stay
      </motion.button>
    </motion.form>
  );
}
