import type { ReactNode } from "react";
import React from "react";
import { MyModal } from ".";
import { artists } from "../data";

interface CharacterDetail {
  name: string;
  content: string | ReactNode;
}

interface AlmanacEntry {
  id: string;
  modalId: string;
  modalButtonClassnames?: string;
  title: string;
  image: { src: string; alt: string };
  theme: { detailText: string; summaryText: string };
  details: CharacterDetail[];
  summary: ReactNode;
  paragraphs: ReactNode[];
  externalLinks?: { label: string; href: string }[];
  extras?: ReactNode[];
  hidden?: boolean;
}

interface ArtistCredit {
  handle: string;
  socialLink?: string;
}

const CharacterSheet = ({
  src,
  name,
  imgArtist,
}: {
  src: string;
  name: string;
  imgArtist: ArtistCredit;
}) => (
  <>
    <img src={src} alt={`${name} Character Page`} className="almanacCoverImg" />
    <p className="my-0">
      Character sheet by{" "}
      <a
        href={imgArtist.socialLink}
        className="text-primary hover:text-secondary duration-150 ease-in-out"
        target="_blank"
        rel="noopener noreferrer"
      >
        {imgArtist.handle}
      </a>
    </p>
  </>
);

const ALMANAC_ENTRIES: AlmanacEntry[] = [
  {
    id: "oscillo",
    modalId: "modal-abtOscillo",
    modalButtonClassnames: ["border-oscii03", "text-oscii04", "bg-oscii02/20"]
      .map((cn) => `hover:${cn}`)
      .join(" "),
    title: "About Oscillo 🦉",
    image: {
      src: "/images/owl comm_stroke.webp",
      alt: "Oscillo",
    },
    theme: {
      // detailText: "text-emerald-700",
      // summaryText: "text-amber-700",
      detailText: "text-oscii04",
      summaryText: "text-oscii06",
    },
    details: [
      { name: "Name", content: "Oscillo Strix" },
      { name: "Gender", content: "male" },
      { name: "Pronouns", content: "he/him" },
      { name: "Species", content: "Stilt Owl" },
      { name: "Current Residence", content: "Suburbia, Neighborville" },
      {
        name: "Likes",
        content:
          "Unorthodox teaching methods, hoodies, deep but clean jokes, Chinese tea (esp. Oolong)",
      },
    ],
    summary: (
      <>
        Your average, not-so-old, not-so-wise, and inexperienced owl. While
        usually reserved, he has a keen interest in education and loves being a
        teacher figure. Definitely not *that* Grass-type Pokémon, if you happen
        to assume any resemblance. His favorite color isn't green either, mind
        you.
      </>
    ),
    paragraphs: [
      <span className="italic">
        "The stilt-owls (Grallistrix) is an extinct genus of true owls which
        contains four species, all of which lived on the Hawaiian Islands." -
        Wikipedia
      </span>,
      <>
        "How the heck did this one hatch out of nowhere then?", you may ask.
        Also how do stilt owls act? The sheer number of questions you can think
        of really accentuate the long-standing conundrum behind how Oscillo
        initially hatched into existence. "I wish I knew," he postulates. "But I
        really do hope to find out some day. For now, I'm just winging it till
        then!"
      </>,
      <>
        As an oddball amongst the others while growing up, making friends was
        tough for Oscillo. This, along with his upbringing has mostly shaped him
        to prefer to not be in the limelight in several situations. Given that
        he's naturally an introvert, however, it more or less worked out in his
        favor. "I also do end up learning to observe from a distance a lot, and
        it does pay off to be eventually heard in the end!"
      </>,
      <>
        His go-to pastime activities include sudoku puzzles, casual video games,
        web dev, and seeking out relics of his childhood nostalgia. As an
        aspiring educator, he's also passionate about education and learning. He
        strives to give his all to ensure the next generations are better than
        he is. "Being on top isn't something that would satisfy me in the long
        run. What does is seeing those lives I touch achieve more than I did. I
        think that's what I hope my teachers I was blessed to have had felt when
        they taught me."
      </>,
    ],
    extras: [
      // <>
      //   <img
      //     src="/images/charimg-oscii.webp"
      //     alt="Oscillo Character Page"
      //     className="almanacCoverImg"
      //   />
      //   <p className="my-0">
      //     Character sheet by{" "}
      //     <a
      //       href={artists.teevz.vgen}
      //       className="text-primary hover:text-secondary duration-150 ease-in-out"
      //       target="_blank"
      //       rel="noopener noreferrer"
      //     >
      //       {artists.teevz.handle}
      //     </a>
      //   </p>
      // </>,
      <CharacterSheet
        src="/images/charimg-oscii.webp"
        name="Oscillo"
        imgArtist={{
          handle: artists.teevz.handle,
          socialLink: artists.teevz.vgen,
        }}
      />,
    ],
  },
  {
    id: "snowtrap",
    modalId: "modal-abtSnowtrap",
    modalButtonClassnames: [
      "border-snowtrap03",
      "text-snowtrap07",
      "bg-snowtrap01/20",
    ]
      .map((cn) => `hover:${cn}`)
      .join(" "),
    title: "About SnowTrap ❄️",
    image: {
      src: "/images/snowtrap_stroke.webp",
      alt: "SnowTrap",
    },
    theme: {
      // detailText: "text-blue-500",
      // summaryText: "text-blue-900",
      detailText: "text-snowtrap03",
      summaryText: "text-snowtrap07",
    },
    details: [
      { name: "Name", content: "SnowTrap" },
      { name: "Pronouns", content: "he/him" },
      { name: "Species", content: "Snow Pea" },
      { name: "Damage", content: "normal, slows zombies" },
      { name: "Current Residence", content: "Suburbia, Neighborville" },
      {
        name: "Likes",
        content: `The fridge, orange-colored things, Chinese tea, "NO HOLDS BARD!!!"`,
      },
    ],
    summary: (
      <>
        Shoots frozen peas that damage and slow the enemy. Capable of walking
        around, rarely seen without his signature snow hat. Not a Bellsprout,
        and most certainly NOT A PET.
      </>
    ),
    paragraphs: [
      <>
        SnowTrap was adopted from Crazetopher David Blazing III's lawn by
        Oscillo Strix in May 2009. He suddenly gained mobility in May 2013
        overnight - to this day, nobody (not even SnowTrap himself) knows how he
        managed to uproot himself and gain this ability.
      </>,
      <>
        Like other fellow plants of his species, he hates puns related to the
        cold - "stay frosty", "chill out", you name it. He just requires
        generous amounts of sunlight, high-fiber CO<sub>2</sub> and lots of
        water to sustain himself in your average non-snowy climate. Luckily for
        him, most regard him as cute for a bizarrely sentient species of flora.
        "I'm perfectly okay with that," he assures. As for his fellow junior
        plants, they regard him as a dependable and kind big brother figure to
        them.
      </>,
      <>
        Currently, he remains close with his adopter, tending to the house
        garden often and accompanying each other in many, many adventures. When
        asked about his relationship with the odd owl, he just shrugged and
        said, "I'm just besties with him. Nothing more, nothing less."
      </>,
      <>
        Interestingly for a plant belonging to the Winter-mint family, he loves
        the color orange, hence his snow hat themed after an orange lolly. There
        exist rumors pointing to him having a possible connection to the plant
        renegade hero known as "The Tangerine Mist".
      </>,
    ],
    externalLinks: [
      {
        label: "PvZ-style Almanac Entry",
        href: "https://deeoscillostrix.github.io/snowtrap",
      },
    ],
    extras: [
      <CharacterSheet
        src="/images/charimg-snowtrap.webp"
        name="SnowTrap"
        imgArtist={{
          handle: artists.orlandofox.handle,
          socialLink: artists.orlandofox.website,
        }}
      />,
    ],
  },
  {
    id: "milo",
    modalId: "modal_abtMilo",
    modalButtonClassnames: ["border-milo05", "text-milo02", "bg-milo01/20"]
      .map((cn) => `hover:${cn}`)
      .join(" "),
    title: "About Milo 🔥",
    image: {
      src: "/images/milo.webp",
      alt: "Milo",
    },
    theme: {
      // detailText: "text-red-500",
      // summaryText: "text-red-900",
      detailText: "text-milo07",
      summaryText: "text-milo02",
    },
    details: [
      { name: "Name", content: "Milo" },
      { name: "Pronouns", content: "she/her" },
      { name: "Species", content: "Fire Pea" },
      { name: "Damage", content: "normal, can cause burns at will" },
      { name: "Current Residence", content: "Suburbia, Neighborville" },
      {
        name: "Likes",
        content: `CHOCOLATE. Skateboards, too, apparently.`,
      },
    ],
    summary: (
      <>
        Shoots flaming peas and has impeccable control over fire and of what she
        intends to heat up or burn, or not. Contrary to what some may think,
        dousing her with water or fire extinguishers do not kill or immobilize
        her - it only puts out her fire temporarily. Also immune to caffeine
        effects, apparently.
      </>
    ),
    paragraphs: [
      <>
        Milo first met Oscillo and SnowTrap when they found her enjoying a cup
        of hot chocolate that she made herself - from what was available in the
        kitchen. It was not until the three befriended each other when they
        realized that this sweetheart really, really loves anything chocolate..
        she's mild-tempered and gentle, but we prefer not to find out how to
        cross the line to cross her. Best to keep away your chocolate treats
        while you can.
      </>,
      <>
        It remains unclear when Milo was grown in Crazy Dave's lawn and up until
        she uprooted itself mysteriously like how SnowTrap did (this was found
        to be true upon consulting Crazy Dave); SnowTrap has no recollection of
        meeting her before prior to their first encounter. Regardless, they have
        since formed a strong sibling-like relationship, despite having opposing
        natural elements between each other. Between the two, SnowTrap often
        acts as the older brother to her.
      </>,
      <>
        Like all fire peashooters, Milo started off as being a normal
        peashooter. However, she has an inner vitality that causes her to
        combust into her current form. As such, any acts of extinguishing her
        fire does not kill her, and her having that inner vitality means she
        would simply blaze herself back into her normal form in a moment's time.
        "It used to be fun watching them get terrified once they realize they
        can't kill me simply with water or fire extinguishers," she says. "Now
        it's more of an unwelcome nuisance to me. My hair sure doesn't
        appreciate that!"
      </>,
      <>
        Speaking of her flaming hair, she has amazing fire control. Despite
        being unable to manifest blue fire willingly (only happens when she's
        unwell), she is able to burn anyone she chooses to or not, as well as
        being a lethal flamethrower if she chooses to do so. Her hair, being
        made up of flames on her head is skillfully groomed to her liking. She
        was not always this good with flame control, though. During her time
        learning to acquire the skill, she very frequently started insipid
        flames on various objects around her. However, that also led her to be
        very quick and resourceful to settle such incidents. "Thankfully, I have
        never burned anyone by accident before.. but if I had five bucks for
        each time I had to quickly douse small fires I accidentally caused on
        other objects, I'd have enough to buy me a mansion to keep SO MUCH
        CHOCOLATE for myself."
      </>,
    ],
  },
  {
    id: "haruomi",
    modalId: "modal_abtHaruomi",
    title: "About Haruomi 🪶",
    image: {
      src: "",
      alt: "Haruomi",
    },
    theme: {
      detailText: "text-haruomi03",
      summaryText: "text-haruomi05",
    },
    details: [
      { name: "Name", content: <>Haruomi (暖臣: a warm-hearted servant)</> },
      { name: "Pronouns", content: "he/him" },
      { name: "Species", content: "Decidueye (Hisuian form)" },
      { name: "Nature", content: "Bashful" },
      { name: "Type", content: "Grass/Ghost" },
      { name: "Ability", content: "Long Reach" },
      // {name: "Effort Values (EVs)", content: "HP +56, Atk +100, Def +100, Spe +252",},
      // { name: "Moves", content: "Triple Arrows, Destiny Bond, Trailblaze, Brave Bird" },
      { name: "Current Residence", content: "Suburbia, Neighborville" },
      {
        name: "Likes",
        content: `Tropical weather, anything calming.`,
      },
    ],
    summary: (
      <>
        Haruomi's body stature shares more similarities with the regular
        Decidueye than Hisuian, hence less tolerant of the cold. However, he's
        able to move much faster in combat. A prime example of how a Decidueye
        did not manage to adapt to the harsh weather conditions in ancient
        Hisui, despite spending a significant time in the area prior to the
        final evolution.
      </>
    ),
    paragraphs: [
      <>
        Haruomi is SnowTrap's Pokémon companion from when he got warped into
        Hisui (and then back again). From the looks of it, he very likely felt
        out of place there, and perhaps still feels the same in the modern day
        in yet a different setting. However, following SnowTrap around as a
        partner Pokémon gives him hope for the future.
      </>,
    ],
    hidden: true,
  },
];

