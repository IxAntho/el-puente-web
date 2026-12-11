import Image from "next/image";
import type { SeasonalContent } from "../lib/cms/assets";
import { analyticsAction } from "../lib/analytics/contract";

export function SeasonalGuide({ seasons }: { seasons: SeasonalContent[] }) {
  if (!seasons.length) {
    return <section id="calendario" className="seasonal-guide" aria-label="Calendario de compras" tabIndex={-1}>
      <p>Consultá nuestras recomendaciones de temporada más adelante.</p>
    </section>;
  }
  return (
    <section id="calendario" className="seasonal-guide" aria-labelledby="calendar-title" tabIndex={-1}>
      <div className="seasonal-header">
        <div>
          <p className="eyebrow">Calendario de compras</p>
          <h3 id="calendar-title">Explorá por temporada</h3>
        </div>
        <fieldset className="season-picker">
          <legend className="sr-only">Elegí una temporada</legend>
          {seasons.map(({ id, name }, index) => (
            <label key={id} className="season-choice">
              <input
                id={`season-${id}`}
                className="sr-only"
                type="radio"
                name="shopping-season"
                defaultChecked={index === 0}
                aria-controls="season-notes"
                {...analyticsAction("seasonal_interest", { season: id, placement: "seasonal-guide" })}
              />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="seasonal-stage">
        <div className="season-photos">
          {seasons.map(({ id, image, alt }) => (
            <div key={id} className="season-photo" data-season={id}>
              <Image
                src={`/images/homepage/${image}`}
                alt={alt}
                fill
                sizes="(min-width: 1380px) 740px, (min-width: 800px) 57vw, 94vw"
              />
            </div>
          ))}
        </div>
        <div className="season-notes" id="season-notes" aria-live="polite">
          {seasons.map(({ id, name, title, description }) => (
            <article key={id} className="season-note" data-season={id}>
              <p className="eyebrow">{name}</p>
              <h4>{title}</h4>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
