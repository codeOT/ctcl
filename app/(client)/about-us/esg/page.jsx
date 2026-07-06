import EsgHeader from "@components/esg_page_components/EsgHeader";
import EsgIntro from "@components/esg_page_components/EsgIntro";
import EsgMainSections from "@components/esg_page_components/EsgMainSections";
import EsgPriorities from "@components/esg_page_components/EsgPriorities";
import EsgStandards from "@components/esg_page_components/EsgStandards";
import EsgLookingAhead from "@components/esg_page_components/EsgLookingAhead";
import EsgBuildWithUs from "@components/esg_page_components/EsgBuildWithUs";
import { esgHeadline, esgOpening } from "@components/esg_page_components/esgData";

export const metadata = {
  title: "ESG",
  description: `${esgHeadline} — ${esgOpening.slice(0, 120)}…`,
  alternates: {
    canonical: "/about-us/esg",
  },
  openGraph: {
    url: "https://www.cardinaltorch.com/about-us/esg",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
};

const page = () => {
  return (
    <div className="bg-[#f5f5f1] pt-[72px]">
      <EsgHeader />

      <div className="mx-auto max-w-7xl space-y-20 px-[5vw] py-16 phone:space-y-14 phone:py-10">
        <EsgIntro />
        <EsgMainSections />
        <EsgPriorities />
        <EsgStandards />
        <EsgLookingAhead />
        <EsgBuildWithUs />
      </div>
    </div>
  );
};

export default page;
