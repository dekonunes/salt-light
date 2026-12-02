/**
 * Centralized business, menu, and Instagram configuration for Salt & Light Café (Kingston, Tasmania).
 * Update hours, mock menu items, and official Instagram post URLs in this single file.
 */

export type DietaryTag = "GF" | "DF" | "V" | "Kids";

export interface MenuItem {
  readonly id: string;
  readonly name: string;
  readonly price: string;
  readonly description: string;
  readonly dietary: readonly DietaryTag[];
  readonly badge?: string;
  readonly note?: string;
}

export interface MenuCategory {
  readonly id: "brekkie" | "lunch" | "coffee" | "kids";
  readonly label: string;
  readonly shortLabel: string;
  readonly subtitle: string;
  readonly items: readonly MenuItem[];
}

export interface InstagramGalleryItem {
  readonly id: string;
  readonly image: string;
  readonly alt: string;
  readonly caption: string;
  readonly dateLabel: string;
  readonly tag: string;
  readonly likes: number;
  readonly permalink: string;
}

export const CAFE_INFO = {
  name: "Salt & Light Café",
  shortName: "Salt & Light",
  tagline: "Sunlit mornings, Botero coffee & spacious family hospitality in Kingston.",
  suburbTag: "Kingston, Tasmania",
  location: {
    street: "17 Denison Street",
    suburb: "Kingston",
    city: "Hobart",
    state: "TAS",
    postcode: "7050",
    country: "Australia",
    fullAddress: "17 Denison St, Kingston TAS 7050",
    shortAddress: "17 Denison St, Kingston",
    coordinates: "42.9769° S · 147.3084° E",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=17+Denison+St+Kingston+TAS+7050+Australia",
    timezone: "Australia/Hobart",
  },
  contact: {
    phoneDisplay: "0452 092 344",
    phoneHref: "tel:+61452092344",
    email: "hello@saltandlightkingston.com.au",
    instagramHandle: "@saltandlight_cafe_kingston",
    instagramUrl: "https://www.instagram.com/saltandlight_cafe_kingston",
  },
  coffeePartner: "Botero Coffee Tasmania",
  hours: [
    {
      day: "Monday – Wednesday",
      shortDay: "Mon–Wed",
      time: "8:00 AM – 2:00 PM",
      openMinutes: 8 * 60,
      closeMinutes: 14 * 60,
      weekdays: ["Mon", "Tue", "Wed"] as readonly string[],
    },
    {
      day: "Thursday",
      shortDay: "Thu",
      time: "7:30 AM – 2:00 PM",
      openMinutes: 7 * 60 + 30,
      closeMinutes: 14 * 60,
      weekdays: ["Thu"] as readonly string[],
    },
    {
      day: "Friday",
      shortDay: "Fri",
      time: "8:00 AM – 2:00 PM",
      openMinutes: 8 * 60,
      closeMinutes: 14 * 60,
      weekdays: ["Fri"] as readonly string[],
    },
    {
      day: "Saturday – Sunday",
      shortDay: "Sat–Sun",
      time: "Closed (Catering by enquiry)",
      openMinutes: -1,
      closeMinutes: -1,
      weekdays: ["Sat", "Sun"] as readonly string[],
    },
  ],
} as const;

export const MARQUEE_NOTES = [
  "17 Denison St · Kingston TAS",
  "Botero Specialty Coffee",
  "Dedicated Kids' Play Area",
  "Real Loose-Leaf Teas",
  "Gluten-Free & Dairy-Free Friendly",
  "Homemade Event Catering",
  "Warm Community Hospitality",
  "Open Mon–Fri Mornings & Lunch",
] as const;

