import MediaPage from "@components/blog_components/MediaPage";
import axios from "axios";

export const revalidate = 30;

export const metadata = {
  title: "Media",
  description:
    "Explore Cardinal Torch blogs, videos, and pictures in one media hub.",
  openGraph: {
    url: "https://www.cardinaltorch.com/blogs",
    type: "website",
    images: [
      {
        url: "https://www.cardinaltorch.com/opengraph-image.png?2d14161984ee4deb",
        width: 1200,
        height: 630,
      },
    ],
  },
  url: "https://www.cardinaltorch.com/blogs",
  alternates: {
    canonical: "/blogs",
  },
  type: "website",
};

const max = 12;
const fetchBlogs = async () => {
  try {
    const response = await axios.post(`${process.env.NEXTAUTH_URL}/api/blogs`, {
      page: 1,
      max: max,
      draft: false,
    });

    return response.data.data || [];
  } catch (error) {
    console.log("error");
    return [];
  }
};

const page = async () => {
  const blogs = await fetchBlogs();

  return <MediaPage blogs={blogs} />;
};

export default page;
