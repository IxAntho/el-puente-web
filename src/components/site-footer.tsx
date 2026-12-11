import Image from "next/image";
import Link from "next/link";
import { getCopyrightYear } from "../data/brand";
import { navigation } from "../data/home";
import { CopyrightYear } from "./copyright-year";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-wide">
        <div className="footer-row">
          <div className="footer-brand">
            <Link className="brand" href="/" aria-label="El Puente, inicio">
              <Image src="/images/homepage/el-puente-mark.webp" alt="" width={48} height={48} />
              <span>El Puente</span>
            </Link>
            <p>Desde Guate, te acercamos al mercado de Estados Unidos con compras asistidas, casillero y soluciones para tu negocio.</p>
          </div>
          <nav className="footer-nav" aria-label="Enlaces de pie de página">
            <div>
              <p>Encontrá qué comprar</p>
              {navigation.filter(({ group }) => group === "market").map(({ label, id }) => (
                <a href={`/#${id}`} key={id}><span className="bridge-label">{label}</span></a>
              ))}
            </div>
            <div>
              <p>Comprá con El Puente</p>
              {navigation.filter(({ group }) => group === "service").map(({ label, id }) => (
                <a href={`/#${id}`} key={id}><span className="bridge-label">{label}</span></a>
              ))}
              <Link href="/request-product"><span className="bridge-label">Solicitá un producto</span></Link>
              <Link href="/politicas"><span className="bridge-label">Políticas comerciales</span></Link>
            </div>
          </nav>
          <nav className="footer-social" aria-labelledby="footer-social-title">
            <p id="footer-social-title">Redes y contacto</p>
            <SocialLinks placement="footer" />
          </nav>
        </div>
        <p className="footer-copyright">© <CopyrightYear initialYear={getCopyrightYear()} /> El Puente. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
