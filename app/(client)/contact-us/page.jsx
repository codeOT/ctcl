import ContactUsPage from "@components/contact_us_components/ContactUsPage";

export const metadata = {
  title: "Contact Us",
  description:
    "19B, Sinari Daranijo Street, Victoria Island, Lagos, Nigeria. Our hours. 9:00 AM – 5.00 PM Monday – Friday. Contact us. Phone: Email: info@cardinaltorch.com.",
  openGraph: {
    url: "https://www.cardinaltorch.com/contact-us",
    type: "website",
  },
  url: "https://www.cardinaltorch.com/contact-us",
  alternates: {
    canonical: "/contact-us",
  },
  type: "website",
};

const page = () => {
  return <ContactUsPage />;
};
export default page;
