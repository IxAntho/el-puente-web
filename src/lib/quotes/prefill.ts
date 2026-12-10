"use client";

// The quick form and quote share this one-time handoff within the current tab.
let product = "";

export function stageQuoteProduct(value: string) {
  product = value;
}

export function readQuoteProduct() {
  return product;
}

export function clearQuoteProduct() {
  product = "";
}
