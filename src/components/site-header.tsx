import Image from "next/image";
import Link from "next/link";
import { navigation } from "../data/home";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container-wide header-row">
        <Link href="/" className="brand" aria-label="El Puente, inicio">
          <Image src="/images/homepage/el-puente-mark.webp" width={48} height={48} alt="" />
          <span>El Puente</span>
        </Link>
        <nav className="desktop-nav" aria-label="Menú principal">
          {navigation.filter(({ primary }) => primary).map(({ label, id }) => (
            <Link href={`/#${id}`} key={id}><span className="bridge-label">{label}</span></Link>
          ))}
          <Link href="/politicas" className="desktop-policies"><span className="bridge-label">Políticas</span></Link>
        </nav>
        <Link href="/request-product" className="button desktop-quote">Cotizá un producto</Link>
        <MobileNav />
      </div>
    </header>
  );
}
