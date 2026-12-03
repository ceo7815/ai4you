/** Business WhatsApp number from the Figma footer (+971 50 825 5251); can be overridden by env. Prefilled message per locale comes from messages. */
export function whatsappHref(text: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "971508255251";
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
