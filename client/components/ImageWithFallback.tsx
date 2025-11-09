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
  const imgSrc = error || !src ? placeholder : src;

  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}
