import { GoogleGenAI } from '@google/genai';
import { Business, EmailTemplate, SmsTemplate } from '../types';

const genClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_ID = 'gemini-2.5-flash';

export const searchBusinesses = async (
  query: string,
  location: { lat: number; lng: number } | null
): Promise<Business[]> => {

  const toolConfig: any = {};

  if (location) {
    toolConfig.retrievalConfig = {
      latLng: {
        latitude: location.lat,
        longitude: location.lng
      }
    };
  }

  const prompt = `
    find leads for web development services.
    
    Task:
    1. Search for "${query}" using maps. Find at least 20 businesses.
    2. For EACH business found, verify if they have an existing website.
       - Check the listing for a website link.
       - If no website, search for the business name and location.
       - Look for an official custom domain.
    
    3. Rules for "website" field:
       - If custom domain (e.g., bobsplumbing.com), set "website" to that URL.
       - If only social media, set "website" to null.
       - If "business.site", you can include it, but it will be flagged.
    
    Extract details:
    - Name
    - Address
    - Phone Number
    - Website URL
    - Email
    
    OUTPUT FORMAT:
    Return ONLY a raw JSON array of objects. No markdown.
    
    Example:
    [
      { "name": "Business A", "address": "123 Main St", "phoneNumber": "555-0100", "website": "https://example.com" },
      { "name": "Business B", "address": "456 Oak Ave", "phoneNumber": null, "website": null }
    ]
  `;

  try {
    const response = await genClient.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }, { googleSearch: {} }],
        toolConfig: toolConfig,
        temperature: 0.1,
      },
    });

    const text = response.text || '';

    const jsonStart = text.indexOf('[');
    const jsonEnd = text.lastIndexOf(']');

    if (jsonStart === -1 || jsonEnd === -1) {
      return [];
    }

    const jsonStr = text.substring(jsonStart, jsonEnd + 1);
    const rawData = JSON.parse(jsonStr);

    const businesses: Business[] = rawData.map((item: any, index: number) => {
      const website = item.website || item.url;

      let hasWebsite = false;
      if (website && website.length > 0) {
        const lowerWeb = website.toLowerCase();
        const isBusinessSite = lowerWeb.includes('business.site') || lowerWeb.includes('google.com/business');
        const isSocial = lowerWeb.includes('facebook.com') || lowerWeb.includes('yelp.com') || lowerWeb.includes('instagram.com') || lowerWeb.includes('linkedin.com');

        if (!isBusinessSite && !isSocial) {
          hasWebsite = true;
        }
      }

      return {
        id: `biz-${Date.now()}-${index}`,
        name: item.name || 'Unknown Business',
        address: item.address || 'No address found',
        phoneNumber: item.phoneNumber || item.phone || '',
        website: website || undefined,
        email: item.email || undefined,
        hasWebsite: hasWebsite,
        emailSent: false,
        smsSent: false,
      };
    });

    return businesses;

  } catch (error) {
    console.error('Error searching businesses:', error);
    throw error;
  }
};

export const generatePersonalizedEmail = (
  business: Business,
  template: EmailTemplate
): { subject: string; body: string } => {

  const replacePlaceholders = (text: string) => {
    return text
      .replace(/{business_name}/g, business.name)
      .replace(/{address}/g, business.address || '');
  };

  return {
    subject: replacePlaceholders(template.subject),
    body: replacePlaceholders(template.body)
  };
};

export const generatePersonalizedSms = (
  business: Business,
  template: SmsTemplate
): { body: string } => {

  const replacePlaceholders = (text: string) => {
    return text
      .replace(/{business_name}/g, business.name)
      .replace(/{address}/g, business.address || '');
  };

  return {
    body: replacePlaceholders(template.body)
  };
};
