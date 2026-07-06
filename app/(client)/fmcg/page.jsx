import FmcgIndex from "@components/fmcg_page_components/FmcgIndex";

export const metadata = {
  title: "FMCG",
  description:
    "Cardinal Treats FMCG — premium cashew snacks, soya oil, and rice products from Cardinal Torch.",
  alternates: {
    canonical: "/fmcg",
  },
  openGraph: {
    url: "https://www.cardinaltorch.com/fmcg",
    type: "website",
  },
};

const page = () => {
  return <FmcgIndex />;
};

export default page;
