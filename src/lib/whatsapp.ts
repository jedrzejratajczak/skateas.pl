export const WHATSAPP_GREETING =
  'Dzień dobry, piszę ze strony skateas.pl w sprawie zajęć z deskorolki.';

export function whatsappUrl(phoneHref: string, message = WHATSAPP_GREETING) {
  const number = phoneHref.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
