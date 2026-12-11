import Image from "next/image";
import { analyticsAction } from "../lib/analytics/contract";

const seasons = [
  {
    id: "fall",
    name: "Otoño",
    image: "autumn-light.webp",
    alt: "Atardecer sobre un vecindario en otoño",
    title: "Adelantate a las compras de fin de año.",
    description: "Con el cambio de temporada, las tiendas renuevan sus colecciones y se preparan para las fiestas. Armá tu lista y anotá los precios habituales antes de las promos.",
  },
  {
    id: "winter",
    name: "Invierno",
    image: "winter-light.webp",
    alt: "Calle de un vecindario cubierta de nieve",
    title: "Buscá abrigos al cierre del invierno.",
    description: "Algunas tiendas liquidan abrigos y botas cuando cambia la colección. Si encontrás algo que te gusta, confirmá la talla y compará el costo de traerlo.",
  },
  {
    id: "summer",
    name: "Verano",
    image: "summer-light.webp",
    alt: "Sendero entre árboles frondosos en verano",
    title: "Compará precios al final del verano.",
    description: "Al renovar el inventario, algunas tiendas pueden bajar el precio de ropa liviana y trajes de baño. Revisá si queda tu talla y si el total te conviene.",
  },
] as const;

export function SeasonalGuide() {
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
