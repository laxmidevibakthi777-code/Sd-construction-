import { BUSINESS, type ProjectFilter, type ProjectItem, type ServiceKey } from '../data/business';

export interface InquiryFormData {
  name: string;
  phone: string;
  service: ServiceKey;
  details: string;
}

export interface InquiryValidationErrors {
  name?: string;
  phone?: string;
  details?: string;
}

export const SERVICE_OPTIONS: ServiceKey[] = [
  'Building Construction',
  'Basement Waterproofing',
  'Bathroom Remodelling',
  'Other',
];

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidPhoneNumber(phone: string): boolean {
  const digits = normalizePhoneDigits(phone);
  // Accept 10-digit Indian mobile numbers or international/0-prefixed numbers (10-13 digits)
  return digits.length >= 10 && digits.length <= 13;
}

export function validateInquiry(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!isValidPhoneNumber(data.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (data.details.trim().length > 0 && data.details.trim().length < 8) {
    errors.details = 'Please share a bit more detail about your project (at least 8 characters).';
  }

  return errors;
}

export function buildTelUrl(phoneTel: string = BUSINESS.phoneTel): string {
  return `tel:${phoneTel}`;
}

export function buildWhatsAppUrl(message?: string, digits: string = BUSINESS.whatsappDigits): string {
  const text =
    message?.trim() ||
    `Hello ${BUSINESS.name}, I would like to request a quote for a construction project in Darbhanga.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildInquiryWhatsAppMessage(data: InquiryFormData): string {
  const parts = [
    `Hello ${BUSINESS.name},`,
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Service: ${data.service}`,
  ];
  if (data.details.trim()) {
    parts.push(`Project Details: ${data.details.trim()}`);
  }
  return parts.join('\n');
}

export function buildGoogleMapsDirectionsUrl(query: string = BUSINESS.mapQuery): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedUrl(query: string = BUSINESS.mapQuery): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export function filterProjects(projects: ProjectItem[], filter: ProjectFilter): ProjectItem[] {
  if (filter === 'All') return projects;
  return projects.filter((project) => project.category === filter);
}
