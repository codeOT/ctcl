export const heroStats = [
  { value: "500+", label: "MT Capacity" },
  { value: "99.99%", label: "Purity Grade" },
  { value: "24/7", label: "Support" },
];

export const metals = [
  {
    name: "Gold",
    grade: "99.99% Purity",
    description:
      "24K gold bars, coins, and certified bullion. LBMA-certified with full provenance tracking.",
    price: "From $65,000/kg",
    featured: true,
  },
  {
    name: "Silver",
    grade: "99.9% Purity",
    description:
      "Investment-grade silver bars and industrial silver. LBMA Good Delivery certified.",
    price: "From $850/kg",
    featured: false,
  },
  {
    name: "Copper",
    grade: "Grade A Cathode",
    description:
      "LME-registered copper cathodes (99.99% purity). Industrial-grade for manufacturing.",
    price: "From $9,200/MT",
    featured: false,
  },
  {
    name: "Platinum",
    grade: "99.95% Purity",
    description:
      "LPPM-certified platinum bars for investment and industrial applications.",
    price: "On Request",
    featured: false,
  },
  {
    name: "Aluminium",
    grade: "Primary Grade",
    description:
      "LME-registered primary aluminum ingots. High-purity for aerospace and automotive.",
    price: "On Request",
    featured: false,
  },
  {
    name: "Zinc",
    grade: "Special High Grade",
    description:
      "LME-approved zinc ingots. Ideal for galvanizing and alloy production.",
    price: "On Request",
    featured: false,
  },
];

export const shippingTerms = [
  {
    acronym: "CIF",
    title: "Cost, Insurance, and Freight",
    description:
      "We cover the cost of the metals, comprehensive insurance, and freight to the destination port. The buyer assumes responsibility for customs clearance and any costs after the goods arrive at the destination port.",
    featured: true,
  },
  {
    acronym: "DDP",
    title: "Delivered Duty Paid",
    description:
      "We handle delivery, customs clearance, and payment of duties and taxes to the final destination.",
    featured: false,
  },
  {
    acronym: "FOB",
    title: "Free on Board",
    description:
      "We deliver the metals to the specified port of shipment with full documentation and certification. The buyer assumes risk and costs once the goods are loaded onto the vessel.",
    featured: false,
  },
  {
    acronym: "FCA / DAP",
    title: "Free Carrier / Delivered at Place",
    description:
      "We deliver the metals to a carrier or a named secure facility with complete chain-of-custody documentation. The buyer assumes responsibility once the goods are handed over.",
    featured: false,
  },
];

export const paymentOptions = [
  {
    number: "1",
    title: "Cash Against Documents",
    description:
      "Payment is released upon presentation of shipping documents, ensuring security for both buyer and seller throughout the transaction.",
  },
  {
    number: "2",
    title: "Cash in Advance",
    description:
      "Full or partial payment made before shipment, ideal for established trading relationships and priority order processing.",
  },
  {
    number: "3",
    title: "Confirmed Letter of Credit",
    description:
      "Bank-guaranteed payment instrument providing maximum security for high-value commodity transactions.",
  },
];

export const marketRates = [
  { metal: "Gold (24K)", price: "Starting at $65,000 per kilogram" },
  { metal: "Silver (99.9%)", price: "Starting at $850 per kilogram" },
  { metal: "Copper Cathode", price: "Starting at $9,200 per metric ton" },
];
