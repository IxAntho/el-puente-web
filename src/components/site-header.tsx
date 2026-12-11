import Image from "next/image";
import Link from "next/link";
import { navigation } from "../data/home";
import { MobileNav } from "./mobile-nav";
import { NavigationIsland } from "./navigation-island";

export function SiteHeader() {
  return (
    <NavigationIsland>
      <div className="header-row">
        <Link href="/" className="brand" aria-label="El Puente, inicio">
          <Image src="/images/homepage/el-puente-mark.webp" width={48} height={48} alt="" />
          <span>El Puente</span>
        </Link>
        <nav className="desktop-nav" aria-label="Menú principal">
          {navigation.filter(({ primary }) => primary).map(({ label, id }) => (
            <a href={`/#${id}`} data-nav-section={id} key={id}><span className="bridge-label">{label}</span></a>
          ))}
          <Link href="/politicas" data-nav-page><span className="bridge-label">Políticas</span></Link>
        </nav>
        <Link href="/request-product" className="button header-quote" data-nav-page>Cotizá un producto</Link>
        <MobileNav />
      </div>
    </NavigationIsland>
  );
}
