import Image from "next/image";
import Link from "next/link";
import { AdminForm } from "./admin-form";
import { logout } from "./auth-actions";

export function AdminHeading({ title, signedIn = false, navigation = false, current }: {
  title: string;
  signedIn?: boolean;
  navigation?: boolean;
  current?: "home" | "content" | "cycles";
}) {
  return (
    <>
      <header className="admin-heading">
        <div>
          <div className="brand">
            <Image src="/images/homepage/el-puente-mark.webp" width={48} height={48} alt="" />
            <span>El Puente</span>
          </div>
          <p className="eyebrow">Administración</p>
          <h1>{title}</h1>
        </div>
        {signedIn && <AdminForm action={logout} label="Cerrar sesión" secondary />}
      </header>
      {navigation && <nav className="admin-nav" aria-label="Administración">
        <Link href="/admin" aria-current={current === "home" ? "page" : undefined}>Inicio</Link>
        <Link href="/admin/contenido" aria-current={current === "content" ? "page" : undefined}>Contenido</Link>
        <Link href="/admin/ciclos" aria-current={current === "cycles" ? "page" : undefined}>Ciclos de importación</Link>
        <span>Entrega inmediata <small>Próximamente</small></span>
      </nav>}
    </>
  );
}
