import { z } from 'zod';

export interface ContactValidationMessages {
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  eventType: string;
  boothSize: string;
}

export function createContactSchema(messages: ContactValidationMessages) {
  return z.object({
    firstName: z.string().trim().min(2, messages.firstName).max(60),
    lastName: z.string().trim().min(2, messages.lastName).max(60),
    company: z.string().trim().min(2, messages.company).max(100),
    phone: z
      .string()
      .trim()
      .min(7, messages.phone)
      .max(25)
      .regex(/^[+\d\s().-]+$/, messages.phone),
    eventType: z.string().min(1, messages.eventType),
    boothSize: z.string().min(1, messages.boothSize),
    message: z.string().trim().max(2000).optional(),
  });
}

export interface ContactFormState {
  firstName: string;
  lastName: string;
  company: string;
  eventType: string;
  boothSize: string;
  phone: string;
  logo: File | null;
  message: string;
  website: string;
}

export const INITIAL_CONTACT_STATE: ContactFormState = {
  firstName: '',
  lastName: '',
  company: '',
  eventType: '',
  boothSize: '',
  phone: '',
  logo: null,
  message: '',
  website: '',
};
