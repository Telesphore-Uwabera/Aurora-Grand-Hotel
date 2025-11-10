import { useState } from "react";

export default function ImageWithFallback({
  src,
  alt,
  className,
  placeholder = "/placeholder.svg",
}: {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgSrc = error || !src ? placeholder : src;

  return (
    <div className="relative h-full w-full overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center bg-muted/40 text-muted-foreground">
          <svg
            className="h-6 w-6 animate-spin text-primary"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
        </div>
      )}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img
        src={imgSrc}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setError(true)}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
