import { business } from '../config';

/** WhatsApp chat link with the default message already typed. */
export const whatsappLink = business.whatsapp
  ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMessage)}`
  : '';
