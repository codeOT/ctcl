import Header from "@components/subsidiary_page_components/Header";
import SubsidiarySection from "@components/subsidiary_page_components/SubsidiarySection";
import { subsidiaries } from "@components/subsidiary_page_components/subsidiariesData";

export const metadata = {
  title: "Subsidiaries",
  description:
    "Explore Cardinal Torch subsidiaries — Cardinal Energies, Cardinal E&P, Cardinal Industries, Cardinal Treats, and CTCL Dubai.",
  openGraph: {
    url: "https://www.cardinaltorch.com/about-us/subsidiary",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
  url: "https://www.cardinaltorch.com/about-us/subsidiary",
  alternates: {
    canonical: "/about-us/subsidiary",
  },
  type: "website",
};

const page = () => {
  return (
    <div className="bg-white pt-[72px]">
      <Header />

      <div>
        {subsidiaries.map((subsidiary, index) => (
          <SubsidiarySection
            key={subsidiary.title}
            subsidiary={subsidiary}
            imageLeft={index % 2 === 0}
            creamBg={index % 2 === 1}
          />
        ))}
      </div>
    </div>
  );
};

export default page;
