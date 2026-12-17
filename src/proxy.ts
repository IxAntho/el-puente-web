import { NextResponse, type NextRequest } from "next/server";
import { bundledCatalog } from "./lib/cms/assets";
import { getPublicCatalog } from "./lib/cms/public";
import { resolveQuoteContext } from "./lib/quotes/context";
import { refreshAdminSession } from "./lib/supabase/admin-client";
import { isPreview, quoteOrigin } from "./lib/site-url";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin" || request.nextUrl.pathname.startsWith("/admin/")) {
    return refreshAdminSession(request);
  }

  const params = Object.fromEntries(["source", "category", "product", "service"].map(name => {
    const values = request.nextUrl.searchParams.getAll(name);
    return [name, values.length === 1 ? values[0] : undefined];
  }));
  const needsCatalog = params.source === "category" || params.source === "local-delivery";
  const { localProduct, selectedService, selectedCategory } = resolveQuoteContext(
    params, needsCatalog ? await getPublicCatalog() : bundledCatalog,
  );
  const context = new URLSearchParams();
  if (localProduct) {
    context.set("source", "local-delivery");
    context.set("product", localProduct.id);
  } else if (selectedCategory) {
    context.set("source", "category");
    context.set("category", selectedCategory.id);
  } else if (selectedService) {
    context.set("service", selectedService.id);
  }

  // Redirect before rendering so legacy free text stays out of the HTML and Flight data.
  const local = request.nextUrl.protocol === "http:"
    && ["localhost", "127.0.0.1", "[::1]"].includes(request.nextUrl.hostname);
  const origin = local && (!quoteOrigin || isPreview) ? request.nextUrl.origin : quoteOrigin;
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
  if (!origin) return new NextResponse(null, { status: 400, headers });
  const destination = new URL("/request-product", origin);
  destination.search = context.toString();
  return NextResponse.redirect(destination, { status: 307, headers });
}

export const config = {
  matcher: ["/admin/:path*", { source: "/request-product", has: [{ type: "query", key: "query" }] }],
};
