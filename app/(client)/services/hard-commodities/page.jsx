import Hero from "@components/hard_commodities_page_components/Hero";
import Overview from "@components/hard_commodities_page_components/Overview";
import CommoditiesGrid from "@components/hard_commodities_page_components/CommoditiesGrid";
import Pricing from "@components/hard_commodities_page_components/Pricing";
import ShippingTerms from "@components/hard_commodities_page_components/ShippingTerms";
import PaymentTerms from "@components/hard_commodities_page_components/PaymentTerms";
import OtherProducts from "@components/hard_commodities_page_components/OtherProducts";

export const metadata = {
  title: "Hard Commodities",
  description:
    "Cardinal Torch hard commodities trade desk — premium gold, silver, copper, platinum, aluminium, and zinc with transparent pricing and global delivery.",
  openGraph: {
    url: "https://www.cardinaltorch.com/services/hard-commodities",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
  url: "https://www.cardinaltorch.com/services/hard-commodities",
  alternates: {
    canonical: "/services/hard-commodities",
  },
  type: "website",
};

const HardCommoditiesPage = () => {
  return (
    <div className="bg-white">
      <Hero />
      <Overview />
      <CommoditiesGrid />
      <Pricing />
      <ShippingTerms />
      <PaymentTerms />
      <OtherProducts />
    </div>
  );
};

export default HardCommoditiesPage;
