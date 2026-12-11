import { NextResponse, type NextRequest } from "next/server";
import { bundledCatalog } from "./lib/cms/assets";
import { getPublicCatalog } from "./lib/cms/public";
import { resolveQuoteContext } from "./lib/quotes/context";
import { refreshAdminSession } from "./lib/supabase/admin-client";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin" || request.nextUrl.pathname.startsWith("/admin/")) {
    return refreshAdminSession(request);
  }

  const params = Object.fromEntries(request.nextUrl.searchParams);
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
  const destination = new URL("/request-product", request.url);
  destination.search = context.toString();
  return NextResponse.redirect(destination, {
    status: 307,
    headers: {
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}

export const config = {
  matcher: ["/admin/:path*", { source: "/request-product", has: [{ type: "query", key: "query" }] }],
};
