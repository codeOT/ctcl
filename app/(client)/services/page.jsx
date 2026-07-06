import ServicesHero from "@components/service_page_components/ServicesHero";
import ValueChain from "@components/service_page_components/ValueChain";
import ServicesGrid from "@components/service_page_components/ServicesGrid";
import ProductsExplore from "@components/service_page_components/ProductsExplore";
import Cooperative from "@components/service_components/Cooperative";

export const metadata = {
  title: "Products & Services",
  description:
    "Cardinal Torch provides commodity services across processing, supply, plantation, storage, and import/export operations.",
  openGraph: {
    url: "https://www.cardinaltorch.com/services",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
  url: "https://www.cardinaltorch.com/services",
  alternates: {
    canonical: "/services",
  },
  type: "website",
};

const page = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f5f1]">
      <ServicesHero />

      <div className="mx-auto max-w-7xl space-y-20 px-[5vw] py-16 phone:space-y-14 phone:py-10">
        <ValueChain />
        <ServicesGrid />
        <ProductsExplore />
      </div>

      <Cooperative />
    </section>
  );
};
export default page;
