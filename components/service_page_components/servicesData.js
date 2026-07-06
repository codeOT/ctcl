import { assets } from "@assets/assets";

export const services = [
  {
    title: "Plantation",
    desc: "We support plantation development with field partnerships focused on traceability, productivity, and sustainable farming practices.",
    image: assets.sourcing,
    icon: assets.sourcing_icon,
  },
  {
    title: "Storage",
    desc: "Secure storage and handling systems preserve quality and minimize post-harvest loss before local distribution or international shipment.",
    image: assets.hero_img_2,
    icon: assets.corporate_resources_icon,
  },
  {
    title: "Processing",
    desc: "We process commodities to market-ready standards using quality controls aligned with domestic and export requirements.",
    image: assets.cp,
    icon: assets.commodity_processing_icon,
  },
  {
    title: "Supply",
    desc: "Our supply network connects producers and buyers with reliable fulfillment, transparent coordination, and consistent lead times.",
    image: assets.hand_img,
    icon: assets.logistics_icon,
  },
  {
    title: "Import and Export",
    desc: "End-to-end trade support including documentation, logistics planning, and cross-border execution for smooth commodity movement.",
    image: assets.truck,
    icon: assets.mission_icon,
  },
];

export const heroStats = [
  { value: "5", label: "Core Service Lines" },
  { value: "End-to-End", label: "Value Chain Coverage" },
  { value: "Africa + Global", label: "Market Reach" },
  { value: "Quality Assured", label: "Processing Standards" },
];

export const products = [
  {
    title: "Hard Commodities",
    desc: "Premium metals trading — gold, silver, copper, and more with transparent pricing and global delivery.",
    image: assets.hc,
    href: "/services/hard-commodities",
    tag: "Metals Trade",
  },
  {
    title: "Soft Commodities",
    desc: "Agricultural commodities including sesame, cocoa, cashews, and other Africa-sourced produce.",
    image: assets.sesame_img,
    href: "/services/sesame-trade",
    tag: "Agro Trade",
  },
];
