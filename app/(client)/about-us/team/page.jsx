import TeamSection from "@components/team_page_components/TeamSection";
import Header from "@components/team_page_components/Header";
import EmployeeDetailModal from "@components/team_page_components/EmployeeDetailModal";

export const metadata = {
  title: "Team",
  description:
    "Meet the Cardinal Torch team — board of directors and management committed to excellence in commodity trade.",
  openGraph: {
    url: "https://www.cardinaltorch.com/about-us/team",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
  url: "https://www.cardinaltorch.com/about-us/team",
  alternates: {
    canonical: "/about-us/team",
  },
  type: "website",
};

const page = () => {
  return (
    <div className="bg-white pt-[72px]">
      <EmployeeDetailModal />
      <Header />

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-[5vw] py-14 phone:gap-14 phone:py-10">
        <TeamSection title="Board of Directors" dept="board" />
        <TeamSection
          title="Management Team"
          dept="management"
          collapsible
        />
      </div>
    </div>
  );
};

export default page;
