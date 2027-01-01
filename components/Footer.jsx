"use client";
import Link from "next/link";
import { assets } from "@assets/assets";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { emailRegex } from "@utils";
import toast from "react-hot-toast";
import axios from "axios";
const UK_SITE_URL =
  process.env.NEXT_PUBLIC_UK_SITE_URL || "https://www.cardinaltorch.co.uk";

const Footer = () => {
  const pathname = usePathname();
  const [home, setHome] = useState(true);

  const contactEmail = "info@cardinaltorch.com";
  const contactAddress =
    "19b, Sinari Daranijo, Victoria Island, Lagos, Nigeria.";
  const contactPhone = {
    label: "+234-904-024-4446",
    href: "tel:+2349040244446",
  };

  useEffect(() => {
    if (pathname == "/") {
      return setHome(true);
    }
    setHome(false);
  });

  const subscribe = async (e) => {
    e.preventDefault();
    e.target.disabled = true;

    const email = document.getElementById(
      "subsriber-footer-email-input-field"
    ).value;

    if (!email || !emailRegex.test(email)) {
      e.target.disabled = false;
      return toast.error("Enter a valid email adddress", {
        id: "subscriber-invalid-email-error",
      });
    }

    const loadingToast = toast.loading("Subscribing...", {
      id: "subscribing-to-news-letter-process",
    });

    try {
      const response = await axios.post("/api/subscribe", { email });
      document.getElementById("subsriber-footer-email-input-field").value = "";
      toast.dismiss(loadingToast);
      toast.success(response.data.message, {
        id: "newsletter-subscription-successfull",
      });
    } catch (error) {
      toast.dismiss(loadingToast);
      if (error.response.data.message) {
        return toast.error(error.response.data.message, {
          id: "newsletter-subscription-error",
        });
      }
      return toast.error("Error connecting to server", {
        id: "newsletter-subscription-error",
      });
    } finally {
      e.target.disabled = false;
    }
  };
  return (
    <div
      className={`${
        home && "bg-gray-50"
      } flex flex-col items-center w-full font-light`}
    >
      <footer className="flex flex-col bg-[#4f8c66] px-[10vw] phone:px-[7vw] pb-10 pt-14 text-white gap-10 w-full items-center z-0 text-sm">
        <div className="w-[60%] tab-s:w-[80%] phone:w-full text-center phone:text-left">
          <h2 className="text-3xl tab-s:text-2xl font-medium ">
            Subscribe to our newsletter
          </h2>
          <p className="mt-1">
            Be the first to know about our current deals and market trends,
            subscribe to stay updated
          </p>

          <div className="flex mt-5 w-full flex-col bg-white phone:flex-col sm:flex-row">
            <input
              type="email"
              name="email"
              required
              id="subsriber-footer-email-input-field"
              placeholder="Enter email here"
              className="p-3 w-full text-black outline-none rounded-none"
            />
            <button
              onClick={subscribe}
              className="bg-gray-900 px-5 py-3 disabled:bg-gray-100 disabled:text-[#9ea5b0] duration-75"
            >
              Subscribe
            </button>
          </div>
        </div>
        <div
          id="footer-content"
          className="w-[100%] grid grid-cols-[1fr_1fr_1fr_1.5fr] gap-[80px] tab-m:grid-cols-2 tab-s:flex tab-s:flex-col tab-s:gap-[35px] "
        >
          <div
            id="footer-content-1"
            className="flex flex-col items-start gap-[20px]"
          >
            <h2 className="text-white font-extralight">COMPANY</h2>
            <ul className="flex flex-col gap-2">
              <Link href="/" className="cursor-pointer hover:underline">
                Home
              </Link>
              <Link href="/about-us" className="cursor-pointer hover:underline">
                About Us
              </Link>
              <Link href="/services" className="cursor-pointer hover:underline">
                Services
              </Link>
              <Link
                href="/about-us/gallery"
                className="cursor-pointer hover:underline"
              >
                Our Gallery
              </Link>
              <a
                href={UK_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline"
              >
                Cardinal Torch Company UK Limited
              </a>
            </ul>
          </div>

          <div
            id="footer-content-2"
            className="flex flex-col items-start gap-[20px]"
          >
            <h2 className="text-white font-extralight">FOLLOW US</h2>
            <ul className="flex flex-col gap-2">
              <Link
                href="https://www.instagram.com/cardinaltorch?igsh=a2VhYzg4anpwd2Vo"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline flex items-center gap-2"
              >
                <Image
                  src={assets.instagram_icon}
                  alt="Instagram"
                  className="w-5"
                />
                <p>Instagram</p>
              </Link>

              <Link
                href="https://x.com/cardinaltorch_?s=21&t=Y3OtPTNTjfprSu9U1vM83A"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline flex items-center gap-2"
              >
                <Image
                  src={assets.twitter_icon}
                  alt="Twitter"
                  className="w-5"
                />
                <p>Twitter</p>
              </Link>
              <Link
                href="https://linkedin.com/in/cardinal-torch-company-limited-2bb358249"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline flex items-center gap-2"
              >
                <Image
                  src={assets.linkedin_icon}
                  alt="LinkedIn"
                  className="w-5"
                />
                <p>LinkedIn</p>
              </Link>
            </ul>
          </div>

          <div
            id="footer-content-3"
            className="flex flex-col items-start gap-[20px]"
          >
            <h2 className="text-white font-extralight">SUPPORT</h2>
            <ul className="flex flex-col gap-2">
              <li>Need any help?</li>
              <Link
                href={`mailto:${contactEmail}`}
                className="hover:underline cursor-pointer"
              >
                {contactEmail}
              </Link>
            </ul>
          </div>

          <div
            id="footer-content-4"
            className="flex flex-col items-start gap-5"
          >
            <h2 className="text-white font-extralight">GET IN TOUCH</h2>
            <ul className="flex flex-col gap-2">
              <Link
                href={contactPhone.href}
                className="hover:underline cursor-pointer"
              >
                {contactPhone.label}
              </Link>
              <li className=" ">{contactAddress}</li>
            </ul>
          </div>
        </div>
        <hr className=" w-full opacity-30" />
        <div className="flex justify-between items-center w-full text-gray-100 text-xs phone:flex-col-reverse phone:gap-5 mb-2">
          <p id="footer-copyright" className="tab-m:text-center">
            &copy; {new Date().getFullYear()} Cardinal Torch Company Limited -
            All Right Reserved.
          </p>

          <div className="flex items-center gap-5 ">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Footer;
