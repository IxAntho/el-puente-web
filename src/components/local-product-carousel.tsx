"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { LocalDeliveryProduct } from "../data/local-delivery";
import { trackAnalytics } from "../lib/analytics/client";
import { analyticsAction } from "../lib/analytics/contract";

function CampaignCrop({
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

export function LocalProductCarousel({ products, quotePath }: { products: LocalDeliveryProduct[]; quotePath: string }) {
  const trackRef = useRef<HTMLOListElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const position = active ?? 0;
  const last = products.length - 1;

  const attachTrack = useCallback((track: HTMLOListElement | null) => {
    trackRef.current = track;
    if (track?.clientWidth) setActive(Math.round(track.scrollLeft / track.clientWidth));
  }, []);

  function showProduct(index: number) {
    const track = trackRef.current;
    if (!track || index < 0 || index > last) return;
    trackAnalytics("immediate_delivery_interest", { product: products[index].id, placement: "immediate-delivery" });
    track.scrollTo({
      left: track.clientWidth * index,
      // Jump directly across distant picks so the intermediate products do not flash by.
      behavior: Math.abs(index - position) > 1 ? "instant" : "auto",
    });
  }

  function handleTrackKey(event: KeyboardEvent<HTMLOListElement>) {
    if (event.target !== event.currentTarget || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;

    const destinations: Record<string, number> = {
      ArrowLeft: position - 1,
      ArrowRight: position + 1,
      Home: 0,
      End: last,
    };
    const destination = destinations[event.key];
    if (typeof destination !== "number") return;
    event.preventDefault();
    showProduct(destination);
  }

  return (
    <section className="local-carousel" aria-labelledby="local-carousel-title" aria-roledescription="carrusel" data-enhanced={active !== null || undefined}>
      <div className="local-carousel-bar">
        <h3 id="local-carousel-title">Para vos o para <em>regalar</em></h3>
        <div className="local-carousel-controls">
          <span className="local-count" aria-hidden="true">{position + 1} de {products.length}</span>
          <button type="button" aria-label="Producto anterior" aria-controls="local-carousel-track" aria-disabled={position === 0} onClick={() => showProduct(position - 1)}>
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Siguiente producto" aria-controls="local-carousel-track" aria-disabled={position === last} onClick={() => showProduct(position + 1)}>
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="sr-only" role="status">
        {active === null ? "" : `${position + 1} de ${products.length}. ${products[position].name}`}
      </p>

      <ol
        className="local-track"
        id="local-carousel-track"
        aria-label="Productos de la selección"
        ref={attachTrack}
        tabIndex={0}
        onKeyDown={handleTrackKey}
        onScroll={({ currentTarget }) => {
          setActive(Math.max(0, Math.min(last, Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))));
        }}
      >
        {products.map(({ id, name, description, photo, photoAlt }, index) => (
          <li
            key={id}
            id={`local-product-${id}`}
            className="local-slide"
            inert={active !== null && position !== index}
          >
            <div className="local-stage">
              <div className="local-stage-frame">
                <CampaignCrop photo={photo} alt={photoAlt} />
              </div>
            </div>
            <div className="local-slide-copy">
              <h4>{name}</h4>
              <p>{description}</p>
              <Link
                className="text-link"
                href={{ pathname: quotePath, query: { source: "local-delivery", product: id } }}
                aria-label={`Prepará tu consulta por ${name}`}
                {...analyticsAction("immediate_delivery_interest", { product: id, placement: "immediate-delivery" })}
              >
                <span className="bridge-label">Prepará tu consulta</span><ArrowRight size={16} className="link-arrow" aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>

      <ul className="local-thumbnails" aria-label="Elegí un producto">
        {products.map(({ id, name, photo }, index) => (
          <li key={id}>
            <a
              className="local-thumbnail"
              href={`#local-product-${id}`}
              aria-current={active === index ? "true" : undefined}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                showProduct(index);
              }}
            >
              <span className="local-thumbnail-frame"><CampaignCrop photo={photo} thumbnail /></span>
              <span>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
