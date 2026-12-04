import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown, Package, Search, Sparkles } from "lucide-react";
import { ScrollReveals } from "../components/scroll-reveals";
import { SeasonalGuide } from "../components/seasonal-guide";
import { categories, guides, process, retailers } from "../data/home";
import "./home.css";

const quotePath = "/request-product";

export default function HomePage() {
  return (
    <main className="home" id="contenido" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container-wide">
          <div className="hero-copy">
            <p className="eyebrow">Compras asistidas desde Guatemala</p>
            <h1 id="hero-title">Comprá en Estados Unidos. <em>Traelo a Guate.</em></h1>
            <p className="lead">Descubrí productos, compará tus opciones y cotizá cómo traer lo que te gusta con El Puente.</p>
            <div className="hero-actions">
              <Link href={quotePath} className="button">Cotizá un producto</Link>
              <a href="#como-funciona" className="text-link">
                <span className="bridge-label">Mirá cómo funciona</span><ArrowDown size={16} className="link-arrow link-arrow-down" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="hero-stage">
            <div className="hero-stack">
              <div className="hero-shot hero-shot-finds">
                <Image src="/images/homepage/daily-finds.webp" alt="Productos de uso diario sobre empaques de El Puente" width={555} height={740} sizes="(min-width: 1100px) 285px, (min-width: 700px) 25vw, 30vw" />
              </div>
              <div className="hero-shot hero-shot-box">
                <Image src="/images/homepage/full-box.webp" alt="Caja abierta con prendas, calzado y artículos de cuidado personal" width={660} height={880} preload sizes="(min-width: 1100px) 390px, (min-width: 700px) 36vw, 42vw" />
              </div>
              <div className="hero-shot hero-shot-style">
                <Image src="/images/homepage/personal-find.webp" alt="Productos de Victoria’s Secret junto a una caja de El Puente" width={360} height={640} sizes="(min-width: 1100px) 230px, (min-width: 700px) 22vw, 27vw" />
              </div>
              <Sparkles className="hero-sparkle" aria-hidden="true" />
            </div>
            <figcaption><Package size={18} aria-hidden="true" /> Compras reales gestionadas por El Puente</figcaption>
          </figure>

          <section className="quick-panel" aria-labelledby="quick-title">
            <div>
              <h2 id="quick-title">¿Ya tenés algo en mente?</h2>
              <p id="quick-help">Pegá un enlace o escribí el nombre del producto.</p>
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
          </section>
        </div>
      </section>

      <section id="explorar" className="discovery section-pad" aria-labelledby="explore-title">
        <div className="container-wide">
          <div className="chapter-heading discovery-heading" data-scroll-reveal>
            <div>
              <p className="eyebrow">Explorá el mercado</p>
              <h2 id="explore-title">Tu próximo <em>hallazgo.</em></h2>
            </div>
            <p className="lead">¿No sabés por dónde empezar? Explorá estas categorías. Al cotizar revisamos qué se puede importar.</p>
          </div>

          <div className="category-grid">
            {categories.map(({ name, image, photo, description }) => (
              <article className={`category category-${image}`} data-scroll-reveal key={image}>
                <Link className="category-link" href={{ pathname: quotePath, query: { category: image, source: "category" } }}>
                  <div className="category-media">
                    <Image className="category-photo" src={`/images/homepage/${photo.src}`} alt="" width={photo.width} height={photo.height} sizes={photo.sizes} />
                  </div>
                  <div className="category-copy">
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <span className="text-link">
                      <span className="bridge-label">Cotizá un producto</span><ArrowRight size={16} className="link-arrow" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="retailer-strip">
            <p id="retailer-heading">Tiendas de EE. UU. para empezar a buscar</p>
            <ul aria-labelledby="retailer-heading" role="list">
              {retailers.map(({ name, image, href, width, height }) => (
                <li key={name}>
                  <a href={href}>
                    <Image src={`/images/homepage/retailer-${image}.webp`} alt={name} width={width} height={height} unoptimized />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="why-chapter section-pad" aria-labelledby="why-title">
        <div className="container-wide why-grid">
          <div className="chapter-heading" data-scroll-reveal>
            <p className="eyebrow">Evaluá tus opciones</p>
            <h2 id="why-title">Más opciones para <em>elegir mejor.</em></h2>
            <p className="lead">Comprar en Estados Unidos puede ampliar lo que encontrás. Compará lo que te gusta con el costo de traerlo.</p>
          </div>
          <dl className="reason-list">
            <div><dt>Más variedad</dt><dd>Buscá modelos, tallas o presentaciones difíciles de conseguir en Guatemala.</dd></div>
            <div><dt>Lanzamientos y ediciones especiales</dt><dd>Algunos productos llegan primero al mercado estadounidense o se venden solo en ciertas tiendas.</dd></div>
            <div><dt>Un precio con contexto</dt><dd>Una oferta puede valer la pena si el costo total, con la importación, sigue siendo conveniente.</dd></div>
          </dl>
        </div>
      </section>

      <section className="timing section-pad" aria-labelledby="timing-title">
        <div className="container-wide">
          <div className="chapter-heading timing-heading" data-scroll-reveal>
            <h2 id="timing-title">El momento <em>también importa.</em></h2>
            <p className="lead">Comprar mejor también significa saber cuándo comprar. En Estados Unidos, el inventario cambia con las temporadas, los lanzamientos y las promos. Te ayudamos a comparar antes de decidir.</p>
          </div>
          <SeasonalGuide />
          <div className="timing-notes">
            <section className="timing-tech" aria-labelledby="timing-tech-title">
              <p className="eyebrow">Tecnología</p>
              <h3 id="timing-tech-title">¿Salió un modelo nuevo?</h3>
              <p>A veces la generación anterior baja de precio. Compará qué funciones necesitás y guardá el precio habitual para revisar promos como Black Friday o Cyber Monday.</p>
            </section>
            <section id="oportunidades" className="opportunity" aria-labelledby="opportunities-title">
              <p className="eyebrow">Oportunidades</p>
              <h3 id="opportunities-title">¿Encontraste una oferta?</h3>
              <p>Mandanos el enlace para cotizar cuánto te costaría traerla a Guatemala.</p>
              <Link href={quotePath} className="text-link">
                <span className="bridge-label">Pedí una cotización</span><ArrowRight size={16} className="link-arrow" aria-hidden="true" />
              </Link>
            </section>
          </div>
        </div>
      </section>

      <div className="learning">
        <section id="como-funciona" className="container-wide section-pad process-section" aria-labelledby="process-title">
          <div className="chapter-heading" data-scroll-reveal>
            <p className="eyebrow">Cómo funciona</p>
            <h2 id="process-title">De la búsqueda <em>a la entrega.</em></h2>
          </div>
          <ol className="process-list" role="list">
            {process.map(([title, text], index) => (
              <li data-scroll-reveal key={title}>
                <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="guias" className="container-wide guides-chapter" aria-labelledby="guide-title">
          <div className="chapter-heading">
            <p className="eyebrow">Guías</p>
            <h2 id="guide-title">Comprá con más información.</h2>
          </div>
          <div className="guide-list">
            {guides.map(({ title, detail }) => (
              <details key={title}>
                <summary><span className="bridge-label">{title}</span><ChevronDown size={20} aria-hidden="true" /></summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <div className="trust section-pad">
        <div className="container-wide trust-grid">
          <figure className="trust-visual" data-scroll-reveal="photos">
            <Image className="trust-box" src="/images/homepage/packing.webp" alt="Ropa empacada en una caja que El Puente prepara para enviar" width={900} height={650} sizes="(min-width: 960px) 43vw, 85vw" />
            <Image className="trust-detail" src="/images/homepage/box-story.webp" alt="Detalle de paquetes dentro de otra caja abierta" width={880} height={753} sizes="(min-width: 960px) 22vw, 45vw" />
          </figure>

          <div className="trust-copy">
            <section id="nosotros" className="chapter-heading" aria-labelledby="about-title" data-scroll-reveal>
              <p className="eyebrow">Sobre El Puente</p>
              <h2 id="about-title">Un equipo de Guate <em>de tu lado.</em></h2>
              <p className="lead">Te ayudamos a encontrar opciones, entender el costo y coordinar la compra y la importación cuando decidís avanzar.</p>
            </section>
            <section id="envios" className="shipping-panel" aria-labelledby="shipping-title">
              <Package size={26} aria-hidden="true" />
              <div>
                <h3 id="shipping-title">Próximo envío a Guatemala</h3>
                <p>La próxima fecha todavía no está publicada. Podés preguntar por el calendario al cotizar.</p>
                <Link href={quotePath} className="text-link">
                  <span className="bridge-label">Consultá al cotizar</span><ArrowRight size={16} className="link-arrow" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>

      <section className="closing section-pad" aria-labelledby="final-title">
        <div className="container-wide chapter-heading" data-scroll-reveal>
          <h2 id="final-title">¿Qué querés <em>traer a Guate?</em></h2>
          <p className="lead">Empezá con un enlace, el nombre del producto o una descripción. Te ayudamos a dar el siguiente paso.</p>
          <Link href={quotePath} className="button">Solicitá una cotización</Link>
        </div>
      </section>
      <ScrollReveals />
    </main>
  );
}
