import CommercialPaperIndex from "@components/commercial_paper_page_components/CommercialPaperIndex";

export const metadata = {
  title: "Commercial Paper",
  description:
    "NOW OPEN: Cardinal Torch Launches Series 1 of its ₦30 Billion Commercial Paper Issuance Programme. Offer closes 16 July 2026.",
  alternates: {
    canonical: "/commercial-paper",
  },
  openGraph: {
    url: "https://www.cardinaltorch.com/commercial-paper",
    type: "website",
  },
};

const page = () => {
  return <CommercialPaperIndex />;
};

export default page;
