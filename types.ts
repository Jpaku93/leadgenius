export interface Business {
  id: string;
  name: string;
  address: string;
  phoneNumber?: string;
  website?: string;
  email?: string;
  hasWebsite: boolean;
  notes?: string;
  emailSent?: boolean;
  smsSent?: boolean;
}

export interface EmailTemplate {
  subject: string;
  body: string;
}

export interface SmsTemplate {
  body: string;
}

export interface GeneratedMessage {
  businessId: string;
  subject?: string;
  body: string;
  status: 'draft' | 'sent';
  type: 'email' | 'sms';
}

export type LoadingState = 'idle' | 'searching' | 'generating_emails' | 'generating_sms' | 'sending';