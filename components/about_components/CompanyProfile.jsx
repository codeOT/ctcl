"use client";
import { ArrowDownToLine, Download } from "lucide-react";
import { motion } from "framer-motion";

const CompanyProfile = () => {
  return (
    <section className="py-7 bg-gray-50">
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="">Download our Company Profile</p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          href="/Cardinal-Torch-Company-Limited-Company-Profile.pdf"
          download={true}
          className=" flex items-center gap-2 bg-primary hover:bg-secondary text-white  px-7 py-3 rounded-full cursor-pointer ">
          Download
          <ArrowDownToLine className="stroke-[1.5px] size-5" />
        </motion.a>
      </div>
    </section>
  );
};

export default CompanyProfile;
