"use client";

import Link from "next/link";
import CommercialPaperFaqHeader from "./CommercialPaperFaqHeader";
import FaqItem from "./FaqItem";
import {
  commercialPaperFaqIntro,
  commercialPaperFaqs,
} from "./commercialPaperFaqData";

const CommercialPaperFaq = () => {
  return (
    <div className="bg-white">
      <CommercialPaperFaqHeader />

      <section className="mx-auto max-w-4xl px-6 py-12 phone:px-4 phone:py-10">
        <p className="text-left text-justify text-base leading-relaxed text-slate-600 phone:text-left">
          {commercialPaperFaqIntro}
        </p>

        <div className="mt-12 space-y-8 phone:mt-10 phone:space-y-6 text-justify">
          {commercialPaperFaqs.map((item) => (
            <FaqItem
              key={item.id}
              id={item.id}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 phone:mt-10">
          <Link
            href="/commercial-paper"
            className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
          >
            <i className="fi fi-rr-arrow-small-left" />
            Back to Commercial Paper
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CommercialPaperFaq;
