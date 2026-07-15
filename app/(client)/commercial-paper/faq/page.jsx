import CommercialPaperFaq from "@components/commercial_paper_page_components/CommercialPaperFaq";

export const metadata = {
  title: "Commercial Paper FAQ",
  description:
    "Frequently asked questions about Cardinal Torch's ₦30 Billion Commercial Paper Issuance Programme.",
  alternates: {
    canonical: "/commercial-paper/faq",
  },
  openGraph: {
    url: "https://www.cardinaltorch.com/commercial-paper/faq",
    type: "website",
  },
};

const page = () => {
  return <CommercialPaperFaq />;
};

export default page;
