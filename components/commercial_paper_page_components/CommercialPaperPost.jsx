import Image from "next/image";
import Link from "next/link";
import { assets } from "@assets/assets";
import {
  aboutCardinalTorch,
  articleImage,
  commercialPaperAnnouncement,
  commercialPaperHeadline,
  financialHighlights,
  financialHighlightsIntro,
  informationMemorandum,
  issuanceFootnote,
  issuanceOverview,
  postMeta,
  whyCardinalTorch,
  whyNow,
} from "./commercialPaperData";

const CommercialPaperPost = () => {
  return (
    <section className="pb-12 pt-24 phone:pt-20">
     
      <div className="flex h-full flex-col items-center gap-7 bg-slate-100 px-8 pb-10 pt-[120px] phone:px-5 phone:pt-[100px]">
        <h1 className="section-big-text w-[60%] text-center phone:w-full">
          {commercialPaperHeadline}
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-5 text-gray-500 phone:gap-4">
          <div className="flex items-center gap-3">
            <Image
              src={assets.logo_black}
              width={30}
              height={30}
              alt="Cardinal Torch"
              className="h-[30px] w-[30px] rounded-full object-contain phone:h-[26px] phone:w-[26px]"
            />
            <p className="whitespace-nowrap">{postMeta.author}</p>
          </div>

          {/* <div className="flex items-center gap-3">
            <i className="fi fi-sr-calendar-day" aria-hidden />
            <p className="whitespace-nowrap">{postMeta.publishedDate}</p>
          </div> */}

          <div className="flex items-center gap-3">
            <i className="fi fi-sr-folder-open" aria-hidden />
            <p className="whitespace-nowrap capitalize">{postMeta.category}</p>
          </div>
        </div>
      </div>

      <article className="blog-content mx-auto mt-8 w-[65%] phone:w-[90%]">
         <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={informationMemorandum.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-6 py-3 text-sm font-semibold !text-white no-underline transition hover:bg-primary"
                >
                  {informationMemorandum.downloadLabel}
                  <i className="fi fi-rr-download" aria-hidden />
                </a>
      
                
              </div>
        {commercialPaperAnnouncement.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-10 section-header text-primary">{aboutCardinalTorch.title}</h2>
        {aboutCardinalTorch.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 ">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-10 text-primary">{whyCardinalTorch.title}</h2>
        {whyCardinalTorch.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-10 text-primary">Financial Highlights</h2>
        <p className="mt-4">{financialHighlightsIntro}</p>
        <ul className="mt-4">
          {financialHighlights.map((item) => (
            <li key={item.label} className="mt-3">
              <strong>{item.label}:</strong> {item.detail}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Image
            src={articleImage.src}
            alt={articleImage.alt}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full rounded-lg border border-slate-200 bg-white object-contain p-4"
          />
          {articleImage.caption && (
            <p className="mt-4 text-center text-sm text-slate-500">
              {articleImage.caption}
            </p>
          )}
        </div>

        <h2 className="mt-10 text-primary">{whyNow.title}</h2>
        {whyNow.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-10 text-primary">Commercial Paper Issuance Overview</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
          {issuanceOverview.map((row, index) => (
            <div
              key={row.item}
              className={`grid grid-cols-[minmax(130px,34%)_1fr] gap-4 border-t border-slate-200 px-4 py-4 phone:grid-cols-1 phone:gap-1 ${
                index === 0 ? "border-t-0" : ""
              } ${index % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
            >
              <p className="font-semibold text-[#0f3d2e]">{row.item}</p>
              <p className="text-slate-700">{row.details}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-slate-600">{issuanceFootnote}</p>

        <h2 className="mt-10 text-primary">{informationMemorandum.title}</h2>
        {informationMemorandum.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4">
            {paragraph}
          </p>
        ))}

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={informationMemorandum.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-6 py-3 text-sm font-semibold !text-white no-underline transition hover:bg-primary"
          >
            {informationMemorandum.downloadLabel}
            <i className="fi fi-rr-download" aria-hidden />
          </a>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full border border-[#0f3d2e] px-6 py-3 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#0f3d2e] hover:text-white"
          >
            Contact Our Team
            <i className="fi fi-rr-arrow-small-right" aria-hidden />
          </Link>
        </div>

        <p className="mb-4 mt-10">Related Tags:</p>
        <div className="flex flex-wrap gap-4">
          {postMeta.tags.map((tag) => (
            <span
              key={tag}
              className="w-fit rounded-full bg-gray-100 px-5 py-3 text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
};

export default CommercialPaperPost;
