export const DEFAULT_EMAIL_TEMPLATE = {
  subject: "Website services for {business_name}",
  body: `Hi {business_name},

I found your business on Google Maps while looking for services in {address}.

I noticed that you don't seem to have a dedicated website listed. In today's digital age, a professional website is crucial for building trust and acquiring new customers.

I specialize in building high-converting, modern websites for local businesses like yours. I'd love to help {business_name} establish a strong online presence.

Are you available for a quick 10-minute chat next week to discuss how we can grow your business?

Best regards,
[Your Name]
Web Developer`
};

export const DEFAULT_SMS_TEMPLATE = {
  body: "Hi {business_name}, I saw your business on Maps near {address} and noticed you don't have a website. I build sites for local businesses. Up for a chat? - [Your Name]"
};