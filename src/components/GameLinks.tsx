import { ClipboardLink, MyModal } from ".";
import { author } from "../data";

const GAME_LABELS: Record<string, string> = {
  switch: "Switch Friend Code",
  pokemonGo: "Pokémon GO",
  pokemonSleep: "Pokémon Sleep",
  pokemonTCGP: "Pokémon TCGP",
  // tailtag: "TailTag",
};

const HIDDEN_CODES = new Set(["tailtag"]);

const GameLinks = () => {
  const visibleCodes = Object.entries(author.friendCodes).filter(
    ([codeType]) => !HIDDEN_CODES.has(codeType),
  );

  return (
    <MyModal modalId="modal_copyLinks" title="Game Links">
      <p>Click any of the following to copy to clipboard.</p>

      <p>
        {visibleCodes.map(([codeType, codeValue]) => (
          <ClipboardLink
            key={codeType}
            dataValue={codeValue}
            isButton
            className="m-0"
          >
            {GAME_LABELS[codeType] ?? codeType}
          </ClipboardLink>
        ))}
      </p>
    </MyModal>
  );
};

export default GameLinks;
