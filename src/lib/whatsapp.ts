export const BRAND = {
  name: "Gifts of Love",
  founder: "Apoorva",
  phoneDisplay: "+91 8851923181",
  phoneNumeric: "918851923181",
  instagramHandle: "@giftsoflove___",
  instagramUrl: "https://www.instagram.com/giftsoflove___/",
  youtubeHandle: "@giftsoflovee",
  youtubeUrl: "https://www.youtube.com/@giftsoflovee",
  verifiedClientsCount: "100+",
  location: "New Delhi, India — Delivery Across India",
} as const;

export const getWhatsAppProductLink = (productName: string) => {
  const message = `Hi Gifts of Love! I visited your website and want to ask about customizing "${productName}". Please share the price, printing options, and minimum order quantity.`;
  return `https://wa.me/918851923181?text=${encodeURIComponent(message)}`;
};

export const getWhatsAppMoreDesignsLink = (referenceName: string) => {
  const message = `Hi Gifts of Love! I saw "${referenceName}" on your website. Please share more colors, styles, and designs like these on WhatsApp.`;
  return `https://wa.me/918851923181?text=${encodeURIComponent(message)}`;
};

export const getWhatsAppGeneralLink = (customMessage?: string) => {
  const message =
    customMessage ??
    "Hi Apoorva / Gifts of Love! I visited your website and would like to ask about custom gifts and see more designs on WhatsApp.";
  return `https://wa.me/918851923181?text=${encodeURIComponent(message)}`;
};
