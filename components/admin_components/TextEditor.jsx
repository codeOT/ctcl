import { useEffect, useRef } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";

const TextEditor = ({
  sendData,
  initialValue = "",
  placeholder = "Write content here...",
  className = "",
}) => {
  const theme = "snow";

  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike", "image"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ size: ["small", false, "large", "huge"] }],
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ color: [] }, { background: [] }],

      ["clean"],
    ],
  };

  const { quill, quillRef } = useQuill({ theme, modules, placeholder });
  const lastValueRef = useRef(null);

  useEffect(() => {
    if (!quill) return;

    if (initialValue && initialValue !== lastValueRef.current) {
      quill.clipboard.dangerouslyPasteHTML(initialValue);
      lastValueRef.current = initialValue;
    }

    const handleTextChange = () => {
      const html = quill.root.innerHTML;
      sendData(html);
      lastValueRef.current = html;
    };

    quill.on("text-change", handleTextChange);

    return () => {
      quill.off("text-change", handleTextChange);
    };
  }, [quill, initialValue, sendData]);

  return <div ref={quillRef} className={className || "h-full"} />;
};
export default TextEditor;
