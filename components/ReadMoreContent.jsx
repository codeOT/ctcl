"use client";

import { useState } from "react";

const ReadMoreContent = ({
  paragraphs,
  previewCount = 1,
  className = "",
  paragraphClassName = "text-sm leading-7 text-slate-600 phone:leading-6",
  buttonClassName = "mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary transition hover:opacity-80",
  light = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  if (!paragraphs?.length) return null;

  const hasMore =
    paragraphs.length > previewCount ||
    (paragraphs.length === 1 && paragraphs[0].length > 280);

  const visibleParagraphs = expanded
    ? paragraphs
    : paragraphs.slice(0, previewCount);

  const buttonStyles = light
    ? "mt-4 inline-flex items-center gap-1 text-sm font-bold text-secondary transition hover:opacity-80"
    : buttonClassName;

  return (
    <div className={className}>
      <div className="space-y-4">
        {visibleParagraphs.map((paragraph, index) => (
          <p
            key={paragraph.slice(0, 48)}
            className={`${paragraphClassName} ${
              !expanded && paragraphs.length === 1 && index === 0
                ? "line-clamp-4"
                : ""
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className={buttonStyles}
          aria-expanded={expanded}
        >
          {expanded ? "Read less" : "Read more"}
          <i
            className={`fi ${
              expanded ? "fi-rr-angle-small-up" : "fi-rr-angle-small-down"
            }`}
            aria-hidden
          />
        </button>
      )}
    </div>
  );
};

export default ReadMoreContent;
