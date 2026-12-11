import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowDown, ArrowRight, Heart, Package, Sparkles } from "lucide-react";
import { LocalDelivery } from "../components/local-delivery";
import { PurchaseBenefits } from "../components/purchase-benefits";
import { QuickRequestForm } from "../components/quick-request-form";
import { ScrollReveals } from "../components/scroll-reveals";
import { SeasonalGuide } from "../components/seasonal-guide";
import { Services } from "../components/services";
import { SocialLinks } from "../components/social-links";
import { process, retailers } from "../data/home";
import { analyticsAction } from "../lib/analytics/contract";
import { getPublicCatalog } from "../lib/cms/public";
import { usesManagedContent } from "../lib/supabase/config";
import { siteUrl } from "../lib/site-url";
import "./home.css";

const quotePath = "/request-product";
const title = "El Puente | Compras de Estados Unidos a Guatemala";
const description = "Comprá mejor en Estados Unidos con El Puente. Compramos por vos, recibimos tus pedidos con casillero y te ayudamos a abastecer tu negocio en Guatemala.";

export const metadata: Metadata = {
  description,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    title,
    description,
    locale: "es_GT",
    type: "website",
    siteName: "El Puente",
    url: siteUrl ? "/" : undefined,
    images: siteUrl ? [{ url: "/images/homepage/box-story.webp", width: 880, height: 753, alt: "Caja de pedidos preparados por El Puente" }] : undefined,
  },
};

