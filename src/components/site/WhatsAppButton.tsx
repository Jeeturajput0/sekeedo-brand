import { Link } from "@tanstack/react-router";

import { site } from "@/data/site";

/** WhatsApp glyph (brand icon, not part of lucide-react). */
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.14h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.53 3.69-8.21 8.22-8.21 2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.53-3.69 8.19-8.23 8.19Zm4.51-6.13c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.76 2.68 4.26 3.76.6.26 1.06.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

/**
 * Floating WhatsApp action. While the number is a placeholder it links to the
 * contact form instead of opening a made-up chat, so visitors are not misled.
 */
export function WhatsAppButton() {
  const { number, isPlaceholder } = site.contact.whatsapp;
  const className =
    "grid size-12 cursor-pointer place-items-center rounded-full bg-whatsapp text-white shadow-lift transition-all duration-300 hover:-translate-y-1 hover:shadow-brand";

  if (isPlaceholder) {
    return (
      <Link
        to="/contact"
        search={{ type: "general" }}
        aria-label="Contact SKEEDO"
        title="WhatsApp chat link will be added once the number is confirmed"
        className={className}
      >
        <WhatsAppIcon />
      </Link>
    );
  }

  const digits = number.replace(/\D/g, "");
  const message = encodeURIComponent(
    "Hello SKEEDO, I would like to know more about your safety footwear.",
  );
  return (
    <a
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SKEEDO on WhatsApp"
      className={className}
    >
      <WhatsAppIcon />
    </a>
  );
}
