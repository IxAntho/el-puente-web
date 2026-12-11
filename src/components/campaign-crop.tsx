import Image from "next/image";
import type { CSSProperties } from "react";
import type { LocalDeliveryProduct } from "../data/local-delivery";

export function CampaignCrop({
  photo: { file, width, height, crop },
  alt = "",
  thumbnail = false,
}: {
  photo: LocalDeliveryProduct["photo"];
  alt?: string;
  thumbnail?: boolean;
}) {
  const scale = width / crop.width;
  const maxSourceWidth = Math.min(width, Math.ceil(328 * width / crop.height));
  const sizes = thumbnail
    ? `${Math.ceil(100 * scale)}px`
    : `(min-width: 50rem) min(${Math.ceil(57 * scale)}vw, ${maxSourceWidth}px), min(${Math.ceil(93 * scale)}vw, ${maxSourceWidth}px)`;

  return (
    <span
      className="local-photo"
      style={{
        "--crop-ratio": crop.width / crop.height,
        "--crop-width": `${crop.width}px`,
        aspectRatio: `${crop.width} / ${crop.height}`,
      } as CSSProperties}
    >
      <Image
        src={`/images/opportunities/${file}`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        style={{
          width: `${scale * 100}%`,
          insetInlineStart: `${-crop.x / crop.width * 100}%`,
          insetBlockStart: `${-crop.y / crop.height * 100}%`,
        }}
      />
    </span>
  );
}
