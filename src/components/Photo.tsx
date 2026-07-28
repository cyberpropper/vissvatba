import { useState } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
};

export function Photo({ src, alt, className = "" }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`photo-fallback ${className}`} role="img" aria-label={alt}>
        <span aria-hidden="true">А & М</span>
        <small>Добавьте фотографию в public/images</small>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
