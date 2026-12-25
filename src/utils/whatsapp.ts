import { SITE_CONFIG } from '../config/siteConfig';

export function buildWhatsappUrl(message?: string): string {
  const text = (message || SITE_CONFIG.defaultWhatsappMessage).trim();
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
