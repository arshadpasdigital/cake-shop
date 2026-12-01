const whatsappNumber = "9163350082"; // Demo number from the owner; replace before launch.

export const site = {
  name: "Junaira Bakes",
  tagline: "Sweet Surprises and Little Joys",
  location: "Chakka, Jorja · Baheri · Darbhanga, Bihar",
  shortLocation: "Darbhanga, Bihar",
  whatsappNumber,
  supportEmail: "support@junariabakes.shop",
  offer: {
    eyebrow: "Daily special",
    name: "Designer drip cakes",
    description: "Stylish cakes for modern celebrations.",
    occasions: ["Birthday", "Wedding", "Custom"],
  },
} as const;

export function whatsappOrderLink(message: string) {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(item = site.offer.name.toLowerCase()) {
  return `Hi ${site.name}, I'd love to order ${item}. My occasion and date are: `;
}
