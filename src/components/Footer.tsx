import { artists, author } from "../data";

const Footer = () => {
  const artistCredits = [
    { href: artists.cyannocti.instagram, label: artists.cyannocti.handle },
    { href: artists.eunalis.fiverr, label: artists.eunalis.handle },
    {
      href: artists.toastysqxiid.instagram,
      label: artists.toastysqxiid.handle,
    },
  ];

  return (
    <footer>
      <p className="my-0!">
        @{new Date().getFullYear()} {author.name} 🦉
      </p>
      Artwork by{" "}
      {artistCredits.map((thisArtist, index) => {
        const isLast = index === artistCredits.length - 1;
        const isSecondLast = index === artistCredits.length - 2;

        return (
          <span key={thisArtist.label}>
            <a href={thisArtist.href} target="_blank" rel="noopener noreferrer">
              {thisArtist.label}
            </a>
            {!isLast && (isSecondLast ? " & " : ", ")}
          </span>
        );
      })}
    </footer>
  );
};

export default Footer;
