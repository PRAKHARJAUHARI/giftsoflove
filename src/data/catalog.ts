export type CategorySlug =
  | "all"
  | "office-sets"
  | "gift-hampers"
  | "mdf-acrylic-resin"
  | "neon-signs"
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
  { slug: "mdf-acrylic-resin", label: "MDF, Acrylic & Resin" },
  { slug: "neon-signs", label: "Neon Signs & Lights" },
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
    id: "bulk-bottles-names",
    name: "Custom Name Matte Black Steel Bottles (Bulk & Single)",
    category: "Diaries & Office Sets",
    categorySlug: "office-sets",
    image: "/images/bulk-bottles-names.jpg",
    alt: "Bulk batch of 13 matte black vacuum insulated steel bottles laser engraved with individual team and kids names",
    shortDescription:
      "Matte black insulated steel bottles engraved with each person's own name.",
    turnaround: "3–5 Days",
    clientProofTag: "Bulk Order Favorite",
    packaging: "Individual box or bulk carton",
    highlights: [
      "Custom laser-engraved with each team member or student's name",
      "Matte black insulated stainless steel bottle with LED temperature cap",
      "Ideal for office staff, schools, return gifts, and event teams",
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

  // Category 3: MDF, Acrylic & Resin (10)
  {
    id: "mdf-name-collage-frame",
    name: "Custom MDF Family & Name Photo Collage Frames",
    category: "MDF, Acrylic & Resin",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/mdf-name-collage-frame-1.jpg",
    gallery: [
      "/images/mdf-name-collage-frame-1.jpg",
      "/images/mdf-name-collage-frame-2.jpg",
      "/images/mdf-family-hearts-collage.jpg",
      "/images/mdf-family-round-collage.jpg",
    ],
    alt: "Laser-cut matte black MDF wall photo collage frames in custom name, red hearts Family, and 14-photo round Family designs",
    shortDescription:
      "Laser-cut black MDF wall collage frames in custom name, heart & round styles.",
    turnaround: "4–6 Days",
    clientProofTag: "4 Real Styles",
    packaging: "Bubble-wrapped flat box",
    highlights: [
      "Choose custom name cutouts, Family with red hearts, or 14-photo round frame",
      "Precision laser-cut matte black MDF with golden engraved wishes",
      "Lightweight wall-ready frame for birthdays, anniversaries, and family walls",
    ],
  },
  {
    id: "bulk-wooden-engrave-plaques",
    name: "Laser-Engraved Wooden Portrait & Award Plaques",
    category: "MDF, Acrylic & Resin",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/bulk-wooden-engrave-plaques.jpg",
    alt: "Bulk batch of 20 custom laser-engraved wooden portrait plaques with personalized fun titles ready to dispatch",
    shortDescription:
      "Custom engraved wooden portrait plaques with personal titles & awards.",
    turnaround: "4–6 Days",
    clientProofTag: "Bulk Office Awards",
    packaging: "Individual protective wrap",
    highlights: [
      "Turn any team photo into a permanent laser-engraved wooden keepsake",
      "Customize with fun titles or award names (e.g., Tech Whiz, Million Dollar Smile)",
      "Popular for office farewells, annual awards, and college reunions",
    ],
  },
  {
    id: "mdf-reunion-standee",
    name: "Custom 3D Photo MDF Tabletop Standee",
    category: "MDF, Acrylic, Resin & Neon",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/mdf-reunion-standee-1.jpg",
    gallery: [
      "/images/mdf-reunion-standee-1.jpg",
      "/images/mdf-reunion-standee-2.jpg",
    ],
    alt: "Custom 3D full-body photo cutout standees mounted on round MDF wooden base with raised gold lettering for LNPS Reunion",
    shortDescription:
      "Custom shape photo cutout standee on an engraved MDF event base.",
    turnaround: "4–6 Days",
    clientProofTag: "Reunion & Event Hit",
    packaging: "Protective foam box",
    highlights: [
      "High-definition photo cutout mounted upright on a sturdy MDF base",
      "Raised gold 3D lettering for school reunions, farewells, and office awards",
      "Custom made for any single person, couple, or family photo",
    ],
  },
  {
    id: "acrylic-krishna-led-nameplate",
    name: "LED Backlit Frosted Acrylic Krishna Nameplate",
    category: "MDF, Acrylic, Resin & Neon",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/acrylic-krishna-led-nameplate.jpg",
    alt: "Frosted glass-finish acrylic home nameplate with laser-cut black Lord Krishna silhouette, flute divider, flat number, and warm white LED backlight",
    shortDescription:
      "Frosted acrylic nameplate with Krishna flute cutout & warm LED backlight.",
    turnaround: "5–7 Days",
    clientProofTag: "LED Acrylic Work",
    packaging: "Includes power adaptor & studs",
    highlights: [
      "Frosted acrylic sheet with raised black laser-cut Krishna & cursive name",
      "Soft warm-white LED glow behind the artwork and flat number",
      "Weather-safe finish with wall mounting spacers and adaptor included",
    ],
  },
  {
    id: "acrylic-ganesha-nameplate",
    name: "Black & Gold Acrylic Ganesha Nameplate",
    category: "MDF, Acrylic, Resin & Neon",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/acrylic-ganesha-nameplate-bhatnagar.jpg",
    alt: "Glossy black acrylic home nameplate featuring mirror-gold Ganesha artwork, house icon, flat number 235, and Bhatnagar family name",
    shortDescription:
      "Glossy black acrylic nameplate with mirror-gold Ganesha & family name.",
    turnaround: "4–6 Days",
    clientProofTag: "Acrylic Work",
    packaging: "Scratch-free protective wrap",
    highlights: [
      "Jet-black acrylic base paired with raised mirror-gold Ganesha & lettering",
      "Custom house icon, flat number, and family surname layout",
      "Free digital layout preview before laser cutting",
    ],
  },
  {
    id: "acrylic-backlit-spiritual-nameplate",
    name: "Custom Backlit Acrylic Spiritual Home Nameplate",
    category: "MDF, Acrylic, Resin & Neon",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/acrylic-backlit-nameplate-deepika.jpg",
    alt: "Backlit black acrylic house nameplate with spiritual portrait cutout, Hindi blessing text, house number, and cursive Deepika House lettering",
    shortDescription:
      "Illuminated black acrylic house nameplate with portrait & Hindi/English text.",
    turnaround: "5–7 Days",
    clientProofTag: "Custom LED Print",
    packaging: "Foam-cushioned box with adaptor",
    highlights: [
      "Custom Hindi & English lettering with backlit portrait silhouette",
      "Ideal for housewarmings, home entrances, and studio doors",
      "Lit-test video shared on WhatsApp before dispatch",
    ],
  },
  {
    id: "resin-om-festive-thali",
    name: "Handmade Resin Om Festive & Pooja Thali",
    category: "MDF, Acrylic, Resin & Neon",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/resin-om-festive-thali.jpg",
    alt: "Handcrafted golden-yellow translucent scalloped resin pooja thali with sculpted flowers, dried rose petals, gold flakes, pearl border, and central Om emblem",
    shortDescription:
      "Hand-poured golden resin pooja thali with Om center, flowers & gold flakes.",
    turnaround: "5–7 Days",
    clientProofTag: "Handmade Resin Work",
    packaging: "Cushioned keepsake box",
    highlights: [
      "Scalloped gold-edged resin plate with real dried rose petals & pearls",
      "Sculpted yellow blossoms and clear embossed Om center medallion",
      "Custom colors and names available for weddings, Rakhi, and Diwali",
    ],
  },
  {
    id: "resin-purple-geode-holder",
    name: "Handmade Purple & Gold Geode Resin Candle Holder",
    category: "MDF, Acrylic, Resin & Neon",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/resin-purple-geode-holder.jpg",
    alt: "Handcrafted royal purple and metallic gold geode resin candle and diya holder with gold-painted edges, pearls, brass leaf, and white flower",
    shortDescription:
      "Royal purple & gold resin geode bowl with pearl trim & sculpted flower.",
    turnaround: "5–7 Days",
    clientProofTag: "Handmade Resin Work",
    packaging: "Safe bubble & box packing",
    highlights: [
      "Hand-poured purple resin geode cup with gold-leaf accents & metallic rim",
      "Decorated with pearl row, brass leaf, and white calla lily flower",
      "Use as a tealight diya holder, ring tray, or festive table decor",
    ],
  },
  {
    id: "acrylic-ikonkar-sachdeva",
    name: "Frosted Acrylic Guruji & Ik Onkar Nameplate",
    category: "MDF, Acrylic & Resin",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/acrylic-ikonkar-sachdeva.jpg",
    alt: "Frosted white acrylic home nameplate with red Blessings always Guruji lettering, mirror-gold Ik Onkar emblem, family surname, and house number",
    shortDescription:
      "Frosted acrylic nameplate with red Guruji blessings & mirror-gold Ik Onkar.",
    turnaround: "4–6 Days",
    clientProofTag: "Acrylic Work",
    packaging: "Foam-cushioned box with wall studs",
    highlights: [
      "Frosted acrylic base with raised red blessing script & mirror-gold letters",
      "Custom Ek Onkar (Ik Onkar) symbol, family surname, and house number",
      "Includes mounting studs for apartment and bungalow entrances",
    ],
  },
  {
    id: "print-anniversary-collage-calendar",
    name: "Custom Anniversary Photo & Calendar Print Frame",
    category: "MDF, Acrylic & Resin",
    categorySlug: "mdf-acrylic-resin",
    image: "/images/print-anniversary-collage-calendar.jpg",
    alt: "Custom black printed anniversary collage frame with 4 couple photos, personalized message, floral corners, and highlighted June 16 calendar",
    shortDescription:
      "Custom photo collage print with couple names, wish text & date calendar.",
    turnaround: "2–4 Days",
    clientProofTag: "Custom Printing",
    packaging: "Protective framed box",
    highlights: [
      "High-resolution custom printing with your 4 photos and heartfelt quote",
      "Includes couple names and highlighted anniversary or birthday calendar",
      "Available in acrylic plaque, wooden frame, or tabletop print sizes",
    ],
  },

  // Category 4: Neon Signs & Lights (5)
  {
    id: "neon-happy-birthday",
    name: "Warm White 'Happy Birthday' LED Neon Sign",
    category: "Neon Signs & Lights",
    categorySlug: "neon-signs",
    image: "/images/neon-happy-birthday.jpg",
    alt: "Warm white cursive Happy Birthday LED flex neon sign mounted on shaped clear acrylic backing",
    shortDescription:
      "Warm-white cursive 'Happy Birthday' LED neon on clear shaped acrylic.",
    turnaround: "5–7 Days",
    clientProofTag: "Event Backdrop Hit",
    packaging: "Shock-proof foam & box with adaptor",
    highlights: [
      "Bright warm-white LED neon shaped cleanly on transparent acrylic",
      "Reusable party backdrop for birthdays, photo booths, and balloon arches",
      "Includes power adaptor and hanging holes",
    ],
  },
  {
    id: "neon-muskan-bird",
    name: "Custom Name & Icon LED Neon Signs",
    category: "Neon Signs & Lights",
    categorySlug: "neon-signs",
    image: "/images/neon-muskan-bird.jpg",
    gallery: ["/images/neon-muskan-bird.jpg", "/images/neon-akshiv-blue.jpg"],
    alt: "Custom LED neon name signs in two-tone warm white with blue bird and bright blue script mounted on black acrylic",
    shortDescription:
      "Custom cursive name LED neon signs on clear or black acrylic backing.",
    turnaround: "6–8 Days",
    clientProofTag: "2 Real Styles",
    packaging: "Safe cushioned box with adaptor",
    highlights: [
      "Pair any custom name with an icon or choose a bold black acrylic base",
      "Pick warm white, ice blue, pink, or custom two-color LED glow",
      "Works on bedroom walls, garden backdrops, and café corners",
    ],
  },
  {
    id: "neon-shop-lm",
    name: "Custom Shop & Business Logo LED Neon Sign",
    category: "Neon Signs & Lights",
    categorySlug: "neon-signs",
    image: "/images/neon-shop-lm.jpg",
    alt: "Large warm white custom business LED neon sign featuring LM initials and full shop name LaLa Ram Manoj Kumar",
    shortDescription:
      "Large warm-white LED neon shop sign with brand initials & business name.",
    turnaround: "6–9 Days",
    clientProofTag: "Shop & Office Sign",
    packaging: "Heavy-duty protected crate/box",
    highlights: [
      "Custom fabricated with your brand monogram and full store/office name",
      "High-brightness LED tubing visible clearly from across the street",
      "Ideal for showrooms, salons, offices, studios, and restaurants",
    ],
  },
  {
    id: "neon-shelby-social",
    name: "Desk Name & Social Media LED Neon Icons",
    category: "Neon Signs & Lights",
    categorySlug: "neon-signs",
    image: "/images/neon-shelby-social.jpg",
    alt: "Ice-blue script name LED neon desk plaque Shelby with standoff screws and glowing multi-color social media logo neon icons",
    shortDescription:
      "Custom desk name neon sign & multi-color social media logo neon lights.",
    turnaround: "5–8 Days",
    clientProofTag: "Creator & Studio Sign",
    packaging: "Protected box with wall studs & adaptor",
    highlights: [
      "Custom name neon plaque mounted on clear acrylic with metal wall standoffs",
      "Order custom Instagram, YouTube, WhatsApp, LinkedIn, or shop logo neon icons",
      "Great for content creators, reception desks, and office walls",
    ],
  },
  {
    id: "custom-neon-monogram",
    name: "Custom Two-Color LED Neon Monogram",
    category: "Neon Signs & Lights",
    categorySlug: "neon-signs",
    image: "/images/custom-neon-monogram.jpg",
    alt: "Glowing two-color LED neon letters sign mounted on clear acrylic for an event backdrop",
    shortDescription:
      "Glowing two-color LED neon initials on a clear board for wedding stages.",
    turnaround: "6–9 Days",
    clientProofTag: "Wedding Stage Favorite",
    packaging: "Safe foam and box packing",
    highlights: [
      "Custom initials, couple names, or brand logos in your chosen colors",
      "Safe cool-touch LED lights mounted on a clear 5mm acrylic sheet",
      "Full video test shared on WhatsApp before shipping",
    ],
  },

  // Category 4: Keychains & Accessories (6)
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

  // Category 5: Wedding & Couple Gifts (5)
  {
    id: "necklace-couple-bulk-batch",
    name: "Custom Couple Name Necklaces & Mangalsutras",
    category: "Wedding & Couple Gifts",
    categorySlug: "personal-gifts",
    image: "/images/necklace-couple-bulk-batch.jpg",
    alt: "Bulk batch of 18 custom gold-finish couple name necklaces and mangalsutras with crown, peacock feather, and heart motifs",
    shortDescription:
      "Gold-finish couple name necklaces & mangalsutras in crown & heart designs.",
    turnaround: "3–5 Days",
    clientProofTag: "Bulk & Single Orders",
    packaging: "Velvet card & pouch",
    highlights: [
      "Customize with any two names in crown, peacock feather, or infinity heart styles",
      "Clean laser-cut gold finish ready within 3–5 days",
      "Available for single gifts as well as bulk boutique or wedding orders",
    ],
  },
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

  // Category 6: T-Shirts, Pouches & Kids (4)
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
    id: "more-mdf-acrylic-resin",
    categorySlug: "mdf-acrylic-resin",
    title: "DIY MDF Cutouts, Dream Catcher Stands & Printing",
    subtitle:
      "Ask for DIY MDF cutouts, dream catcher MDF stands, custom resin trays, acrylic nameplates, and all types of custom printing works.",
    sampleColors: ["Natural Wood", "Matte Black", "Gold", "Frosted White", "Royal Purple"],
    whatsappSubject: "DIY MDF Cutouts, Dream Catcher MDF Stand, Acrylic, Resin & Printing Works",
  },
  {
    id: "more-neon-signs",
    categorySlug: "neon-signs",
    title: "Custom Neon Signs in Any Font, Logo & Size",
    subtitle:
      "Send your shop name, couple initials, birthday phrase, or brand logo on WhatsApp for a free neon size & color preview.",
    sampleColors: ["Warm White", "Ice Blue", "Blush Pink", "Gold", "Royal Purple"],
    whatsappSubject: "Custom LED Neon Signs, Shop Boards & Event Backdrops",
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
      "Ask for custom couple frames, engraved plaques, rings, embroidery hoops, and wedding favors.",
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

export interface ClientScreenshot {
  id: string;
  clientName: string;
  orderItem: string;
  quote: string;
  image: string;
  alt: string;
}

export const CLIENT_SCREENSHOTS: ClientScreenshot[] = [
  {
    id: "shot-khalid",
    clientName: "Khalid & Shabeena",
    orderItem: "Custom Couple Name Pendant",
    quote: "Received! Very nice, thanks—quality is very nice!",
    image: "/images/testimonial-khalid-necklace.jpg",
    alt: "Instagram review screenshot showing custom gold Khalid Shabeena crown pendant and positive feedback",
  },
  {
    id: "shot-deep",
    clientName: "Deep",
    orderItem: "Custom Silver & Gold Name Pendants",
    quote:
      "Order approved and completed within 3 days—thank you for trusting us!",
    image: "/images/testimonial-deep-pendant.jpg",
    alt: "Instagram DM screenshot showing 3-day fast dispatch of custom silver Deep name pendant",
  },
  {
    id: "shot-annu",
    clientName: "Annu",
    orderItem: "Custom Flute Name Pendant & Parcel",
    quote:
      "Nice, thanks! Delivered with tracked parcel label and protective card.",
    image: "/images/testimonial-annu-pendant.jpg",
    alt: "WhatsApp review showing courier parcel label and custom gold Annu flute pendant",
  },
  {
    id: "shot-shubhmani-neon",
    clientName: "Shubhmani",
    orderItem: "Custom Pink LED Neon Name Sign",
    quote: "Bohot sundar hai sachii mein, dil khush ho gya dekh kar!",
    image: "/images/testimonial-shubhmani-neon.jpg",
    alt: "WhatsApp client review screenshot showing glowing pink Shubhmani LED neon sign and happy feedback",
  },
  {
    id: "shot-bday-neon",
    clientName: "Birthday Event Client",
    orderItem: "Crown & Name LED Neon Sign",
    quote:
      "Thank you so much for making my baby's birthday special for this lovely gift. We all like it!",
    image: "/images/testimonial-bday-neon-review.jpg",
    alt: "WhatsApp feedback screenshot with birthday wall photo showing glowing crown and pink neon name sign",
  },
  {
    id: "shot-leather-dm",
    clientName: "Instagram Client",
    orderItem: "Brown 4-Piece Leatherette Travel Gift Box",
    quote:
      "Thank you, the quality of the product is good I like it. Exactly delivered on time!",
    image: "/images/testimonial-leather-box-dm.jpg",
    alt: "Instagram DM client review showing brown personalized travel gift box and #HAPPYCUSTOMER tag",
  },
  {
    id: "shot-tanisha",
    clientName: "Tanisha Tyagi (@tanishatyagi_16)",
    orderItem: "Custom Leatherette Gift Box & Rakhi",
    quote:
      "I ordered this for my brother for Rakhi and the quality is amazing. Customised Rakhi is also too good!",
    image: "/images/testimonial-tanisha-rakhi-box.jpg",
    alt: "Instagram story review by Tanisha Tyagi holding custom Aditya leatherette gift box and Rakhi",
  },
  {
    id: "shot-malti",
    clientName: "Malti",
    orderItem: "Custom Hindi Name Metal Keychains",
    quote:
      "Beautiful design and excellent quality, a perfect keepsake—loved the finish and durability. Highly recommended!",
    image: "/images/testimonial-malti-keychains.jpg",
    alt: "WhatsApp review praising custom Hindi engraved Pandit and Mannat metal keychains",
  },
  {
    id: "shot-sunil",
    clientName: "Sunil & Nidhika",
    orderItem: "Shiprocket Tracked Order Delivery",
    quote: "Bahut bahut acha hai. Thanks Gifts of Love and all staff!",
    image: "/images/testimonial-sunil-shiprocket.jpg",
    alt: "WhatsApp screenshot showing live Shiprocket tracking link and happy delivery feedback",
  },
  {
    id: "shot-aachal",
    clientName: "Aachal",
    orderItem: "Custom Name Leather Wallet Unboxing",
    quote:
      "Shared her live unboxing video right after receiving the parcel — Thank you so much!",
    image: "/images/testimonial-aachal-wallet.jpg",
    alt: "WhatsApp review with unboxing video of custom brown leatherette wallet",
  },
  {
    id: "shot-chetna",
    clientName: "Chetna",
    orderItem: "Custom LED Neon Name Sign (Mohit)",
    quote:
      "Custom crown & name LED neon sign tested with power adaptor before shipping.",
    image: "/images/testimonial-chetna-neon.jpg",
    alt: "WhatsApp chat screenshot showing glowing blue and gold crown Mohit LED neon sign",
  },
  {
    id: "shot-sakshi",
    clientName: "Sakshi",
    orderItem: "Custom Kids Holi Name T-Shirt",
    quote: "Thanks for making her happy!",
    image: "/images/testimonial-sakshi-holi-tshirt.jpg",
    alt: "WhatsApp review photo of happy child wearing custom Happy Holi Myra t-shirt",
  },
  {
    id: "shot-rohit",
    clientName: "Rohit & Ishika",
    orderItem: "Custom Necklace Set",
    quote:
      "Bilkul perfect hai — quality to necklace ki bahot hi jyada badhiya hai.",
    image: "/images/testimonial-rohit-necklace.jpg",
    alt: "WhatsApp feedback praising polish and quality of custom necklace",
  },
];

export const PAYMENT_PROOFS: ClientScreenshot[] = [
  {
    id: "pay-1",
    clientName: "Shivani • Custom Name Order",
    orderItem: "Booking & Design Confirmed",
    quote: "UPI booking confirmed with custom 'Anjali' crown floral design preview.",
    image: "/images/payment-proof-1.jpg",
    alt: "WhatsApp booking confirmation and custom Anjali design preview",
  },
  {
    id: "pay-3",
    clientName: "Order ID #9891 • Custom Cutout",
    orderItem: "Rough Design Shared First",
    quote: "Booking received and rough design preview shared before cutting.",
    image: "/images/payment-proof-3.jpg",
    alt: "WhatsApp chat showing order booking and rough birthday cutout design shared first",
  },
  {
    id: "pay-2",
    clientName: "Verified PhonePe Booking",
    orderItem: "Direct Studio UPI (+91 8851923181)",
    quote: "Direct verified booking to Apoorva Jauhari with instant receipt.",
    image: "/images/payment-proof-2.jpg",
    alt: "WhatsApp chat confirming direct PhonePe payment to Apoorva Jauhari",
  },
  {
    id: "pay-4",
    clientName: "Instagram DM Order Booking",
    orderItem: "Design Details Approved",
    quote: "Payment confirmed on Instagram DM with name & design details.",
    image: "/images/payment-proof-4.jpg",
    alt: "Instagram DM confirming payment to Apoorva Jauhari and custom design details",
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
    id: "dispatch-bulk-bottles",
    clientName: "13-Piece Custom Name Bottle Batch",
    orderTitle: "Personalized Matte Black Temperature Bottles",
    city: "Bulk Order Ready to Dispatch",
    image: "/images/bulk-bottles-names.jpg",
    alt: "13 matte black vacuum bottles engraved with individual names lined up ready for dispatch",
    summary:
      "Each matte black bottle individually laser-engraved from the client's WhatsApp name list (Swarit, Harsh, Anaya, Shaurya, and more).",
    clientQuote:
      "Checked all 13 spellings and font styling directly on WhatsApp before engraving and dispatch.",
    clientRole: "Verified Bulk Client Order",
  },
  {
    id: "dispatch-bulk-plaques",
    clientName: "20+ Wooden Portrait & Award Plaques",
    orderTitle: "Custom Laser-Engraved Team Keepsakes",
    city: "Office & Farewell Bulk Batch",
    image: "/images/bulk-wooden-engrave-plaques.jpg",
    alt: "20 custom laser-engraved wooden portrait plaques with personalized titles ready to dispatch",
    summary:
      "Every wooden plaque engraved with a different team member's portrait sketch and fun award title, checked and packed together.",
    clientQuote:
      "All 20 custom portraits and titles came out sharp on wood—ready to hand out at our event.",
    clientRole: "Verified Corporate / Event Batch",
  },
  {
    id: "dispatch-bulk-necklaces",
    clientName: "18-Piece Couple Name Pendants Batch",
    orderTitle: "Custom Gold-Finish Mangalsutras & Necklaces",
    city: "Bulk Jewelry Dispatch",
    image: "/images/necklace-couple-bulk-batch.jpg",
    alt: "18 custom gold-finish couple name necklaces and mangalsutras packed on display cards",
    summary:
      "Bulk custom order across crown, peacock feather, and heart styles—all packed cleanly on individual display cards.",
    clientQuote:
      "Every single couple name spelling and motif finished neatly on time.",
    clientRole: "Verified Bulk Order",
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
