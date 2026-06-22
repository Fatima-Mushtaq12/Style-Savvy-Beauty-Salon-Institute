/* Link builders shared across components. */

/** Build a WhatsApp deep link with an optional pre-filled message. */
export function waLink(whatsapp, message = "") {
  const digits = String(whatsapp || "").replace(/[^\d]/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

/** Build a tel: link from a (possibly pretty-formatted) phone number. */
export function telLink(phone) {
  return `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
}

/** Build a mailto: link with optional subject/body. */
export function mailLink(email, subject = "", body = "") {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}${params.length ? "?" + params.join("&") : ""}`;
}
