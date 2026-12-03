import React, { useState, type ReactNode } from "react";
import { ImageLightbox, MyModal } from ".";
import { artists, author } from "../data";
import type { LightboxImage } from "./ImageLightbox";

interface ArtItem {
  src: string;
  alt: string;
  artist: string;
  artistUrl: string;
}

interface FursuitItem {
  src: string;
  alt: string;
  caption?: string | ReactNode;
  showCaption?: boolean;
}

const FANTASY_ART: ArtItem[] = [
  {
    src: "/images/snowtrap-vs-octogeddon.webp",
    alt: "SnowTrap vs. Octogeddon",
    artist: artists.orlandofox.handle,
    artistUrl: artists.orlandofox.website,
  },
  {
    src: "/images/oscii-morizora.webp",
    alt: "Oscillo & SnowTrap in Morizora",
    artist: artists.kareru.handle,
    artistUrl: artists.kareru.bluesky,
  },
  {
    src: "/images/snowtrap-yattamengachi.webp",
    alt: "SnowTrap & No Holds Bard!!!",
    artist: artists.cheekysonas.handle,
    artistUrl: artists.cheekysonas.website,
  },
  {
    src: "/images/oscii-halloween2024.webp",
    alt: "Halloween 2024 with Oscillo, SnowTrap and Milo",
    artist: artists.kareru.handle,
    artistUrl: artists.kareru.bluesky,
  },
  {
    src: "/images/oscii-lucy-gift-2025.webp",
    alt: "Gift for Lucy 2025",
    artist: artists.cyannocti.handle,
    artistUrl: artists.cyannocti.instagram,
  },
  {
    src: "/images/oscii-cafe.webp",
    alt: "Enjoying the Quiet at the Café",
    artist: artists.rencielart.handle,
    artistUrl: artists.rencielart.website,
  },
];

const APOCALYPSE_ART: ArtItem[] = [
  {
    src: "/images/oscii-apocalypse-2021.webp",
    alt: "Oscillo in Post-Apocalypse 2021",
    artist: artists.orcaowlart.handle,
    artistUrl: artists.orcaowlart.website,
  },
  {
    src: "/images/oscii-playground.webp",
    alt: "Reminiscing at An Old Playground",
    artist: artists.radishkek.handle,
    artistUrl: artists.radishkek.instagram,
  },
  {
    src: "/images/oscii-night-apocalypse.webp",
    alt: "Navigating through A Hellish Apocalyptic Night",
    artist: artists.orcaowlart.handle,
    artistUrl: artists.orcaowlart.website,
  },
  {
    src: "/images/oscii-library.webp",
    alt: "Oscillo at Library Ruins",
    artist: artists.aishasoup.handle,
    artistUrl: artists.aishasoup.website,
  },
];

const ALL_ART: ArtItem[] = [
  ...FANTASY_ART.slice(0, 2),
  APOCALYPSE_ART[0],
  ...FANTASY_ART.slice(2, 5),
  ...APOCALYPSE_ART.slice(1),
];

const FURSUIT_PHOTOS: FursuitItem[] = [
  {
    src: "/images/fursuit/image (14).webp",
    alt: "Just unboxed! Commissioned Deleon Fursuits in Dec 2022, arrived Jul 2023. ^v^",
    showCaption: true,
  },
  {
    src: "/images/fursuit/SAM01104.webp",
    alt: "Just a fan of the Rowlet line. ^v^",
  },
  {
    src: "/images/fursuit/IMG_6353.webp",
    alt: "This was during my first time fursuiting in public.. it was hot, but I loved it! ^v^",
  },
  {
    src: "/images/fursuit/001453170029.webp",
    alt: "Fullsuit in complete display!",
  },
  {
    src: "/images/fursuit/20240707_172652544_iOS.webp",
    alt: "Hoot hoot! You got mail! 📨",
  },
  {
    src: "/images/fursuit/DSC06109.webp",
    alt: "Just smile and wave! ^v^",
  },
  {
    src: "/images/fursuit/IMG_0234.webp",
    alt: "In full outfit!",
  },
  {
    src: "/images/fursuit/IMG_0850.webp",
    alt: "What can I say, I lean on the wall a lot for photos.. 😂",
  },
  {
    src: "/images/fursuit/IMG_0760.webp",
    alt: "Merry Christmas! 🎄",
  },
  {
    src: "/images/fursuit/IMG_2550.webp",
    alt: "Welcome to Mekdi, may I take your order?",
  },
  {
    src: "/images/fursuit/_MAY1722.webp",
    alt: "Hi there! In LIFC 2025, I now have a mailman bag! ^v^",
  },
  {
    src: "/images/fursuit/DSC06435.webp",
    alt: "Having fun at Chingay 2026! L to R: Kerac, Faye, Wulfric, Decro, Oscillo, Kuvon, Ares, Dusty",
  },
  {
    src: "/images/fursuit/DSC02920.webp",
    alt: "Just another standing candid shot. ^v^",
  },
  {
    src: "/images/fursuit/DSC02945.webp",
    alt: "Seeing double?",
  },
  {
    src: "/images/fursuit/ORA07623.webp",
    alt: "I would have put on my mortar board, but it's too small for this hoot's head. 😅",
  },
  {
    src: "/images/fursuit/HM3A2pNawAAarhC.webp",
    alt: "Didn't slip, I flew! 🤣 🦝: Ares, 🐑: Oreolis",
  },
  {
    src: "/images/fursuit/photo_2026-09-19 03.11.43.webp",
    alt: "Time to take off! ^v^",
  },
];

