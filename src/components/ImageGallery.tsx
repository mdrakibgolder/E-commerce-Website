"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  title: string;
};

export function ImageGallery({ images, title }: Props) {
  const [current, setCurrent] = useState(0);
  const allImages = images.length > 0 ? images : ["https://placehold.co/1200x1200/f6f3eb/5f4b32?text=No+Image"];

  return (
    <div className="space-y-3">
      <div className="relative h-96 overflow-hidden rounded-lg bg-[#f6f3eb]">
        <Image
          src={allImages[current] || ""}
          alt={`${title} view ${current + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {allImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {allImages.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-20 w-20 overflow-hidden rounded-lg border-2 flex-shrink-0 ${
                current === idx ? "border-[#d95f2a]" : "border-[#e9ddc9]"
              }`}
            >
              <Image
                src={image}
                alt={`Thumbnail ${idx + 1}`}
                width={80}
                height={80}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
