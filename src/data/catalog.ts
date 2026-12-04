export type CategorySlug =
  | "all"
  | "diaries-pens"
  | "flasks-mugs"
  | "corporate-apparel"
  | "neon-signage";

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categorySlug: Exclude<CategorySlug, "all">;
  image: string;
  alt: string;
  shortDescription: string;
  customizationOptions: string[];
  moqLabel: string;
  turnaround: string;
  clientProofTag?: string;
  packaging: string;
  highlights: string[];
}

export interface CategoryExploreCard {
  id: string;
  categorySlug: Exclude<CategorySlug, "all">;
  title: string;
  subtitle: string;
  sampleColors: string[];
  whatsappSubject: string;
}

export interface CategoryFilter {
  slug: CategorySlug;
  label: string;
}

export const CATEGORY_FILTERS: CategoryFilter[] = [
  { slug: "all", label: "All Products" },
  { slug: "diaries-pens", label: "Diaries & Pens" },
  { slug: "flasks-mugs", label: "Flasks & Mugs" },
  { slug: "corporate-apparel", label: "T-Shirts & Caps" },
  { slug: "neon-signage", label: "Neon Signs" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "diary-blue-leather-strap",
    name: "Royal Blue & Grey Magnetic Diary Set",
    category: "Office Diaries & Pen Sets",
    categorySlug: "diaries-pens",
    image: "/images/diary-blue-leather-strap.jpg",
    alt: "Royal Blue and Grey leather-finish magnetic diary with matching blue and gold metal pen in a gift box",
    shortDescription:
      "Blue and grey leather-finish diary with matching gold-clip pen in a gift box.",
    customizationOptions: ["Logo Embossing", "Gold / Silver Print", "Pen Name Print"],
    moqLabel: "Min. Order: 15 Sets",
    turnaround: "5–7 Days",
    packaging: "Neat foam-fitted gift box",
    highlights: [
      "Smooth blue and grey cover with an easy magnetic strap lock",
      "Matching royal blue metal pen with gold clip",
      "Free digital logo preview sent before printing",
    ],
  },
  {
    id: "diary-ribbed-blue-gold",
    name: "Navy & Sky-Blue Diary with Gold Pen",
    category: "Office Diaries & Pen Sets",
    categorySlug: "diaries-pens",
    image: "/images/diary-ribbed-blue-gold.jpg",
    alt: "Textured navy and sky-blue magnetic diary with a black-and-gold pen in a gift box",
    shortDescription:
      "Textured navy and sky-blue diary with a black-and-gold pen in a gift box.",
    customizationOptions: ["Color Logo Print", "Foil Print", "Pen Engraving"],
    moqLabel: "Min. Order: 15 Sets",
    turnaround: "5–7 Days",
    packaging: "Kraft-border hard gift box",
    highlights: [
      "Ribbed navy top paired with a clean sky-blue bottom cover",
      "Black and gold metal pen included in the box",
      "Great for client gifts and new employee welcome kits",
    ],
  },
  {
    id: "diary-black-2027-edition",
    name: "Black 2027 Gold-Print Diary Set",
    category: "Office Diaries & Pen Sets",
    categorySlug: "diaries-pens",
    image: "/images/diary-black-2027-edition.jpg",
    alt: "Matte black stitched 2027 diary with gold foil print and matte black metal pen",
    shortDescription:
      "Matte black 2027 diary with gold print and a matching black metal pen.",
    customizationOptions: ["Gold Foil Print", "Individual Names", "Custom First Page"],
    moqLabel: "Min. Order: 10 Sets",
    turnaround: "4–6 Days",
    clientProofTag: "2027 Edition",
    packaging: "Black gift box with foam pen slot",
    highlights: [
      "Soft-touch matte black cover with neat border stitching",
      "Bright gold 2027 print with space for your company logo",
      "Comes with a matching matte black metal pen",
    ],
  },
  {
    id: "diary-bamboo-tan-eco",
    name: "Bamboo & Tan Eco Diary Set",
    category: "Office Diaries & Pen Sets",
    categorySlug: "diaries-pens",
    image: "/images/diary-bamboo-tan-eco.jpg",
    alt: "Natural bamboo and tan cover diary with matching bamboo pen in a gift box",
    shortDescription:
      "Natural bamboo and tan cover diary with a matching bamboo pen in a box.",
    customizationOptions: ["Wood Laser Print", "Cover Embossing", "Custom Box Sleeve"],
    moqLabel: "Min. Order: 15 Sets",
    turnaround: "5–7 Days",
    packaging: "Foam-fitted dark gift box",
    highlights: [
      "Real bamboo top cover paired with warm tan leather-finish base",
      "Clean laser-printed logo on both the diary and bamboo pen",
      "Best choice for eco-friendly office and college events",
    ],
  },
  {
    id: "diary-spiral-sticky-notes",
    name: "Grey Spiral Notebook & Sticky Notes Set",
    category: "Office Diaries & Pen Sets",
    categorySlug: "diaries-pens",
    image: "/images/diary-spiral-sticky-notes.jpg",
    alt: "Grey textured spiral notebook with colorful sticky tabs and matte black metal pen",
    shortDescription:
      "Grey spiral notebook with colorful sticky tabs and a black metal pen.",
    customizationOptions: ["Front Logo Print", "Cover Sticker", "Pen Print"],
    moqLabel: "Min. Order: 25 Sets",
    turnaround: "4–6 Days",
    packaging: "Single sleeve pack or bulk carton",
    highlights: [
      "Strong metal spiral binding that opens completely flat",
      "Built-in colorful sticky note tabs for easy page marking",
      "Budget-friendly gift for workshops, meetings, and trainings",
    ],
  },
  {
    id: "flask-mug-combo-lic",
    name: "Steel Flask & Two Mugs Gift Box",
    category: "Insulated Flasks & Mugs",
    categorySlug: "flasks-mugs",
    image: "/images/flask-mug-combo-lic.jpg",
    alt: "Steel hot-and-cold flask and two matching mugs in gift boxes in six colors made for LIC",
    shortDescription:
      "Hot-and-cold steel flask with two matching mugs in 6 neat colors.",
    customizationOptions: ["Color Logo Print", "Laser Print", "Custom Quote / Tagline"],
    moqLabel: "Min. Order: 10 Boxes",
    turnaround: "5–8 Days",
    clientProofTag: "Made for LIC",
    packaging: "Hard black gift box",
    highlights: [
      "Available in Beige, Navy, Black, Sage Green, Steel, and Grey",
      "Keeps tea, coffee, or water hot and cold for hours",
      "Supplied in bulk for LIC (Zindagi ke saath bhi, Zindagi ke baad bhi)",
    ],
  },
  {
    id: "tshirt-polo-ink-lenses",
    name: "Black Cotton Polo T-Shirt (Custom Print)",
    category: "Office & Event T-Shirts",
    categorySlug: "corporate-apparel",
    image: "/images/tshirt-polo-ink-lenses.jpg",
    alt: "Black cotton collar polo t-shirt with front chest logo printed for Ink and Lenses Production House",
    shortDescription:
      "Black cotton collar t-shirt with your front logo and back name print.",
    customizationOptions: ["Logo Print", "Thread Embroidery", "Back Name Print"],
    moqLabel: "Min. Order: 10 Pieces",
    turnaround: "5–7 Days",
    clientProofTag: "Ink & Lenses",
    packaging: "Single folded packs with size tags",
    highlights: [
      "Soft breathable cotton fabric available in sizes XS to 3XL",
      "Front chest logo plus optional team role or name on the back",
      "Design layout preview shared on WhatsApp before printing",
    ],
  },
  {
    id: "tshirt-caps-eco-club",
    name: "White Event T-Shirts & Caps Set",
    category: "Office & Event T-Shirts",
    categorySlug: "corporate-apparel",
    image: "/images/tshirt-caps-eco-club.jpg",
    alt: "White cotton event t-shirts and matching caps printed for Eco Club Mission LiFE",
    shortDescription:
      "Bulk white cotton t-shirts and matching caps printed with your event logo.",
    customizationOptions: ["Screen Print", "Multi-Color Print", "Cap Logo Print"],
    moqLabel: "Min. Order: 25 Sets",
    turnaround: "5–8 Days",
    clientProofTag: "Eco Club • Mission LiFE",
    packaging: "Size-wise sorted cartons",
    highlights: [
      "Same clean logo color matched on both t-shirts and caps",
      "Comfortable 180 GSM cotton round-neck t-shirts",
      "Delivered for Eco Club and Mission LiFE awareness events",
    ],
  },
  {
    id: "custom-neon-monogram",
    name: "Custom Two-Color LED Neon Name Sign",
    category: "Event & Backdrop Neon Signs",
    categorySlug: "neon-signage",
    image: "/images/custom-neon-monogram.jpg",
    alt: "Glowing two-color LED neon letters sign mounted on clear acrylic for an event backdrop",
    shortDescription:
      "Glowing two-color LED neon letters on a clear board for events and walls.",
    customizationOptions: ["Any Letters / Logo", "2 LED Colors", "Dimmer Switch Included"],
    moqLabel: "Single & Custom Orders",
    turnaround: "6–9 Days",
    packaging: "Safe foam and box packing",
    highlights: [
      "Custom initials, couple names, or brand logos in your chosen colors",
      "Safe cool-touch LED lights mounted on a clear 5mm acrylic sheet",
      "Full video test shared on WhatsApp before shipping",
    ],
  },
];

