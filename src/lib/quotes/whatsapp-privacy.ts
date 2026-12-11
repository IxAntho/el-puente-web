const sensitiveLabel = /(?:\bdpi\b|pasaporte|\bnit\b|contrase[ñn]a|password|direcci[oó]n(?:\s+(?:de entrega|exacta))?|tel[eé]fono|correo(?: electr[oó]nico)?|n[uú]mero de (?:tarjeta|cuenta)|\bcvv\b|access_token|client_secret|api[_-]?key)\s*[:=]\s*\S/iu;
const email = /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i;
const guatemalaPhone = /\+502[ -]?\d{4}[ -]?\d{4}(?!\d)/;

function looksLikePaymentNumber(text: string) {
  const digits = text.replace(/\D/g, "");
  if (![15, 16, 19].includes(digits.length)) return false;

  let sum = 0;
  for (let offset = 0; offset < digits.length; offset++) {
    const digit = Number(digits[digits.length - 1 - offset]);
    const doubled = offset % 2 ? 2 * digit : digit;
    sum += doubled > 9 ? doubled - 9 : doubled;
  }
  return sum % 10 === 0;
}

export function hasSensitiveQuoteText(draft: string) {
  // Also inspect percent-encoded details pasted as part of product links.
  const text = draft.replace(/(?:%[0-9a-f]{2})+/gi, (part) => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part;
    }
  });
  return sensitiveLabel.test(text) || email.test(text) || guatemalaPhone.test(text) ||
    [...text.matchAll(/(?<![\d-])(?:\d[ -]?){14,18}\d(?![\d-])/g)].some(([candidate]) => looksLikePaymentNumber(candidate));
}
