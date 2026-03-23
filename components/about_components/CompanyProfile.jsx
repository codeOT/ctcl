"use client";
import { motion } from "framer-motion";

const CompanyProfile = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/CARDINAL TORCH COMPANY PROFILE 2026.pdf";
    link.download = "CARDINAL TORCH COMPANY PROFILE 2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-7 bg-gray-50">
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-gray-700 font-medium">Download our Company Profile</p>

        <motion.button
          onClick={handleDownload}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="font-semibold bg-primary hover:bg-secondary text-white px-6 py-2.5 rounded-lg transition-colors"
        >
          Download PDF
        </motion.button>
      </div>
    </section>
  );
};

export default CompanyProfile;