export const CAFE_HIGHLIGHTS = [
  {
    number: "01",
    eyebrow: "Botero Coffee & Loose-Leaf Tea",
    title: "Dialled-in espresso & real steeped leaves",
    description:
      "Every cup is pulled fresh using Tasmanian-supplied Botero Coffee alongside authentic loose-leaf teas — never tea bags.",
    metric: "Botero Roast",
  },
  {
    number: "02",
    eyebrow: "Made for Families",
    title: "Sunlit space & dedicated kids' play corner",
    description:
      "Designed so parents can finish a hot coffee while little ones (toddlers to 7) play happily nearby in full view.",
    metric: "Ages 0–7 Play",
  },
  {
    number: "03",
    eyebrow: "Inclusive Kitchen",
    title: "Thoughtful GF, DF & homemade catering",
    description:
      "Generous gluten-free and dairy-free choices daily, plus fresh homemade grazing platters for Kingston & Hobart events.",
    metric: "GF · DF · Catering",
  },
] as const;

export const LOCAL_REVIEWS = [
  {
    quote:
      "Bright, spacious and such a blessing for young families — our kids loved the play area and grazing plate while we actually enjoyed hot Botero coffees.",
    author: "Sarah M.",
    context: "Kingston Mum · Local Regular",
  },
  {
    quote:
      "The grilled Tasmanian salmon with whipped feta and real loose-leaf tea are standouts. Plenty of genuinely tasty gluten-free options too.",
    author: "David & Claire T.",
    context: "Kingborough Locals",
  },
  {
    quote:
      "Salt & Light catered our community morning tea for 60 guests — everything was homemade, fresh, and thoughtfully labelled for dietary needs.",
    author: "Hannah R.",
    context: "Event Catering Client",
  },
] as const;

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: "brekkie",
    label: "Brekkie & Brunch",
    shortLabel: "Brekkie",
    subtitle:
      "Hearty Tasmanian plates, flaky croissants, and sunlit morning favourites cooked fresh to order.",
    items: [
      {
        id: "noahs-big-brekkie",
        name: "Noah's Big Brekkie",
        price: "$24.50",
        description:
          "Two free-range Tasmanian eggs your way, streaky bacon, herbed pork chipolata, roasted truss tomatoes, sautéed mushrooms, hash brown, and toasted sourdough.",
        dietary: ["DF"],
        badge: "House Signature",
        note: "GFO available +$2",
      },
      {
        id: "tasmanian-salmon",
        name: "Grilled Tasmanian Salmon & Whipped Feta",
        price: "$23.00",
        description:
          "Crisp-skinned local Atlantic salmon over lemon-dill whipped feta, charred asparagus, poached egg, and seed-crusted sourdough.",
        dietary: ["GF"],
        badge: "Local Fave",
        note: "Served on GF sourdough on request",
      },
      {
        id: "prawn-egg-croissant",
        name: "Prawn & Soft-Folded Egg Croissant",
        price: "$19.50",
        description:
          "Warm cultured-butter croissant filled with seared garlic prawns, fluffy folded egg, baby spinach, spring onion, and glossy house teriyaki glaze.",
        dietary: [],
        badge: "Popular",
      },
      {
        id: "smashed-avo-dukkah",
        name: "Smashed Avocado & Lemon Dukkah",
        price: "$17.50",
        description:
          "Crushed Hass avocado, roasted hazelnut & sesame dukkah, pickled red onion, heirloom cherry tomatoes, and poached eggs on artisan sourdough.",
        dietary: ["V", "DF", "GF"],
        note: "Vegan without egg",
      },
      {
        id: "eggs-your-way",
        name: "Free-Range Eggs on Sourdough",
        price: "$13.50",
        description:
          "Two Tasmanian pasture eggs poached, scrambled, or fried with wilted baby spinach and aged balsamic glaze.",
        dietary: ["V", "GF", "DF"],
      },
    ],
  },
  {
    id: "lunch",
    label: "Bagels, Toasties & Lunch",
    shortLabel: "Lunch & Toasties",
    subtitle:
      "Golden sourdough melts, loaded New York-style bagels, and satisfying midday café classics.",
    items: [
      {
        id: "wagyu-burger",
        name: "Tasmanian Wagyu Beef Burger",
        price: "$21.50",
        description:
          "Juicy seared Wagyu patty, melted vintage cheddar, house tomato relish, crisp cos lettuce, dill pickles, and garlic aioli on a toasted milk bun with seasoned chips.",
        dietary: [],
        badge: "Chef's Pick",
        note: "GF bun available +$2",
      },
      {
        id: "pastrami-toastie",
        name: "Pastrami, Sauerkraut & Swiss Toastie",
        price: "$15.50",
        description:
          "Tender peppered pastrami, tangy house kraut, melted Swiss cheese, and smoky Russian dressing pressed golden on thick sourdough.",
        dietary: [],
        badge: "Popular",
      },
      {
        id: "chicken-pesto-melt",
        name: "Chicken, Basil Pesto & Spinach Melt",
        price: "$15.00",
        description:
          "Poached free-range chicken breast, aromatic house basil pesto, baby spinach, and Tasmanian tasty cheese on toasted sourdough.",
        dietary: ["GF"],
        note: "GF bread available",
      },
      {
        id: "chicken-avo-bagel",
        name: "Loaded Chicken & Avocado Bagel",
        price: "$16.00",
        description:
          "Toasted sesame bagel layered with shredded herb chicken, smashed avocado, crisp rocket, cucumber ribbons, and lemon-herb mayo.",
        dietary: ["DF"],
      },
      {
        id: "artichoke-chilli-toastie",
        name: "Marinated Artichoke & Chilli Jam Toastie",
        price: "$14.50",
        description:
          "Charred artichoke hearts, sweet house chilli jam, baby spinach, and melted mozzarella pressed crisp and golden.",
        dietary: ["V", "GF"],
      },
    ],
  },
  {
    id: "coffee",
    label: "Botero Coffee & Loose-Leaf Tea",
    shortLabel: "Coffee & Tea",
    subtitle:
      "Tasmanian-supplied Botero Coffee, real loose-leaf tea pots, and house-blended cold drinks.",
    items: [
      {
        id: "flat-white",
        name: "Botero Flat White / Latte / Cappuccino",
        price: "$4.80",
        description:
          "Rich, smooth Botero Coffee double shot paired with velvety Tasmanian milk. Oat, soy, almond, and lactose-free milks always on bar.",
        dietary: ["GF", "DF", "V"],
        badge: "Botero Blend",
        note: "Large $5.60 · Alt milk +$0.80",
      },
      {
        id: "iced-latte",
        name: "Iced Latte / Iced Long Black",
        price: "$5.80",
        description:
          "Freshly pulled double Botero espresso poured bright over crystal ice and chilled pasture or oat milk.",
        dietary: ["GF", "DF", "V"],
      },
      {
        id: "loose-leaf-tea",
        name: "Pot of Real Loose-Leaf Tea",
        price: "$5.00",
        description:
          "Steeped to order in glass pots: English Breakfast, French Earl Grey, Peppermint Leaf, Lemongrass & Ginger, or Tasmanian Berry Infusion.",
        dietary: ["GF", "DF", "V"],
        badge: "No Tea Bags",
      },
      {
        id: "spiced-chai",
        name: "Warm Honey Spiced Chai Latte",
        price: "$5.50",
        description:
          "Aromatic whole-spice sticky chai steeped slowly with warm milk and Tasmanian leatherwood honey.",
        dietary: ["GF", "V"],
      },
      {
        id: "berry-smoothie",
        name: "Tassie Mixed Berry & Oat Smoothie",
        price: "$8.00",
        description:
          "Blended Tasmanian berries, banana, rolled oats, honey, and chilled milk or coconut water.",
        dietary: ["GF", "DF", "V"],
      },
    ],
  },
  {
    id: "kids",
    label: "Little Ones & Play Area",
    shortLabel: "Kids Menu",
    subtitle:
      "Fresh, colourful plates crafted for toddlers and young adventurers enjoying our kids' play area.",
    items: [
      {
        id: "kids-grazing-plate",
        name: "Salt & Light Kids' Grazing Plate",
        price: "$11.00",
        description:
          "Seasonal fresh fruit slices, Tasmanian cheddar cubes, cucumber batons, rice crackers, mini pikelet, and a small tub of creamy yoghurt.",
        dietary: ["Kids", "V", "GF"],
        badge: "Family Fave",
      },
      {
        id: "mini-ham-toastie",
        name: "Little Dipper Ham & Cheese Toastie",
        price: "$8.50",
        description:
          "Warm golden toasted fingers with mild cheddar and smoked ham — cut easy for little hands.",
        dietary: ["Kids", "GF"],
        note: "Cheese-only or GF bread available",
      },
      {
        id: "kids-egg-soldiers",
        name: "Soft Egg & Buttered Toast Soldiers",
        price: "$8.00",
        description:
          "One gentle scrambled or soft-boiled free-range egg with warm buttered sourdough soldiers.",
        dietary: ["Kids", "V"],
      },
      {
        id: "fluffy-babyccino",
        name: "Fluffy Babyccino & Marshmallow",
        price: "$2.00",
        description:
          "Warm frothy milk dusted lightly with cocoa and served with a marshmallow on the saucer.",
        dietary: ["Kids", "GF", "DF", "V"],
      },
    ],
  },
] as const;

