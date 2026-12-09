export type CategorySlug =
  | "all"
  | "office-sets"
  | "gift-hampers"
  | "keychains-accessories"
  | "personal-gifts"
  | "apparel-kids";

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categorySlug: Exclude<CategorySlug, "all">;
  image: string;
  gallery?: string[];
  alt: string;
  shortDescription: string;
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
  { slug: "all", label: "All Gifts" },
  { slug: "office-sets", label: "Diaries & Office Sets" },
  { slug: "gift-hampers", label: "Gift Hampers" },
  { slug: "keychains-accessories", label: "Keychains & Accessories" },
  { slug: "personal-gifts", label: "Wedding & Couple Gifts" },
  { slug: "apparel-kids", label: "T-Shirts, Pouches & Kids" },
];

export const PRODUCTS: ProductItem[] = [
  // Category 1: Diaries & Office Sets (5)
  {
    id: "diary-fmg-initials",
    name: "Custom Initials & Logo Diary (Batch & Single)",
    category: "Diaries & Office Sets",
    categorySlug: "office-sets",
    image: "/images/diary-fmg-batch.jpg",
    gallery: ["/images/diary-fmg-batch.jpg", "/images/diary-fmg-closeup.jpg"],
    alt: "Black magnetic-strap leather-finish diaries printed with individual initials and FMG company logo",
    shortDescription:
      "Black magnetic-strap diary with custom company logo and personal initials.",
    turnaround: "4–6 Days",
    clientProofTag: "Made for FMG",
    packaging: "Single poly sleeve or gift box",
    highlights: [
      "Print your company logo plus each person's own initials (AJ, RJ, SM)",
      "Neat magnetic flap closure with 'NOTES' embossed strap",
      "Free digital logo preview sent on WhatsApp before printing",
    ],
  },
  {
    id: "corporate-set-ca-venkatesh",
    name: "Ribbed Diary, Steel Bottle & Pen 3-in-1 Box",
    category: "Diaries & Office Sets",
    categorySlug: "office-sets",
    image: "/images/corporate-set-ca-venkatesh.jpg",
    alt: "Matte black and gold ribbed diary, steel bottle, and metal pen gift box made for CA Venkatesh and Co.",
    shortDescription:
      "Black ribbed diary, matching steel bottle, and gold-trim pen in a gift box.",
    turnaround: "5–7 Days",
    clientProofTag: "Made for CA Venkatesh & Co.",
    packaging: "Foam-fitted black presentation box",
    highlights: [
      "Complete 3-in-1 office welcome set with matching company branding",
      "Engraved logo on bottle, metal pen, and diary clasp",
      "Ready for bulk firm, office, and client gifting",
    ],
  },
  {
    id: "flask-mug-combo-lic",
    name: "Steel Flask & Two Mugs Gift Box",
    category: "Diaries & Office Sets",
    categorySlug: "office-sets",
    image: "/images/flask-mug-combo-lic.jpg",
    alt: "Steel hot-and-cold flask and two matching mugs in gift boxes in six colors made for LIC",
    shortDescription:
      "Hot-and-cold steel flask with two matching mugs in 6 neat colors.",
    turnaround: "5–8 Days",
    clientProofTag: "Made for LIC",
    packaging: "Hard black gift box",
    highlights: [
      "Available in Beige, Navy, Black, Sage Green, Steel, and Grey",
      "Keeps tea, coffee, or water hot and cold for hours",
      "Supplied in bulk for LIC with full logo and tagline print",
    ],
  },
  {
    id: "diary-blue-leather-strap",
    name: "Royal Blue & Grey Magnetic Diary Set",
    category: "Diaries & Office Sets",
    categorySlug: "office-sets",
    image: "/images/diary-blue-leather-strap.jpg",
    alt: "Royal Blue and Grey leather-finish magnetic diary with matching blue and gold metal pen in a gift box",
    shortDescription:
      "Blue and grey leather-finish diary with matching gold-clip pen in a gift box.",
    turnaround: "5–7 Days",
    packaging: "Neat foam-fitted gift box",
    highlights: [
      "Smooth blue and grey cover with easy magnetic strap lock",
      "Matching royal blue metal pen with gold clip",
      "Logo printing available on both diary and pen",
    ],
  },
  {
    id: "diary-black-2027-edition",
    name: "Black 2027 Gold-Print Diary Set",
    category: "Diaries & Office Sets",
    categorySlug: "office-sets",
    image: "/images/diary-black-2027-edition.jpg",
    alt: "Matte black stitched 2027 diary with gold foil print and matte black metal pen",
    shortDescription:
      "Matte black 2027 diary with gold print and a matching black metal pen.",
    turnaround: "4–6 Days",
    clientProofTag: "2027 Edition",
    packaging: "Black gift box with foam pen slot",
    highlights: [
      "Soft-touch matte black cover with neat border stitching",
      "Bright gold 2027 print with space for your company logo",
      "Includes matching matte black metal pen",
    ],
  },

  // Category 2: Gift Hampers (6)
  {
    id: "hamper-executive-appreciation",
    name: "Executive Appreciation Luxury Hamper",
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    image: "/images/hamper-executive-appreciation.jpg",
    alt: "Luxury appreciation gift hamper with insulated tumbler, beige diary, gold pen, Lindt chocolates, candle, coffee, and diffuser",
    shortDescription:
      "Satin-lined gift box with tumbler, diary, gold pen, Lindt, candle & coffee.",
    turnaround: "5–7 Days",
    clientProofTag: "Client & VIP Favorite",
    packaging: "Satin-lined rigid keepsake box",
    highlights: [
      "Includes black tumbler, beige diary with brass plate, and gold pen",
      "Paired with Lindt chocolates, soy candle, coffee tin, and reed diffuser",
      "Custom thank-you message card printed inside the lid",
    ],
  },
  {
    id: "hamper-diwali-luxury-speaker",
    name: "Luxury Festive & Diwali Gift Hamper",
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    image: "/images/hamper-diwali-luxury-speaker.jpg",
    alt: "Happy Diwali corporate gift hamper with steel bottle, diary, pen, dry fruit jar, candle, Ferrero Rocher, and Bluetooth speaker",
    shortDescription:
      "Festive box with steel bottle, diary, pen, dry fruits, candle, speaker & chocolates.",
    turnaround: "5–8 Days",
    clientProofTag: "Festive Best-Seller",
    packaging: "Gold-printed festive rigid box",
    highlights: [
      "Includes vacuum bottle, printed diary, pen, and mini Bluetooth speaker",
      "Comes with dry fruit jar, vanilla candle, Ferrero Rocher & greeting card",
      "Company logo printing available on box lid and items",
    ],
  },
  {
    id: "hamper-mens-green-deepesh",
    name: "Forest-Green 6-in-1 Men's Name Gift Box",
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    image: "/images/hamper-mens-green-deepesh.jpg",
    alt: "Forest green 6-in-1 personalized men's gift box with custom name steel bottle, gold-flake pen, passport cover, wallet, sunglass case, keychain, and perfume",
    shortDescription:
      "Forest-green passport cover, wallet, eyewear case, name bottle, pen & perfume.",
    turnaround: "3–5 Days",
    clientProofTag: "Custom Name Set",
    packaging: "Printed keepsake gift box",
    highlights: [
      "Customized with brass name plates, charms, and engraved steel bottle",
      "Includes matching forest-green wallet, passport cover, eyewear case & pen",
      "Great for birthdays, promotions, anniversaries, and team gifts",
    ],
  },
  {
    id: "hamper-mens-7in1-roshan",
    name: "7-in-1 Black Men's Name Gift Box",
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    image: "/images/hamper-mens-7in1-roshan.jpg",
    alt: "Personalized 7-in-1 black men's gift box with custom name bottle, coffee mug, passport diary, luggage tag, wallet, keychain, and pen",
    shortDescription:
      "Custom name bottle, mug, diary, luggage tag, wallet, keychain, pouch & pen.",
    turnaround: "3–5 Days",
    clientProofTag: "Personal Name Box",
    packaging: "Gift box with shredded filler",
    highlights: [
      "Every piece customized with the receiver's name and brass charm",
      "Includes matte black bottle, mug, travel diary, wallet, tag, keychain & pen",
      "Great for birthdays, anniversaries, groomsmen, and staff awards",
    ],
  },
  {
    id: "hamper-mens-rakhi-karan",
    name: "Men's Festive & Rakhi Name Gift Box",
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    image: "/images/hamper-mens-rakhi-karan.jpg",
    alt: "Men's personalized festive gift box with name bottle, leather belt, wallet, cardholder, perfume, wafer rolls, and pen",
    shortDescription:
      "Custom name bottle, leather belt, wallet, cardholder, perfume, pen & chocolates.",
    turnaround: "3–5 Days",
    packaging: "Black presentation gift box",
    highlights: [
      "Personalized steel bottle, engraved wallet, cardholder, and pen",
      "Includes leather belt, perfume, chocolate wafer rolls, and festive card",
      "Ready to ship directly to your family or team members",
    ],
  },
  {
    id: "hamper-festive-candles-dryfruits",
    name: "Bottle, Rose Candles & Dry Fruits Box",
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    image: "/images/hamper-festive-candles-dryfruits.jpg",
    alt: "Black and gold gift box with steel bottle, two flower-shaped wax candles, 250g dry fruit jar, and Ferrero Rocher chocolates",
    shortDescription:
      "Steel bottle, 250g dry fruits jar, two rose wax candles & Ferrero Rocher.",
    turnaround: "4–6 Days",
    packaging: "Gold-border compartment box",
    highlights: [
      "Vacuum insulated stainless steel bottle with neat strap cap",
      "Includes 250g dry fruits glass jar, 2 sculpted rose candles & chocolates",
      "Ideal for Diwali, housewarming, and wedding return favors",
    ],
  },

  // Category 3: Keychains & Accessories (6)
  {
    id: "accessories-leatherette-set",
    name: "Personalized Leatherette Wallets, Covers & Cases",
    category: "Keychains & Accessories",
    categorySlug: "keychains-accessories",
    image: "/images/accessories-leatherette-set.jpg",
    alt: "Multi-color personalized leatherette sunglass cases, passport covers, men's wallets, and keychains with brass name plates and charms",
    shortDescription:
      "Wallets, passport covers, eyewear cases & keychains with custom name plates.",
    turnaround: "3–5 Days",
    clientProofTag: "6+ Shades Available",
    packaging: "Gift pouch or custom combo box",
    highlights: [
      "Available in Black, Brown, Forest Green, Navy, Grey, and Red",
      "Pick any metal charm (crown, moustache, plane, camera, specs) + name plate",
      "Order single items or combine into a custom multi-piece gift set",
    ],
  },
  {
    id: "keychain-photo-numberplate",
    name: "Custom Photo & Vehicle Number Plate Keychains",
    category: "Keychains & Accessories",
    categorySlug: "keychains-accessories",
    image: "/images/keychain-photo-numberplate.jpg",
    alt: "Custom photo keychains in heart, house, guitar, and circle shapes alongside clear acrylic vehicle number plate keychain",
    shortDescription:
      "Photo keychains in fun shapes plus clear car/bike number plate keychains.",
    turnaround: "2–4 Days",
    packaging: "Single clear protective sleeve",
    highlights: [
      "Heart, house, guitar, circle & square photo keychains",
      "Clear acrylic keychains printed with your car or bike number",
      "Great for new car gifts, birthdays, and return favors",
    ],
  },
  {
    id: "keychain-3d-acrylic-names",
    name: "3D Cutout & Clear Ring Name Keychains",
    category: "Keychains & Accessories",
    categorySlug: "keychains-accessories",
    image: "/images/keychain-3d-acrylic-names.jpg",
    alt: "Layered 3D black and white custom name keychain and clear circular acrylic name keychains",
    shortDescription:
      "Bold 3D raised name keychains and clear circle acrylic name keychains.",
    turnaround: "2–4 Days",
    packaging: "Individual clear pack",
    highlights: [
      "Precision laser-cut acrylic in custom fonts and colors",
      "Lightweight everyday keychain for bags, bikes, and house keys",
      "Preview of your name font shared on WhatsApp before cutting",
    ],
  },
  {
    id: "keychain-quote-couple-wood",
    name: "Engraved Quote Metal & Couple Wood Keychains",
    category: "Keychains & Accessories",
    categorySlug: "keychains-accessories",
    image: "/images/keychain-quote-couple-wood.jpg",
    alt: "Engraved Drive Safe metal keychains and matching wooden puzzle heart-and-key couple keychain set",
    shortDescription:
      "Drive-safe engraved metal keychains and wooden heart-key couple sets.",
    turnaround: "2–4 Days",
    packaging: "Gift pouch or box",
    highlights: [
      "Metal keychains engraved with custom names and 'Drive Safe' messages",
      "Two-piece wooden heart & key puzzle set with custom couple names",
      "Popular for Valentine's, anniversaries, and everyday gifting",
    ],
  },
  {
    id: "keychain-doctor-caduceus",
    name: "Doctor / Medical Emblem Gold Keychain",
    category: "Keychains & Accessories",
    categorySlug: "keychains-accessories",
    image: "/images/keychain-doctor-caduceus.jpg",
    alt: "Round black enamel and raised gold medical caduceus emblem keychain with crystal accent",
    shortDescription:
      "Black enamel & raised gold medical emblem keychain with crystal detail.",
    turnaround: "3–5 Days",
    clientProofTag: "Doctor Gift Pick",
    packaging: "Gift box ready",
    highlights: [
      "Heavy gold-tone metal finish with glossy black medallion face",
      "Optional name engraving available on the back side",
      "Thoughtful gift for doctors, medical students, and clinics",
    ],
  },
  {
    id: "keychain-gold-flake-barrel",
    name: "Gold-Flake Black Barrel Luxury Keychain",
    category: "Keychains & Accessories",
    categorySlug: "keychains-accessories",
    image: "/images/keychain-gold-flake-barrel.jpg",
    alt: "Sleek black barrel metal keychain with floating gold leaf flakes and gold ring",
    shortDescription:
      "Sleek black metal barrel keychain filled with floating gold-leaf flakes.",
    turnaround: "3–5 Days",
    packaging: "Sleek gift box",
    highlights: [
      "Glossy black body paired with clear gold-flake chamber and gold ring",
      "Optional laser name or company logo on the black barrel",
      "Pairs well with diary, pen, and executive hamper boxes",
    ],
  },

  // Category 4: Wedding & Couple Gifts (5)
  {
    id: "hoop-wedding-embroidery-calendar",
    name: "Handmade Wedding Embroidery Hoop Calendar",
    category: "Wedding & Couple Gifts",
    categorySlug: "personal-gifts",
    image: "/images/hoop-wedding-embroidery-calendar.jpg",
    alt: "Handmade pearl-border wedding embroidery hoop with couple names, 3D bridal dress, and wedding date calendar",
    shortDescription:
      "Hand-embroidered couple hoop with 3D bridal outfit, names & wedding calendar.",
    turnaround: "7–10 Days",
    clientProofTag: "Handmade Keepsake",
    packaging: "Safe cushioned box packing",
    highlights: [
      "Hand-stitched floral border, pearl ring, couple names & date heart",
      "Detailed 3D fabric lehenga and groom outfit customized to your colors",
      "Photo and video shared before shipping",
    ],
  },
  {
    id: "plaque-wooden-wedding-calendar",
    name: "Engraved Wooden Wedding Calendar Plaque",
    category: "Wedding & Couple Gifts",
    categorySlug: "personal-gifts",
    image: "/images/plaque-wooden-wedding-calendar.jpg",
    alt: "Natural bark-edge round wood plaque engraved with couple sketch, names, and wedding month calendar",
    shortDescription:
      "Natural wood plaque laser-engraved with couple art, names & wedding date.",
    turnaround: "4–6 Days",
    packaging: "Includes wooden display stand",
    highlights: [
      "Natural bark-edge wood slice with clean laser engraving",
      "Customized with couple names, wedding month, and highlighted date",
      "Comes with a matching wooden tabletop stand",
    ],
  },
  {
    id: "ring-silver-initials-rs",
    name: "Custom Silver Couple Initial Ring",
    category: "Wedding & Couple Gifts",
    categorySlug: "personal-gifts",
    image: "/images/ring-silver-initials-rs.jpg",
    alt: "Minimalist silver-finish custom two-letter initial ring on finger",
    shortDescription:
      "Sleek silver-finish ring crafted with your two custom couple initials.",
    turnaround: "5–7 Days",
    packaging: "Velvet jewelry gift box",
    highlights: [
      "Crafted with any two initials of your choice",
      "Smooth everyday-wear silver finish",
      "Design sketch shared for approval before making",
    ],
  },
  {
    id: "ring-gold-double-name",
    name: "Custom Gold Double-Name Wrap Ring",
    category: "Wedding & Couple Gifts",
    categorySlug: "personal-gifts",
    image: "/images/ring-gold-double-name.jpg",
    alt: "Custom gold-finish wrap ring featuring two engraved script names",
    shortDescription:
      "Gold-finish custom ring designed with two names side by side.",
    turnaround: "5–7 Days",
    packaging: "Velvet jewelry gift box",
    highlights: [
      "Custom engraved with any two names in clean cursive lettering",
      "Adjustable open wrap fit in warm gold finish",
      "Thoughtful gift for anniversaries, engagements, and best friends",
    ],
  },
  {
    id: "custom-neon-monogram",
    name: "Custom Two-Color LED Neon Name Sign",
    category: "Wedding & Couple Gifts",
    categorySlug: "personal-gifts",
    image: "/images/custom-neon-monogram.jpg",
    alt: "Glowing two-color LED neon letters sign mounted on clear acrylic for an event backdrop",
    shortDescription:
      "Glowing two-color LED neon letters on a clear board for events and walls.",
    turnaround: "6–9 Days",
    packaging: "Safe foam and box packing",
    highlights: [
      "Custom initials, couple names, or brand logos in your chosen colors",
      "Safe cool-touch LED lights mounted on a clear 5mm acrylic sheet",
      "Full video test shared on WhatsApp before shipping",
    ],
  },

  // Category 5: T-Shirts, Pouches & Kids (4)
  {
    id: "polo-indian-desire-team",
    name: "Custom Team Collar Polo T-Shirts",
    category: "T-Shirts, Pouches & Kids",
    categorySlug: "apparel-kids",
    image: "/images/polo-indian-desire-team.jpg",
    gallery: [
      "/images/polo-indian-desire-team.jpg",
      "/images/cards-indian-desire-event.jpg",
    ],
    alt: "Maroon cotton collar polo t-shirts with custom chest logo made for Indian Desire restaurant team",
    shortDescription:
      "Maroon cotton collar polo t-shirts with custom chest logo for staff & events.",
    turnaround: "5–7 Days",
    clientProofTag: "Made for Indian Desire",
    packaging: "Size-tagged folded packs",
    highlights: [
      "Comfortable breathable cotton fabric in sizes XS to 3XL",
      "Sharp, wash-safe logo printing for restaurants, events & offices",
      "Matching printed greeting cards & menu inserts also available",
    ],
  },
  {
    id: "pouches-asmee-qr",
    name: "Custom Zipper Pouches with Window & QR Print",
    category: "T-Shirts, Pouches & Kids",
    categorySlug: "apparel-kids",
    image: "/images/pouches-asmee-qr.jpg",
    alt: "Natural cotton canvas zipper pouches with transparent bottom strip, custom logo, and Instagram QR code for Asmee",
    shortDescription:
      "Cotton canvas zipper pouches with clear preview strip, logo & QR code.",
    turnaround: "5–7 Days",
    clientProofTag: "Made for Asmee",
    packaging: "Neatly stacked bulk pack",
    highlights: [
      "Print your brand logo plus a scannable Instagram or website QR code",
      "Bottom see-through mesh/window strip showcases sarees or garments inside",
      "Ideal for boutiques, clothing labels, and trousseau packaging",
    ],
  },
  {
    id: "kids-giraffe-suitcase",
    name: "Personalized Kids Giraffe Trolley Suitcase",
    category: "T-Shirts, Pouches & Kids",
    categorySlug: "apparel-kids",
    image: "/images/kids-giraffe-suitcase.jpg",
    alt: "Yellow hard-shell kids giraffe trolley suitcase printed with child name Shaurya",
    shortDescription:
      "Cute hard-shell giraffe rolling suitcase printed with your child's name.",
    turnaround: "4–6 Days",
    clientProofTag: "Kids Travel Favorite",
    packaging: "Protective carton box",
    highlights: [
      "Custom name printed cleanly on the front pocket",
      "Smooth 360-degree spinner wheels and lightweight hard shell",
      "Popular for kids' birthdays, travel trips, and milestone gifts",
    ],
  },
  {
    id: "kids-panda-name-labels",
    name: "Custom Kids Photo School Name Labels",
    category: "T-Shirts, Pouches & Kids",
    categorySlug: "apparel-kids",
    image: "/images/kids-panda-name-labels.jpg",
    alt: "Personalized panda-theme school notebook name labels with child photo, name, class, and roll number",
    shortDescription:
      "Personalized school book stickers with child's photo, name & class fields.",
    turnaround: "2–4 Days",
    packaging: "Flat protective envelope",
    highlights: [
      "Printed with your child's photo, full name, and Class/Div/Roll No lines",
      "Cute panda and floral theme (custom themes available on request)",
      "Crisp sticker print for notebooks, lunch boxes, and folders",
    ],
  },
];

