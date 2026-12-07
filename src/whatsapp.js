import { BUSINESS } from './data/config.js';

export const formatPrice = (usd) => `USD ${new Intl.NumberFormat('es-BO').format(usd)}`;
export const formatKm = (km) => (km === 0 ? '0 km' : `${new Intl.NumberFormat('es-BO').format(km)} km`);

export const INTENTS = {
  negociar: 'Negociar el precio',
  pregunta: 'Tengo una pregunta',
  visita: 'Quiero verlo en persona',
};

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Mensaje para consultar sobre un vehículo del catálogo. */
export function vehicleMessage(v, { name, intent, offer, comment }, pageUrl) {
  const lines = [
    `Hola ${BUSINESS.name}${name ? `, soy ${name}` : ''}.`,
    '',
    `Me interesa: *${v.brand} ${v.model} ${v.year}*`,
    `Precio de referencia: ${formatPrice(v.price)}`,
    `Motivo: ${INTENTS[intent] || INTENTS.pregunta}`,
  ];
  if (intent === 'negociar' && offer) {
    lines.push(`Mi oferta: USD ${new Intl.NumberFormat('es-BO').format(offer)}`);
  }
  if (comment?.trim()) lines.push('', `Comentario: ${comment.trim()}`);
  if (pageUrl) lines.push('', `Ref: ${pageUrl}`);
  return lines.join('\n');
}

/** Mensaje general desde la sección de contacto. */
export function contactMessage({ name, vehicle, service, comment }) {
  const lines = [`Hola ${BUSINESS.name}${name ? `, soy ${name}` : ''}.`];
  if (service) lines.push(`Servicio: ${service}`);
  if (vehicle?.trim()) lines.push(`Mi vehículo: ${vehicle.trim()}`);
  if (comment?.trim()) lines.push('', comment.trim());
  return lines.join('\n');
}
