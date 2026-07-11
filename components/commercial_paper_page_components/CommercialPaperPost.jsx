import Image from "next/image";
import Link from "next/link";
import {
  aboutCardinalTorch,
  articleImage,
  commercialPaperAnnouncement,
  financialHighlights,
  financialHighlightsIntro,
  informationMemorandum,
  issuanceFootnote,
  issuanceOverview,
  postMeta,
  whyCardinalTorch,
  whyNow,
} from "./commercialPaperData";

const SectionTitle = ({ title, className = "mt-12" }) => (
  <div className={className}>
    <h2 className="section-header text-[#0f3d2e]">{title}</h2>
    <div className="mt-4 h-1 w-16 bg-secondary" />
  </div>
);

const CommercialPaperPost = () => {
  return (
    <section className="pb-12">
      <article className="mx-auto w-[65%] px-4 py-12 phone:w-[90%]">
        <div className="flex flex-wrap gap-4">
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
          <p
            key={paragraph.slice(0, 40)}
            className="mt-4 text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}

        <SectionTitle title={aboutCardinalTorch.title} />
        {aboutCardinalTorch.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="mt-4 text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}

        <SectionTitle title={whyCardinalTorch.title} />
        {whyCardinalTorch.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="mt-4 text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}

        <SectionTitle title="Financial Highlights" />
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          {financialHighlightsIntro}
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-700">
          {financialHighlights.map((item) => (
            <li key={item.label}>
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

        <SectionTitle title={whyNow.title} />
        {whyNow.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="mt-4 text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}

        <SectionTitle title="Commercial Paper Issuance Overview" />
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
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {issuanceFootnote}
        </p>

        <SectionTitle title={informationMemorandum.title} />
        {informationMemorandum.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="mt-4 text-base leading-relaxed text-slate-700"
          >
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

        <p className="mb-4 mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Related Tags:
        </p>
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
