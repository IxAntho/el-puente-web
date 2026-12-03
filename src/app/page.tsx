import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronDown, Package, Search } from "lucide-react";
import { categories, guides, process } from "../data/home";

const quotePath = "/request-product";

export default function HomePage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <section className="container-wide hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">De Estados Unidos a Guatemala</p>
          <h1 id="hero-title">Encontrá lo que querés. Traelo con El Puente.</h1>
          <p className="lead">Explorá el mercado de Estados Unidos, entendé qué vale la pena comprar y cotizá cómo traerlo a Guatemala. Te acompañamos desde la búsqueda hasta la compra.</p>
          <div className="hero-actions">
            <Link href={quotePath} className="button">Solicitá un producto</Link>
            <a href="#como-funciona" className="text-link">Mirá cómo funciona</a>
          </div>
        </div>
        <figure className="hero-photo">
          <Image
            src="/images/homepage/hero-products.webp"
            alt="Productos de cuidado personal junto a empaques de El Puente"
            fill
            preload
            sizes="(min-width: 1280px) 600px, (min-width: 960px) 50vw, 100vw"
          />
        </figure>
      </section>

      <section className="container-wide quick-section" aria-labelledby="quick-title">
        <div className="quick-panel">
          <div>
            <h2 id="quick-title">¿Ya tenés algo en mente?</h2>
            <p id="quick-help">Pegá el enlace o escribí el nombre del producto.</p>
          </div>
          <form action={quotePath} className="quick-form">
            <input type="hidden" name="source" value="home" />
            <div className="search-field">
              <Search size={20} aria-hidden="true" />
              <label className="sr-only" htmlFor="quick-query">Enlace o nombre del producto</label>
              <input name="query" id="quick-query" required pattern={".*\\S.*"} maxLength={1000} aria-describedby="quick-help" placeholder="Ej. Tenis blancos talla 38" />
            </div>
            <button className="button" type="submit">Continuá tu solicitud</button>
          </form>
        </div>
      </section>

      <section id="explorar" className="container-wide section-pad" aria-labelledby="explore-title">
        <p className="eyebrow">Explorá el mercado</p>
        <h2 id="explore-title">¿Qué podés encontrar en Estados Unidos?</h2>
        <p className="lead section-intro">Usá estas categorías para empezar a buscar. Revisamos qué se puede importar al cotizar cada producto.</p>
        <div className="category-grid">
          {categories.map(({ name, image, description }) => (
            <article className="category" key={name}>
              <div className="category-photo">
                <Image src={`/images/homepage/${image}.webp`} alt="" fill sizes="(min-width: 1200px) 390px, (min-width: 700px) 33vw, 100vw" />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
              <Link className="text-link" href={{ pathname: quotePath, query: { category: image, source: "category" } }}>
                Cotizá un producto <span className="sr-only">de {name.toLowerCase()}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="muted-section" aria-labelledby="why-title">
        <div className="container-wide section-pad editorial-grid">
          <div>
            <p className="eyebrow">Evaluá tus opciones</p>
            <h2 id="why-title">¿Por qué comprar en Estados Unidos?</h2>
          </div>
          <dl className="reason-list">
            <div><dt>Más opciones</dt><dd>Encontrá modelos, tallas o presentaciones que quizá sean difíciles de conseguir en Guatemala.</dd></div>
            <div><dt>Lanzamientos y ediciones especiales</dt><dd>Algunos productos llegan primero al mercado estadounidense o se venden solo en ciertas tiendas.</dd></div>
            <div><dt>Mejor criterio para comparar</dt><dd>Una oferta puede valer la pena si el costo total de importarla sigue siendo conveniente.</dd></div>
          </dl>
        </div>
      </section>

      <section id="oportunidades" className="container-wide section-pad editorial-grid" aria-labelledby="opportunities-title">
        <div>
          <p className="eyebrow">Oportunidades</p>
          <h2 id="opportunities-title">¿Encontraste una oferta?</h2>
        </div>
        <div className="support-copy">
          <p>Por ahora no hay ofertas verificadas destacadas. Si viste un precio que te interesa, compartinos el enlace para evaluar el producto y el costo de traerlo.</p>
          <Link href={quotePath} className="text-link">Pedí una cotización</Link>
        </div>
      </section>

      <section id="calendario" className="muted-section" aria-labelledby="calendar-title">
        <div className="container-wide section-pad editorial-grid">
          <div>
            <p className="eyebrow">Calendario de compras</p>
            <h2 id="calendar-title">Prepará tu próxima compra</h2>
          </div>
          <div className="inline-callout">
            <CalendarDays aria-hidden="true" size={24} />
            <div>
              <h3>Black Friday y Cyber Monday</h3>
              <p>Estas temporadas de ofertas suelen caer entre finales de noviembre e inicios de diciembre. Anotá el precio habitual de lo que buscás y comparalo durante la promoción. Consultá las fechas de cada tienda y la ventana de envío antes de comprar.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="envios" className="container-wide section-pad" aria-labelledby="shipping-title">
        <div className="shipping-panel">
          <Package aria-hidden="true" size={27} />
          <div className="shipping-text">
            <h2 id="shipping-title">Próximo envío a Guatemala</h2>
            <p>La próxima fecha todavía no está publicada. Podés preparar tu solicitud y preguntar por el calendario al cotizar.</p>
          </div>
          <Link href={quotePath} className="button button-secondary">Consultá al cotizar</Link>
        </div>
      </section>

      <section id="como-funciona" className="container-wide process-section" aria-labelledby="process-title">
        <p className="eyebrow">Cómo funciona</p>
        <h2 id="process-title">De la búsqueda a la entrega</h2>
        <ol className="process-list" role="list">
          {process.map(([title, text], index) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="guias" className="muted-section" aria-labelledby="guide-title">
        <div className="container-wide section-pad editorial-grid">
          <div>
            <p className="eyebrow">Guías</p>
            <h2 id="guide-title">Comprá con más información</h2>
          </div>
          <div className="guide-list">
            {guides.map(({ title, detail }) => (
              <details key={title}>
                <summary>{title}<ChevronDown size={20} aria-hidden="true" /></summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="container-wide section-pad about-grid" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">Sobre El Puente</p>
          <h2 id="about-title">Un equipo en Guatemala que te ayuda a comprar en Estados Unidos</h2>
          <p className="lead section-intro">Te ayudamos a encontrar opciones, entender los costos y coordinar la compra e importación cuando decidís avanzar. Cada solicitud empieza con lo que vos querés traer.</p>
        </div>
        <figure className="about-photo">
          <Image src="/images/homepage/packing.webp" alt="Caja abierta con productos que El Puente prepara para enviar" fill sizes="(min-width: 800px) 45vw, 100vw" />
        </figure>
      </section>

      <section className="final-section" aria-labelledby="final-title">
        <div className="container-wide section-pad">
          <h2 id="final-title">¿Listo para cotizar?</h2>
          <p>Empezá con un enlace, el nombre del producto o una descripción breve.</p>
          <Link href={quotePath} className="button button-inverse">Solicitá una cotización</Link>
        </div>
      </section>
    </main>
  );
}
