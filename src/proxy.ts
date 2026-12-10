import { NextResponse, type NextRequest } from "next/server";
import { resolveQuoteContext } from "./lib/quotes/context";

export function proxy(request: NextRequest) {
  const { localProduct, selectedService, selectedCategory } = resolveQuoteContext(
    Object.fromEntries(request.nextUrl.searchParams),
  );
  const context = new URLSearchParams();
  if (localProduct) {
    context.set("source", "local-delivery");
    context.set("product", localProduct.id);
  } else if (selectedCategory) {
    context.set("source", "category");
    context.set("category", selectedCategory.image);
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
  matcher: [{ source: "/request-product", has: [{ type: "query", key: "query" }] }],
};
