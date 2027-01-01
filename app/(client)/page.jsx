import AboutUs from "@components/home_page_components/AboutUs";
import Hero from "@components/home_page_components/Hero";
import HomeThankYouPopup from "@components/home_page_components/HomeThankYouPopup";
import MediaGallery from "@components/home_page_components/MediaGallery";
import Milestones from "@components/home_page_components/Milestones";
import Operations from "@components/home_page_components/Operations";
import Partners from "@components/home_page_components/Partners";
import VisionMission from "@components/home_page_components/VisionMission";

export const metadata = {
  title: "Home",
};

const page = () => {
  return (
    <div className="overflow-x-hidden">
      <HomeThankYouPopup />
      <Hero />
      <Milestones />
      <AboutUs />
      <VisionMission />
      <Operations />
      <Partners />
      <MediaGallery />
      
    </div>
  );
};
export default page;
