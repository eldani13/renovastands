import { siteConfig } from '@/config/site';

export function sanitizePhone(input: string): string {
  return input.replace(/\D/g, '');
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = siteConfig.whatsappNumber
): string {
  const cleanPhone = sanitizePhone(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildProductQuoteWhatsAppUrl({
  title,
  description,
  specs,
  locale,
}: {
  title: string;
  description: string;
  specs: string[];
  locale: 'es' | 'en';
}): string {
  const copy =
    locale === 'es'
      ? {
          greeting:
            'Hola, me gustaría recibir información sobre el siguiente producto:',
          product: 'Producto',
          description: 'Descripción',
          specs: 'Especificaciones',
          closing: 'Quedo atento(a) a su respuesta. ¡Gracias!',
        }
      : {
          greeting:
            'Hello, I would like to receive information about the following product:',
          product: 'Product',
          description: 'Description',
          specs: 'Specifications',
          closing: 'I look forward to your response. Thank you!',
        };

  const parts = [
    copy.greeting,
    '',
    `${copy.product}: ${title}`,
    `${copy.description}: ${description}`,
  ];

  if (specs.length > 0) {
    parts.push(`${copy.specs}: ${specs.join(', ')}`);
  }

  parts.push('', copy.closing);

  return buildWhatsAppUrl(parts.join('\n'));
}
