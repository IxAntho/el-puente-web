import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./admin.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <main className="admin-shell" id="contenido" tabIndex={-1}>{children}</main>;
}