const Almanac = () => {
  return (
    <div className="lg:mx-8">
      <p>Almanac: Read more about my characters here - lore and shtuff!</p>

      {ALMANAC_ENTRIES.filter((entry) => !entry.hidden).map((entry) => (
        <AlmanacEntryModal key={entry.id} entry={entry}></AlmanacEntryModal>
      ))}
    </div>
  );
};

const AlmanacEntryModal = ({ entry }: { entry: AlmanacEntry }) => {
  const thisClassname =
    entry.modalButtonClassnames ?? entry.modalButtonClassnames;

  return (
    <MyModal
      modalId={entry.modalId}
      title={entry.title}
      btnStyle="btn-secondary"
      modalSize="large"
      className={thisClassname}
    >
      <div className="lg:flex">
        {entry.image.src && (
          <div className="lg:w-1/2">
            <img
              src={entry.image.src}
              alt={entry.image.alt}
              className="almanacPortrait"
            />
          </div>
        )}

        <div className="text-left lg:mt-6">
          <ul>
            {entry.details.map((detail) => (
              <li key={detail.name} className="leading-8">
                {detail.name}:{" "}
                <span className={entry.theme.detailText}>{detail.content}</span>
              </li>
            ))}
            {entry.summary && (
              <li className={`mt-2 ${entry.theme.summaryText}`}>
                {entry.summary}
              </li>
            )}
          </ul>
        </div>
      </div>

      <hr className="my-4" />

      <div className="space-y-3 text-left">
        {entry.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {entry.extras &&
        entry.extras.map((extra, index) => (
          <React.Fragment key={`${entry.id}-extra-${index}`}>
            {extra}
          </React.Fragment>
        ))}

      {entry.externalLinks &&
        entry.externalLinks.map((el, index) => (
          <a
            key={`${entry.id}-link${index}`}
            href={el.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-primary mt-4"
          >
            {el.label}
          </a>
        ))}
    </MyModal>
  );
};

export default Almanac;
