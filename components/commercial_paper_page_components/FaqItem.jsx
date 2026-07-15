const FaqAnswer = ({ answer }) => {
  if (answer.type === "paragraphs") {
    return (
      <div className="space-y-4">
        {answer.content.map((paragraph) => (
          <p
            key={paragraph.slice(0, 48)}
            className="text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}
      </div>
    );
  }

  if (answer.type === "list") {
    return (
      <div className="space-y-4">
        {answer.content.map((paragraph) => (
          <p
            key={paragraph.slice(0, 48)}
            className="text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}
        <ul className="list-disc space-y-2 pl-6 text-base text-slate-700">
          {answer.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {answer.footer && (
          <p className="text-base leading-relaxed text-slate-700">
            {answer.footer}
          </p>
        )}
      </div>
    );
  }

  if (answer.type === "table") {
    return (
      <div className="space-y-4">
        {answer.content.map((paragraph) => (
          <p
            key={paragraph.slice(0, 48)}
            className="text-base leading-relaxed text-slate-700"
          >
            {paragraph}
          </p>
        ))}

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-white">
                {answer.table.headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 font-semibold text-[#0f3d2e]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {answer.table.rows.map((row) => (
                <tr
                  key={row.join("-")}
                  className="border-b border-slate-100 last:border-b-0"
                >
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3 text-slate-700">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {answer.footer && (
          <p className="text-base leading-relaxed text-slate-700">
            <strong>Important Note:</strong>{" "}
            {answer.footer.replace(/^Important Note:\s*/i, "")}
          </p>
        )}
      </div>
    );
  }

  return null;
};

const FaqItem = ({ id, question, answer }) => {
  return (
    <article className="space-y-1">
      <div className="flex items-center gap-4 rounded-full bg-primary w-full px-5 py-4 phone:gap-3 phone:px-4 phone:py-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full  text-3xl font-bold text-secondary phone:h-8 phone:w-8">
          Q
        </span>
        <h2 className="text-left text-base font-bold leading-snug text-white phone:text-sm">
          {id}. {question}
        </h2>
      </div>

      <div className="rounded-2xl bg-[#f3f3f3] px-6 py-6 phone:px-4 phone:py-5">
        <div className="flex gap-4 align-top">
          <span className="text-3xl font-bold leading-none text-secondary">
            A
          </span>
          <div className="min-w-0 flex-1 pt-1">
            <FaqAnswer answer={answer} />
          </div>
        </div>
      </div>
    </article>
  );
};

export default FaqItem;
