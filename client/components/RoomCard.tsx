import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import ImageWithFallback from "@/components/ImageWithFallback";
import { motion } from "framer-motion";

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
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "overflow-hidden rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow",
        className,
      )}
    >
      <div className="relative aspect-[4/3]">
        <ImageWithFallback
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium">
          From {price}/night
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg">{title}</h3>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          {features.map((f) => (
            <li key={f}>• {f}</li>
          ))}
        </ul>
        <div className="mt-4">
          <Link
            to="/booking"
            className="inline-flex items-center rounded-xl border px-4 py-2 text-sm hover:bg-muted transition"
          >
            Reserve
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
