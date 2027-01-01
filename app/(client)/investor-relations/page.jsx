import InvestorRelationsIndex from "@components/investor_relations_page_components/InvestorRelationsIndex";

export const metadata = {
  title: "Investor Relations",
  description:
    "Invest in Cardinal Torch. Explore our Commercial Paper programme and download investor materials including the company profile and programme memorandum.",
  alternates: {
    canonical: "/investor-relations",
  },
  openGraph: {
    url: "https://www.cardinaltorch.com/investor-relations",
    type: "website",
  },
};

const page = () => {
  return <InvestorRelationsIndex />;
};

export default page;
