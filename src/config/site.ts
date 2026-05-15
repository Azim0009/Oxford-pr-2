// Edit your contact details and social links here.
export const siteConfig = {
  name: "Oxford Educational Center",
  shortName: "Oxford EC",
  tagline: "Learn English with Confidence",
  phone: "+992 XX XXX XXXX",
  phoneHref: "tel:+99200000000",
  email: "info@oxfordcenter.tj",
  address: "Dushanbe, Tajikistan",
  workingHours: "Mon – Sat: 9:00 – 20:00",
  social: {
    instagram: "https://instagram.com/your_handle",
    // WhatsApp number in international format, no '+' or spaces.
    whatsappNumber: "992000000000",
    whatsappMessage: "Hello! I'd like to learn more about Oxford Educational Center.",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12158.71!2d68.7870!3d38.5598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDushanbe!5e0!3m2!1sen!2s!4v1700000000000",
};

export const whatsappLink = `https://wa.me/${siteConfig.social.whatsappNumber}?text=${encodeURIComponent(siteConfig.social.whatsappMessage)}`;
