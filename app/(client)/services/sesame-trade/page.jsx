import Hero from "@components/soft_commodities_page_components/Hero";
import Overview from "@components/soft_commodities_page_components/Overview";
import CommoditiesGrid from "@components/soft_commodities_page_components/CommoditiesGrid";
import Pricing from "@components/soft_commodities_page_components/Pricing";
import ShippingTerms from "@components/soft_commodities_page_components/ShippingTerms";
import PaymentTerms from "@components/soft_commodities_page_components/PaymentTerms";
import OtherProducts from "@components/soft_commodities_page_components/OtherProducts";

export const metadata = {
  title: "Soft Commodities",
  description:
    "Cardinal Torch soft commodities trade desk — sesame, cocoa, cashews, coffee, and soya with transparent pricing and global delivery from West Africa.",
  openGraph: {
    url: "https://www.cardinaltorch.com/services/sesame-trade",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "/services/sesame-trade",
  },
};

const SoftCommoditiesPage = () => {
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

export default SoftCommoditiesPage;