export const CATEGORY_EXPLORE_CARDS: CategoryExploreCard[] = [
  {
    id: "more-office-sets",
    categorySlug: "office-sets",
    title: "More Diary Colors & Office Sets",
    subtitle:
      "We stock 20+ diary colors, covers, flasks, and pen gift boxes beyond the photos shown here.",
    sampleColors: ["Burgundy", "Tan", "Forest Green", "Espresso", "Navy", "Grey"],
    whatsappSubject: "Office Diaries, Flasks & Pen Gift Sets (More Colors)",
  },
  {
    id: "more-hampers",
    categorySlug: "gift-hampers",
    title: "Build Your Own Custom Gift Hamper",
    subtitle:
      "Mix and match bottles, diaries, chocolates, candles, or dry fruits to fit your budget.",
    sampleColors: ["Matte Black", "Beige", "Gold", "Navy", "Forest Green"],
    whatsappSubject: "Custom Corporate & Festive Gift Hampers",
  },
  {
    id: "more-keychains",
    categorySlug: "keychains-accessories",
    title: "More Keychains, Wallets & Covers",
    subtitle:
      "Ask for bulk return-gift keychains, doctor/profession charms, passport sets, and luggage tags.",
    sampleColors: ["Black", "Brown", "Forest Green", "Red", "Gold", "Clear Acrylic"],
    whatsappSubject: "Custom Keychains, Wallets, Passport & Eyewear Covers",
  },
  {
    id: "more-personal",
    categorySlug: "personal-gifts",
    title: "More Wedding, Couple & Name Gifts",
    subtitle:
      "Ask for custom couple frames, engraved plaques, rings, embroidery hoops, and neon signs.",
    sampleColors: ["Warm Gold", "Silver", "Natural Wood", "Warm White", "Blush Pink"],
    whatsappSubject: "Wedding, Couple Rings & Personalized Name Gifts",
  },
  {
    id: "more-apparel-kids",
    categorySlug: "apparel-kids",
    title: "More T-Shirt Colors, Pouches & Kids Gifts",
    subtitle:
      "Available in 12+ t-shirt colors, custom boutique pouches, kids bags, and school labels.",
    sampleColors: ["Maroon", "Black", "White", "Navy", "Yellow", "Natural"],
    whatsappSubject: "Team Polos, Custom Pouches & Kids Gifts",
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
    id: "dispatch-ca-venkatesh",
    clientName: "CA Venkatesh & Co., Chartered Accountants",
    orderTitle: "Bulk 3-in-1 Diary, Bottle & Pen Boxes",
    city: "Bulk Office Dispatch",
    image: "/images/corporate-set-ca-venkatesh.jpg",
    alt: "Bulk 3-in-1 black and gold gift boxes printed for CA Venkatesh and Co.",
    summary:
      "Matching firm branding printed cleanly across matte black bottles, ribbed diaries, clasps, and metal pens.",
    clientQuote:
      "Very neat finishing across the whole batch. Everything arrived nicely packed inside individual gift boxes.",
    clientRole: "Verified Firm Order",
  },
  {
    id: "dispatch-fmg",
    clientName: "FMG — Fashion Makers Group",
    orderTitle: "Personalized Initials & Logo Diary Batch",
    city: "Corporate Team Order",
    image: "/images/diary-fmg-batch.jpg",
    alt: "Bulk batch of FMG diaries personalized with team initials",
    summary:
      "Each diary customized with the FMG company logo plus individual team member initials (AJ, RJ, SM, AGJ).",
    clientQuote:
      "Loved seeing each person's initials printed cleanly alongside our company logo. Delivered right on schedule.",
    clientRole: "FMG Team Order",
  },
  {
    id: "dispatch-asmee",
    clientName: "Asmee — A Brand By Anushka",
    orderTitle: "Custom Branded Cotton Zipper Pouches",
    city: "Boutique Packaging Order",
    image: "/images/pouches-asmee-qr.jpg",
    alt: "Custom cotton zipper pouches printed with Asmee logo and QR code",
    summary:
      "Natural zipper pouches with clear garment window, brand artwork, and scannable Instagram QR code.",
    clientQuote:
      "Clean printing on the fabric pouches and the QR code scans smoothly. Makes our packaging look super neat.",
    clientRole: "Anushka, Brand Founder",
  },
];
