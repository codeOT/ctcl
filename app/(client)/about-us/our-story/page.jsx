import StoryHeader from "@components/our_story_page_components/StoryHeader";
import StoryIntro from "@components/our_story_page_components/StoryIntro";
import StoryTimeline from "@components/our_story_page_components/StoryTimeline";
import StoryLookingAhead from "@components/our_story_page_components/StoryLookingAhead";
import StoryCta from "@components/our_story_page_components/StoryCta";
import { storyHeadline } from "@components/our_story_page_components/ourStoryData";

export const metadata = {
  title: "Our Story",
  description: storyHeadline,
  alternates: {
    canonical: "/about-us/our-story",
  },
  openGraph: {
    url: "https://www.cardinaltorch.com/about-us/our-story",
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
      <StoryHeader />

      <div className="mx-auto max-w-7xl space-y-20 px-[5vw] py-16 phone:space-y-14 phone:py-10">
        <StoryIntro />
        <StoryTimeline />
        <StoryLookingAhead />
      </div>

      <div className="mx-auto max-w-7xl px-[5vw] pb-16 phone:pb-10">
        <StoryCta />
      </div>
    </div>
  );
};

export default page;
