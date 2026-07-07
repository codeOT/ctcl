import Header from "@components/about_components/Header";
import Network from "@components/about_components/Network";
import Overview from "@components/about_components/Overview";
import WhatWeDo from "@components/about_components/WhatWeDo";
import OurGallerySection from "@components/about_components/OurGallerySection";
import Quality from "@components/about_components/Quality";
import Safety from "@components/about_components/Safety";
import Subsidiary from "@components/about_components/Subsidiary";
import CompanyProfile from "@components/about_components/CompanyProfile";
import VisionMission from "@components/home_page_components/VisionMission";

export const metadata = {
  title: "About",
  alternates: {
    canonical: "/about-us",
  },
  description:
    "Cardinal Torch is a leading player in the field of commodity trade such as agricultural products; and, in the innovation of efficient, sustainable energy.",
  openGraph: {
    url: "https://www.cardinaltorch.com/about-us",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  url: "https://www.cardinaltorch.com/about-us",
  type: "website",
};

const page = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f5f1]">
      <Header />
      <div className="mx-auto max-w-7xl space-y-20 px-[5vw] py-16 phone:space-y-14 phone:py-10">
        <Overview />
        <WhatWeDo />
        <Network />
      </div>

      <VisionMission />

      <div className="mx-auto max-w-7xl space-y-20 px-[5vw] py-16 phone:space-y-14 phone:py-10">
        <Quality />
        <Safety />
        <Subsidiary />
      </div>

      {/* <OurGallerySection /> */}
      <CompanyProfile />
    </section>
  );
};
export default page;