export const CATEGORY_EXPLORE_CARDS: CategoryExploreCard[] = [
  {
    id: "more-diaries",
    categorySlug: "diaries-pens",
    title: "More Diary Colors & Designs",
    subtitle:
      "We keep 20+ more diary colors, cover textures, and pen-keychain-cardholder gift boxes.",
    sampleColors: ["Burgundy", "Tan", "Forest Green", "Espresso", "Olive", "Grey"],
    whatsappSubject: "Office Diaries & Pen Sets (More Colors & Designs)",
  },
  {
    id: "more-flasks",
    categorySlug: "flasks-mugs",
    title: "More Flask, Bottle & Mug Sets",
    subtitle:
      "Ask for temperature-display bottles, copper flasks, and 2-in-1 or 3-in-1 gift boxes.",
    sampleColors: ["Matte Black", "Rose Gold", "Sage", "Navy", "Steel", "Beige"],
    whatsappSubject: "Flasks, Water Bottles & Mug Gift Boxes",
  },
  {
    id: "more-apparel",
    categorySlug: "corporate-apparel",
    title: "More T-Shirt Colors, Hoodies & Caps",
    subtitle:
      "Available in 12+ fabric colors across round-neck tees, collar polos, hoodies, and caps.",
    sampleColors: ["Black", "White", "Navy", "Maroon", "Bottle Green", "Melange"],
    whatsappSubject: "Office Polos, Event T-Shirts, Hoodies & Caps",
  },
  {
    id: "more-neon",
    categorySlug: "neon-signage",
    title: "More Neon Fonts, Sizes & Logo Signs",
    subtitle:
      "Send your couple names, event hashtag, or shop logo on WhatsApp for size and price options.",
    sampleColors: ["Warm White", "Ice Blue", "Blush Pink", "Amber Gold", "Mint"],
    whatsappSubject: "Custom LED Neon Signs & Name Boards",
  },
];