const FursuitCredits = () => {
  const makerCredits = [
    {
      text: "Fursuit created by",
      link: artists.deleon.website,
      linkDisplay: artists.deleon.handle,
      logo: "/images/logo-deleon.webp",
    },
    {
      text: "Fursuit beanie created by",
      link: artists.kitsuneshrine.website,
      linkDisplay: artists.kitsuneshrine.handle,
      logo: "/images/logo-kitsuneshrine.webp",
    },
    {
      text: "Fursuit kigurumi created by",
      link: artists.nekobit.bluesky,
      linkDisplay: artists.nekobit.handle,
      logo: "/images/logo-nekobit.webp",
    },
  ];

  return (
    <>
      <ul className="my-4">
        {makerCredits.map((credit) => (
          <li className="text-sm" key={credit.linkDisplay}>
            {credit.logo && (
              <div className="mt-4">
                <img
                  src={credit.logo}
                  alt={credit.linkDisplay}
                  className="inline-block w-36 rounded-full"
                />
              </div>
            )}
            {`${credit.text} `}
            <a
              href={credit.link}
              className="text-primary hover:text-secondary duration-150 ease-in-out"
              target="_blank"
              rel="noopener noreferrer"
            >
              {credit.linkDisplay}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};

const ArtGrid = ({
  images,
  captionClassName = "",
}: {
  images: ArtItem[];
  captionClassName?: string;
}) => {
  const [selectedImage, setSelectedImage] = useState<LightboxImage | null>(
    null,
  );

  return (
    <>
      {/* <p>Click on an image to view it in a new tab.</p> */}

      <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
        {images.map((image) => (
          <div key={image.src} className={`galleryDisplay ${captionClassName}`}>
            <div className="imgContainer">
              {/* <a href={image.src} target="_blank" rel="noopener noreferrer">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-auto w-full transform cursor-pointer object-contain transition-transform ease-in-out hover:scale-105"
              />
            </a> */}
              <button
                type="button"
                onClick={() => setSelectedImage(image)}
                className="block w-full cursor-pointer border-0 bg-transparent p-0"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full transform object-contain transition-transform ease-in-out hover:h-auto hover:scale-105"
                />
              </button>
            </div>
            {/* Artwork by{" "}
            <a href={image.artistUrl} target="_blank" rel="noopener noreferrer">
              {image.artist}
            </a> */}
          </div>
        ))}
      </div>

      <ImageLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
};

const FursuitGrid = () => {
  const [selectedImage, setSelectedImage] = useState<LightboxImage | null>(
    null,
  );

  return (
    <>
      {/* <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"> */}
      <div className="3xl:columns-4 columns-1 sm:columns-xs md:columns-2xs md:gap-4 xl:columns-3xs">
        <div className="text-center">
          <FursuitCredits />
        </div>
        {FURSUIT_PHOTOS.map((image) => (
          <div key={image.src} className="galleryDisplay">
            <div className="imgContainer">
              <button
                type="button"
                onClick={() => setSelectedImage(image)}
                className="block w-full cursor-pointer border-0 bg-transparent p-0"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full transform object-contain transition-transform ease-in-out hover:h-auto hover:scale-105"
                />
              </button>
            </div>
            {image.showCaption && <span className="text-sm">{image.alt}</span>}
          </div>
        ))}
      </div>

      <div>
        <a
          href={author.socials.furtrack}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-accent btn-outline m-2 transition-all ease-in-out hover:scale-110"
        >
          More photos on FurTrack!
        </a>
      </div>

      <ImageLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
};

export const ArtGallery = () => (
  <MyModal
    modalId="modal_artGallery"
    title="Art Gallery"
    btnStyle="btn-secondary"
    modalSize="large"
  >
    <ArtGrid images={ALL_ART} />
  </MyModal>
);

export const FursuitGallery = () => (
  <MyModal
    modalId="modal_fursuitGallery"
    title="Fursuit Gallery"
    btnStyle="btn-secondary"
    modalSize="large"
  >
    <FursuitGrid />
  </MyModal>
);

const Gallery = () => {
  const tabGroupName = "tabs-gallery";
  const panelClass =
    "tab-content bg-base-100 border-base-300 text-primary h-[75dvh] overflow-y-auto p-4";
  const tabs = [
    {
      label: "Fantasy",
      defaultChecked: true,
      content: <ArtGrid images={FANTASY_ART} captionClassName="text-sm" />,
    },
    {
      label: "Apocalypse Series",
      content: <ArtGrid images={APOCALYPSE_ART} captionClassName="text-sm" />,
    },
    {
      label: "Fursuit Gallery",
      content: <FursuitGrid />,
    },
  ];

  return (
    <>
      <MyModal
        modalId="modal_gallery"
        title="Gallery"
        btnStyle="btn-secondary"
        modalSize="full"
      >
        <div className="tabs tabs-box bg-amber-50">
          {tabs.map((tab) => (
            <React.Fragment key={tab.label}>
              <input
                type="radio"
                name={tabGroupName}
                className="tab text-primary me-1 shadow-md"
                aria-label={tab.label}
                defaultChecked={tab.defaultChecked}
              />
              <div className={panelClass}>{tab.content}</div>
            </React.Fragment>
          ))}
        </div>
      </MyModal>
    </>
  );
};

export default Gallery;
