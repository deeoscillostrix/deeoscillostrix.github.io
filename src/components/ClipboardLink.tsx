import { useState, type ReactNode } from "react";
import { handleClipboardCopy } from "../utils";
import { FaCheck } from "react-icons/fa";

const ClipboardLink = ({
  dataValue,
  children,
  isButton = false,
  className = "",
}: {
  dataValue: string;
  children: ReactNode;
  isButton?: boolean;
  className?: string;
}) => {
  const [copied, setCopied] = useState(false);

  const baseClasses = isButton
    ? "btn btn-outline btn-primary m-2"
    : "link cursor-pointer";

  const handleClick = async () => {
    const success = await handleClipboardCopy(dataValue);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Revert after 2 seconds
    }
  };

  return (
    <button
      type="button"
      className={`${baseClasses} ${className}`.trim()}
      // data-value={dataValue}
      // onClick={() => handleClipboardCopy(dataValue)}
      onClick={handleClick}
    >
      {/* {children} */}
      {copied ? (
        <>
          <span>Copied!</span>
          {/* <svg
            xmlns="http://www.w3.org/2000/svg"
            className="text-success h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg> */}
          <FaCheck />
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default ClipboardLink;
