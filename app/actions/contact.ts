'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Please provide your full name (at least 2 characters).'),
  email: z.string().email('Please enter a valid business email address.'),
  company: z.string().optional(),
  services: z.array(z.string()).min(1, 'Please select at least one service you are interested in.'),
  message: z.string().min(10, 'Please share a brief note about your project (at least 10 characters).'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export interface ContactActionResult {
  success: boolean;
  message: string;
  errors?: Partial<Record<keyof ContactFormData, string[]>>;
}

export async function submitContactAction(
  _prevState: ContactActionResult | null,
  formData: FormData
): Promise<ContactActionResult> {
  try {
    const rawData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      company: (formData.get('company') as string) || undefined,
      services: formData.getAll('services') as string[],
      message: formData.get('message') as string,
    };

    const validated = contactSchema.safeParse(rawData);

    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Please review the highlighted fields below.',
        errors: fieldErrors,
      };
    }

    console.log('[Anvaya Contact Inquiry Received]', validated.data);

    // Transmit lead directly to Google Sheet Webhook
    const GOOGLE_SHEET_WEBHOOK_URL =
      process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
      'https://script.google.com/macros/s/AKfycbzgdVLZl50XqHsAqND3ygu6OBArACh8VtNa1N1wptj8ZPGusAWJ4J5SSKW7sNB_A4W5VQ/exec';

    try {
      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validated.data),
        redirect: 'follow',
      });
    } catch (sheetError) {
      console.error('[Google Sheet Webhook Error]', sheetError);
    }

    return {
      success: true,
      message: 'Thank you for reaching out. We will review your requirements and respond within 24 hours.',
    };
  } catch (error) {
    console.error('[Anvaya Contact Action Error]', error);
    return {
      success: false,
      message: 'An unexpected error occurred while transmitting your request. Please email us directly at contact@anvayaautomation.com.',
    };
  }
}

/* =========================================================================
   Strategy Call Popup Modal Action
   ========================================================================= */

const strategyCallSchema = z.object({
  name: z.string().min(2, 'Please provide your full name (at least 2 characters).'),
  whatsapp: z.string().min(8, 'Please provide a valid WhatsApp number (at least 8 digits).'),
  email: z.string().email('Please enter a valid email address.'),
  service: z.string().min(1, 'Please select what you need automation for.'),
});

export type StrategyCallFormData = z.infer<typeof strategyCallSchema>;

export interface StrategyCallActionResult {
  success: boolean;
  message: string;
  errors?: Partial<Record<keyof StrategyCallFormData, string[]>>;
}

export async function submitStrategyCallAction(
  _prevState: StrategyCallActionResult | null,
  formData: FormData
): Promise<StrategyCallActionResult> {
  try {
    const rawData = {
      name: (formData.get('name') as string)?.trim() || '',
      whatsapp: (formData.get('whatsapp') as string)?.trim() || '',
      email: (formData.get('email') as string)?.trim() || '',
      service: (formData.get('service') as string)?.trim() || '',
    };

    const validated = strategyCallSchema.safeParse(rawData);

    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Please review the highlighted fields below.',
        errors: fieldErrors,
      };
    }

    console.log('[Anvaya Strategy Call Inquiry Received]', validated.data);

    // Transmit lead directly to Google Sheet Webhook
    const GOOGLE_SHEET_WEBHOOK_URL =
      process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
      'https://script.google.com/macros/s/AKfycbzgdVLZl50XqHsAqND3ygu6OBArACh8VtNa1N1wptj8ZPGusAWJ4J5SSKW7sNB_A4W5VQ/exec';

    try {
      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: validated.data.name,
          email: validated.data.email,
          company: `WhatsApp: ${validated.data.whatsapp}`,
          services: [validated.data.service],
          message: `Free 30-Min Strategy Call Request. WhatsApp: ${validated.data.whatsapp}. Focus: ${validated.data.service}. Source: Website Strategy Call Modal.`,
        }),
        redirect: 'follow',
      });
    } catch (sheetError) {
      console.error('[Google Sheet Webhook Error]', sheetError);
    }

    return {
      success: true,
      message: 'Thank you! We will reach out on WhatsApp/Email within 24 hours to confirm your 30-minute strategy call.',
    };
  } catch (error) {
    console.error('[Anvaya Strategy Call Action Error]', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please contact us directly at contact@anvayaautomation.com or +91 9313220796.',
    };
  }
}
