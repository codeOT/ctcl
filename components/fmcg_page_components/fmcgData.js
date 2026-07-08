import { assets } from "@assets/assets";

export const READY_TO_EAT_URL =
  process.env.NEXT_PUBLIC_READY_TO_EAT_URL ??
  "https://www.cardinaltreats.org/";

export const fmcgProducts = [
  {
    slug: "cashews",
    title: "Cardinal Treats Cashews",
    tagline: "Premium Ready-to-Eat Cashew Snacks",
    description: [
      "Cardinal Treats is the Group’s flagship FMCG consumer brand, created to prove that African agricultural value can become a premium, desirable and globally competitive product. Built around quality cashew snacks, Cardinal Treats brings together taste, wellness, lifestyle and African pride in one consumer-facing brand.With messaging such as “Crunchy Goodness in Every Bite,” “100% Natural,” “Rich in Protein & Fibre,” and “Perfect On-the-Go Snack,” the brand is positioned for modern consumers who want healthier indulgence without sacrificing flavour or aspiration. The creative design document presents Cardinal Treats through flyer, social media, roll-up stand and billboard concepts, making it clear that this is a brand built for visibility, shelf appeal and consumer engagement.  Cardinal Treats is not just a snack brand. It is the consumer proof of Cardinal Torch’s value-addition strategy.",
    ],
    image: assets.ctcashews,
    alt: "Cardinal Treats cashew products",
    cta: {
      label: "Visit Cardinal Treats",
      href: READY_TO_EAT_URL,
      external: true,
    },
  },
  {
    slug: "soya-oil",
    title: "Cardinal Treats Soya Oil",
    tagline: "Pure, Versatile Cooking Oil for Everyday Use",
    description: [
      "Cardinal Treats Soya Oil is produced to meet the everyday needs of households, caterers, and food manufacturers who demand reliable quality and value.",
      "Our soya oil is sourced and processed with strict quality controls, supporting consistent performance in frying, cooking, and industrial food applications across domestic and export markets.",
      "We are building distribution partnerships to bring Cardinal Treats Soya Oil to shelves and kitchens across West Africa and beyond.",
    ],
    image: assets.ctoil,
    alt: "Cardinal Treats soya oil",
    cta: {
      label: "Enquire About Soya Oil",
      href: "/contact-us",
      external: false,
    },
  },
  {
    slug: "rice",
    title: "Cardinal Treats Rice",
    tagline: "Quality Staple Food for Modern Households",
    description: [
      "Cardinal Treats Rice extends our FMCG portfolio into one of Africa's most essential food categories — delivering dependable quality, careful handling, and packaging suited for retail and bulk supply.",
      "We work with trusted growers and millers to ensure consistent grain quality, proper sorting, and secure storage before distribution to wholesalers, retailers, and institutional buyers.",
      "Cardinal Treats Rice reflects our commitment to making African agricultural value accessible, affordable, and desirable for everyday consumers.",
    ],
    image: assets.ctrice,
    alt: "Cardinal Treats rice",
    cta: {
      label: "Enquire About Rice",
      href: "/contact-us",
      external: false,
    },
  },
  {
    slug: "carbonated-drinks",
    title: "Cardinal Treats Carbonated Drinks",
    tagline: "Refreshing Beverages for Everyday Enjoyment",
    description: [
      "Cardinal Treats Carbonated Drinks brings our consumer brand into the beverage category — offering refreshing, quality-assured soft drinks crafted for modern retail, hospitality, and everyday enjoyment.",
      "Produced with consistent formulation standards and attractive packaging, our carbonated range is designed to meet growing consumer demand across domestic markets while building export-ready product lines.",
      "We are expanding distribution partnerships to place Cardinal Treats Carbonated Drinks on shelves, in vending channels, and at events across West Africa and beyond.",
    ],
    image: assets.carbonated_drinks_img,
    alt: "Cardinal Treats carbonated drinks",
    cta: {
      label: "Enquire About Carbonated Drinks",
      href: "/contact-us",
      external: false,
    },
  },
  {
    slug: "pasta",
    title: "Cardinal Treats Pasta",
    tagline: "Quality Pasta for Everyday Meals",
    description: [
      "Cardinal Treats Pasta extends our FMCG range into a staple category loved by households, caterers, and food service operators across Africa and beyond.",
      "We focus on consistent quality, careful processing, and packaging suited for retail shelves and bulk supply — delivering dependable pasta that cooks well and meets everyday consumer expectations.",
      "We are building distribution partnerships to bring Cardinal Treats Pasta to wholesalers, retailers, and institutional buyers across West Africa and export markets.",
    ],
    image: assets.pasta,
    alt: "Cardinal Treats pasta",
    cta: {
      label: "Enquire About Pasta",
      href: "/contact-us",
      external: false,
    },
  },
  {
    slug: "noddles",
    title: "Cardinal Treats Noddles",
    tagline: "Quality Noddles for Everyday Meals",
    description: [
      "Cardinal Treats Noddles extends our FMCG range into a staple category loved by households, caterers, and food service operators across Africa and beyond.",
      "We focus on consistent quality, careful processing, and packaging suited for retail shelves and bulk supply — delivering dependable noddles that cook well and meet everyday consumer expectations.",
      "We are building distribution partnerships to bring Cardinal Treats Noddles to wholesalers, retailers, and institutional buyers across West Africa and export markets.",
    ],
    image: assets.pasta,
    alt: "Cardinal Treats noddles",
    cta: {
      label: "Enquire About Pasta",
      href: "/contact-us",
      external: false,
    },
  },
  {
    slug: "pasta",
    title: "Cardinal Treats Pasta",
    tagline: "Quality Pasta for Everyday Meals",
    description: [
      "Cardinal Treats Pasta extends our FMCG range into a staple category loved by households, caterers, and food service operators across Africa and beyond.",
      "We focus on consistent quality, careful processing, and packaging suited for retail shelves and bulk supply — delivering dependable pasta that cooks well and meets everyday consumer expectations.",
      "We are building distribution partnerships to bring Cardinal Treats Pasta to wholesalers, retailers, and institutional buyers across West Africa and export markets.",
    ],
    image: assets.pasta,
    alt: "Cardinal Treats pasta",
    cta: {
      label: "Enquire About Pasta",
      href: "/contact-us",
      external: false,
    },
  },
];