export default async function HomePage() {
  if (usesManagedContent()) await connection();
  const { categories, recommendations, seasons } = await getPublicCatalog();

  return (
    <main className="home" id="contenido" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container-wide">
          <div className="hero-copy">
            <p className="eyebrow">El Puente · Desde Guate</p>
            <h1 id="hero-title">Comprá mejor. <em>Comprá en Estados Unidos.</em></h1>
            <p className="lead">Algo para estrenar, un regalo o nuevas ideas para tu negocio. Compramos por vos, recibimos tus compras con casillero o te ayudamos a abastecerte en Estados Unidos.</p>
            <div className="hero-actions">
              <Link href={quotePath} className="button">Cotizá un producto</Link>
              <a href="#servicios" className="text-link">
                <span className="bridge-label">Conocé los servicios</span><ArrowDown size={16} className="link-arrow link-arrow-down" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="hero-stage">
            <div className="hero-stack">
              <div className="hero-shot hero-shot-care">
                <Image src="/images/products/IMG-PRioDeJaneiro.jpg" alt="Set y botella de cuidado personal de Sol de Janeiro sostenidos en la mano" width={900} height={1600} sizes="(min-width: 1100px) 285px, (min-width: 700px) 25vw, 30vw" />
              </div>
              <div className="hero-shot hero-shot-shoes">
                <Image src="/images/products/IMG-PdidasSamba.png" alt="Tenis crema con franjas azules sobre una mesa" width={1672} height={941} preload sizes="(min-width: 1100px) 390px, (min-width: 700px) 36vw, 42vw" />
              </div>
              <div className="hero-shot hero-shot-routine">
                <Image src="/images/products/IMG-PStanleyBottle.png" alt="Botella lila de uso diario sostenida en la mano" width={941} height={1672} sizes="(min-width: 1100px) 230px, (min-width: 700px) 22vw, 27vw" />
              </div>
              <Sparkles className="hero-sparkle" aria-hidden="true" />
            </div>
            <figcaption><Heart size={18} aria-hidden="true" /> Hallazgos de compras reales con El Puente</figcaption>
          </figure>

          <section className="quick-panel" aria-labelledby="quick-title">
            <div>
              <h2 id="quick-title">¿Ya tenés algo en mente?</h2>
              <p id="quick-help">Pegá un enlace o escribí el nombre del producto.</p>
            </div>
            <QuickRequestForm quotePath={quotePath} />
          </section>
        </div>
      </section>

      <Services quotePath={quotePath} />

      <section id="explorar" className="discovery section-pad" aria-labelledby="explore-title" tabIndex={-1}>
        <div className="container-wide">
          <div className="chapter-heading discovery-heading" data-scroll-reveal>
            <div>
              <p className="eyebrow">Ideas para tu próxima compra</p>
              <h2 id="explore-title">Para tus días <em>y tus planes.</em></h2>
            </div>
            <p className="lead">Pensá en algo que usarías un montón, en ese regalo que tenés en mente o en lo que te hace falta para tu próximo plan.</p>
          </div>

          {categories.length === 0 && <p className="lead">¿Ya tenés algo en mente? <Link className="text-link" href={quotePath}>Pedí una cotización.</Link></p>}
          {categories.length > 0 && <div className="category-grid">
            {categories.map(({ id, name, theme, photo, description }, index) => (
              <article className={`category category-${theme}${index === 0 && categories.length >= 3 ? " category-featured" : ""}`} data-scroll-reveal key={id}>
                <Link className="category-link" href={{ pathname: quotePath, query: { category: id, source: "category" } }}
                  {...analyticsAction("product_interest", { category: id, placement: "discovery" }, { category: id })}>
                  <div className="category-media">
                    <Image className="category-photo" src={photo.src} alt="" width={photo.width} height={photo.height} sizes={photo.sizes} />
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
          </div>}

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

      <LocalDelivery quotePath={quotePath} products={recommendations} />

      <section className="why-chapter section-pad" aria-labelledby="why-title">
        <div className="container-wide why-grid">
          <div className="chapter-heading" data-scroll-reveal>
            <p className="eyebrow">Evaluá tus opciones</p>
            <h2 id="why-title">Más opciones para <em>elegir mejor.</em></h2>
            <p className="lead">El color que querías, tu talla o un modelo que va mejor con tu rutina. Mirá qué encontrás en Estados Unidos y compará el costo total antes de elegir.</p>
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
          <SeasonalGuide seasons={seasons} />
          <div className="timing-notes">
            <section className="timing-tech" aria-labelledby="timing-tech-title">
              <p className="eyebrow">Tecnología</p>
              <h3 id="timing-tech-title">¿Salió un modelo nuevo?</h3>
              <p>Pensá qué funciones usás para estudiar, trabajar o entrenar. A veces la generación anterior baja de precio. Guardá el precio habitual para comparar promos como Black Friday o Cyber Monday.</p>
            </section>
            <section id="oportunidades" className="opportunity" aria-labelledby="opportunities-title" tabIndex={-1}>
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
        <section id="como-funciona" className="container-wide section-pad process-section" aria-labelledby="process-title" tabIndex={-1}>
          <div className="chapter-heading" data-scroll-reveal>
            <p className="eyebrow">Cómo funciona · Compramos por vos</p>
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
        <PurchaseBenefits />
      </div>

      <div className="trust section-pad">
        <div className="container-wide">
          <section id="nosotros" aria-labelledby="about-title" tabIndex={-1}>
            <div className="trust-grid">
              <div className="trust-copy chapter-heading" data-scroll-reveal>
                <p className="eyebrow">Sobre El Puente</p>
                <h2 id="about-title">Tu curiosidad <em>nos conecta.</em></h2>
                <p className="lead">El Puente nació para acercarte lo que podés descubrir en Estados Unidos. Desde un regalo muy pensado hasta algo para ese pasatiempo que querés probar.</p>
                <p>Somos un equipo de Guate. Podés contar con nosotros para que compremos por vos, recibamos tus pedidos con casillero o exploremos cómo abastecer tu negocio.</p>
              </div>

              <figure className="trust-visual" data-scroll-reveal="photos">
                <Image className="trust-work" src="/images/homepage/worktable.webp" alt="Mesa de trabajo de El Puente con una tableta, etiquetas y artículos listos para empacar" width={1672} height={941} sizes="(min-width: 1344px) 560px, (min-width: 960px) 42vw, 85vw" />
                <Image className="trust-detail" src="/images/homepage/packing.webp" alt="Prendas protegidas y acomodadas dentro de una caja abierta" width={900} height={650} sizes="(min-width: 1344px) 365px, (min-width: 960px) 28vw, (min-width: 640px) 53vw, 86vw" />
                <figcaption>Así preparamos tus compras, desde la mesa de trabajo hasta la caja.</figcaption>
              </figure>
            </div>

            <nav className="about-social" aria-labelledby="about-social-title">
              <div>
                <h3 id="about-social-title">Sigamos en contacto.</h3>
                <p>Encontrá ideas nuevas o escribinos si ya tenés algo en mente.</p>
              </div>
              <SocialLinks placement="about" />
            </nav>
          </section>

          <section id="envios" className="shipping-panel" aria-labelledby="shipping-title" tabIndex={-1}>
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

      <section className="closing section-pad" aria-labelledby="final-title">
        <div className="container-wide chapter-heading" data-scroll-reveal>
          <h2 id="final-title">¿Qué querés <em>estrenar o regalar?</em></h2>
          <p className="lead">Empezá tu cotización con el nombre del producto, una descripción o el enlace.</p>
          <Link href={quotePath} className="button">Solicitá una cotización</Link>
        </div>
      </section>
      <ScrollReveals />
    </main>
  );
}
