import { useEffect, type ReactNode } from "react";

export interface LightboxImage {
  src: string;
  alt: string;
  artist?: string;
  artistUrl?: string;
  footer?: ReactNode;
  photographer?: string;
}

const ImageLightbox = ({
  image,
  onClose,
}: {
  image: LightboxImage | null;
  onClose: () => void;
  isFursuitPhoto?: boolean;
}) => {
  const isOpen = Boolean(image);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      }
    };

    // Capture phase runs before window bubble listeners like MyModal's Escape handler
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal z-50 ${isOpen ? "modal-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={image?.alt ?? "Image preview"}
    >
      <div className="modal-box bg-base-100 relative max-w-5xl p-4 text-center">
        {/* <button
          type="button"
          aria-label="Close image preview"
          className="btn btn-sm btn-circle btn-ghost btn-modal absolute top-2 right-2"
          onClick={onClose}
        >
          ✕
        </button> */}

        {image && (
          <>
            <img
              src={image.src}
              alt={image.alt}
              className="mx-auto max-h-[70dvh] w-auto rounded-lg object-contain"
            />

            <div className="mt-3 text-base">
              <p className="font-medium">{image.alt}</p>

              {image.artist && (
                <p>
                  Artwork by{" "}
                  <a
                    href={image.artistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-secondary duration-150 ease-in-out"
                  >
                    {image.artist}
                  </a>
                </p>
              )}

              {image.footer}
            </div>

            <button
              type="button"
              aria-label="Close image preview"
              className="btn btn-sm btn-primary btn-outline py-2!"
              onClick={onClose}
            >
              Close
            </button>
          </>
        )}
      </div>

      {/* <div className="modal-backdrop" onClick={onClose} /> */}
    </div>
  );
};

export default ImageLightbox;
