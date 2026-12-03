const WHATSAPP_URL_BASE = "https://wa.me/";
const EGYPT_COUNTRY_CODE = "20";

/**
 * Builds a wa.me link from a phone number stored in site settings.
 * Local numbers starting with 0 are normalised to the +20 country code.
 */
export function whatsappUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  if (digits.length === 0) return null;

  const normalized = digits.startsWith("0") ? `${EGYPT_COUNTRY_CODE}${digits.slice(1)}` : digits;

  return `${WHATSAPP_URL_BASE}${normalized}`;
}
