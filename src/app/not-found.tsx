import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-wide section-pad quote-page" id="contenido" tabIndex={-1}>
      <h1>No encontramos esa página</h1>
      <p className="lead">Desde el inicio podés explorar productos o preparar una solicitud de cotización.</p>
      <Link href="/" className="button mt-5">Volvé al inicio</Link>
    </main>
  );
}