/**
 * OFFICIAL INSTAGRAM POST EMBEDS
 * Paste any public post or reel URLs from @saltandlight_cafe_kingston below
 * (e.g., "https://www.instagram.com/p/XXXXXXXXX/") and InstagramEmbedSection will
 * automatically render them using Instagram's official embed.js widget.
 *
 * When this array is empty, the site renders the official @saltandlight_cafe_kingston
 * Instagram profile embed alongside our curated preview gallery below.
 */
export const INSTAGRAM_POST_URLS: readonly string[] = [];

export const INSTAGRAM_CURATED_POSTS: readonly InstagramGalleryItem[] = [
  {
    id: "ig-1",
    image: "/images/ig-coffee.jpg",
    alt: "Iced oat latte, flat white, and warm butter croissant on a sunlit timber table",
    caption:
      "Morning light streaming down Denison St + fresh Botero pours on the bar. Pull up a sunny table — we're pouring from 8 AM (7:30 AM Thursdays!).",
    dateLabel: "This week",
    tag: "Botero Coffee",
    likes: 84,
    permalink: CAFE_INFO.contact.instagramUrl,
  },
  {
    id: "ig-2",
    image: "/images/ig-toastie.jpg",
    alt: "Golden sourdough toastie sliced diagonally with melted cheddar, pesto, and baby spinach",
    caption:
      "Crisp golden sourdough, house basil pesto, melted Tassie cheese, and baby spinach. Lunch done right — gluten-free sourdough always ready to press.",
    dateLabel: "4 days ago",
    tag: "Kitchen Fresh",
    likes: 112,
    permalink: CAFE_INFO.contact.instagramUrl,
  },
  {
    id: "ig-3",
    image: "/images/ig-catering.jpg",
    alt: "Homemade Tasmanian café catering platter with mini bagels, pastries, and fresh seasonal fruit",
    caption:
      "Early kitchen start prepping homemade grazing platters for a Kingston community gathering! Reach out anytime for custom event catering.",
    dateLabel: "1 week ago",
    tag: "Event Catering",
    likes: 97,
    permalink: CAFE_INFO.contact.instagramUrl,
  },
  {
    id: "ig-4",
    image: "/images/ig-tea.jpg",
    alt: "Real loose-leaf botanical tea steeping in a clear glass teapot with warm banana bread",
    caption:
      "Slow mid-morning pause: real loose-leaf tea steeped in glass pots alongside warm banana bread while the little ones explore the play nook.",
    dateLabel: "2 weeks ago",
    tag: "Loose-Leaf Tea",
    likes: 76,
    permalink: CAFE_INFO.contact.instagramUrl,
  },
] as const;

export const CATERING_OPTIONS = [
  "Morning Tea & Pastry Platters",
  "Savoury Bagel & Toastie Grazing Boxes",
  "Gluten-Free & Dairy-Free Dietary Spread",
  "Community / Church / School Event Catering",
  "Family Table Reservation (with Kids' Play Area)",
] as const;
