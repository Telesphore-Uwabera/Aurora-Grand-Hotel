import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Plus } from "lucide-react";
import ImageWithFallback from "@/components/ImageWithFallback";

export function RoomCard({
  image,
  title,
  price,
  features,
  className,
}: {
  image: string;
  title: string;
  price: string;
  features: string[];
  className?: string;
}) {
  return (
    <motion.article
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-sm backdrop-blur transition",
        className,
      )}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6, boxShadow: "0 18px 45px rgba(15, 23, 42, 0.15)" }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-b-[2.5rem] border-b border-border/60 after:absolute after:inset-x-0 after:bottom-0 after:h-24 after:bg-gradient-to-t after:from-background/95 after:to-transparent">
        <ImageWithFallback
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-90 transition group-hover:opacity-100" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-foreground shadow">
          <Sparkles className="h-3 w-3 text-primary" />
          <span>From {price}/night</span>
        </div>
      </div>
      <div className="relative space-y-4 p-6">
        <div className="space-y-1">
          <h3 className="font-serif text-xl text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">
            Thoughtfully curated interiors with bespoke amenities and skyline moments.
          </p>
        </div>
        <ul className="grid gap-2 text-sm text-muted-foreground">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 rounded-xl bg-muted/30 px-3 py-2 transition group-hover:bg-muted/60"
            >
              <Plus className="h-3 w-3 text-primary" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-primary/90 px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary"
          >
            Reserve
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent transition group-hover:border-primary/40" />
    </motion.article>
  );
}

