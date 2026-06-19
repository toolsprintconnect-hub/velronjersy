const WHATSAPP_NUMBER = "919144367928";

export function buildWhatsAppLink(size?: string, kit?: string) {
  const message = [
    "Hi,",
    "",
    "I want to order Argentina Jersey.",
    "",
    `Kit: ${kit ?? ""}`,
    `Size: ${size ?? ""}`,
    "Name:",
    "Address:",
    "Phone:",
    "",
    "Please share details."
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