export interface DispatchedOrder {
  id: string;
  clientName: string;
  orderTitle: string;
  city: string;
  image: string;
  alt: string;
  summary: string;
  clientQuote: string;
  clientRole: string;
}

export const VERIFIED_DISPATCHES: DispatchedOrder[] = [
  {
    id: "dispatch-lic",
    clientName: "LIC — Life Insurance Corporation of India",
    orderTitle: "6-Color Flask & Two Mugs Gift Boxes",
    city: "Delivered Across India",
    image: "/images/flask-mug-combo-lic.jpg",
    alt: "Printed LIC steel flask and two mugs gift boxes in six colors",
    summary:
      "Printed with the LIC logo and tagline across Beige, Navy, Matte Black, Sage, Steel, and Grey boxes.",
    clientQuote:
      "Every box finish looked neat and the LIC print came out sharp without any marks. All cartons reached safely.",
    clientRole: "Rajesh K., Branch Coordinator",
  },
  {
    id: "dispatch-eco-club",
    clientName: "Eco Club • Mission LiFE",
    orderTitle: "Bulk White Event T-Shirts & Caps",
    city: "Delhi NCR",
    image: "/images/tshirt-caps-eco-club.jpg",
    alt: "Bulk white cotton t-shirts and caps printed for Eco Club Mission LiFE",
    summary:
      "Matching green leaf logo printed cleanly on cotton t-shirts and caps, packed size-wise for quick distribution.",
    clientQuote:
      "Thank you for sending the packing video and courier tracking link on time. Everything arrived before our morning event.",
    clientRole: "Dr. Meenakshi, Faculty Lead",
  },
  {
    id: "dispatch-ink-lenses",
    clientName: "Ink & Lenses Production House",
    orderTitle: "Black Cotton Polos (Front & Back Print)",
    city: "New Delhi",
    image: "/images/tshirt-polo-ink-lenses.jpg",
    alt: "Black cotton polo t-shirt printed for Ink and Lenses Production House",
    summary:
      "Black cotton collar t-shirts printed with the camera logo on the front and team titles on the back.",
    clientQuote:
      "The design preview matched 100% with the final print. Good fabric quality and clean printing.",
    clientRole: "Siddharth, Founder",
  },
  {
    id: "dispatch-neon",
    clientName: "Private Event Celebration",
    orderTitle: "Two-Color LED Neon Name Sign",
    city: "Safe Box Delivery",
    image: "/images/custom-neon-monogram.jpg",
    alt: "Custom two-color ice blue and pink LED neon name sign at event stage",
    summary:
      "Custom letter sign lit up in ice-blue and soft-pink LED neon for a floral stage backdrop.",
    clientQuote:
      "Seeing the live light-test video before shipping gave us full confidence. Looked lovely on stage.",
    clientRole: "Verified Event Client",
  },
];
