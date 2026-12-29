"use client";

import Image from "next/image";
import { useState } from "react";
import { cityPhoto, photos } from "~/lib/site-photos";

export function SitePhoto({
  photo,
  className,
  sizes,
}: {
  photo: keyof typeof photos;
  className: string;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);
  const hero = photo === "volunteering";
  if (failed && !hero) return null;

  return (
    <span aria-hidden className={className}>
      <Image
        src={failed ? "/images/hero-food-service.webp" : photos[photo]}
        alt=""
        fill
        sizes={sizes}
        preload={hero}
        onError={() => setFailed(true)}
        className="object-cover"
      />
    </span>
  );
}

export function CityPhoto({
  city,
  className,
  sizes = "(min-width: 1024px) 560px, 100vw",
}: {
  city?: string;
  className: string;
  sizes?: string;
}) {
  const photo = cityPhoto(city);
  return photo ? (
    <SitePhoto key={photo} photo={photo} className={className} sizes={sizes} />
  ) : null;
}
