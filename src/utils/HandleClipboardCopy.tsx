// const handleClipboardCopy = async (text: string) => {
//   try {
//     await navigator.clipboard.writeText(text);
//     alert(`Copied: ${text}`);
//   } catch (err) {
//     console.error("Failed to copy text", err);
//     alert("Unable to copy value");
//   }
// };

const handleClipboardCopy = async (text: string): Promise<Boolean> => {
  try {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported");
      return false;
    }

    await navigator.clipboard.writeText(text);
    // alert(`Copied: ${text}`);
    return true;
  } catch (err) {
    console.error("Failed to copy text", err);
    // alert("Unable to copy value");
    return false;
  }
};

export default handleClipboardCopy;
