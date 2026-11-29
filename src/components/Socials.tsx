import { MyModal } from ".";
import { author, conAttendance, iconMap } from "../data";

type SocialKey = keyof typeof author.socials;

const TEXTING_SOCIALS = new Set<SocialKey>(["telegram", "discord"]);

// show texting socials only for 31 days after a recently completed event ends
function displayTextingSocials(): boolean {
  const today = new Date();
  const currentYear = today.getFullYear();
  const numExtraDays = 31;

  const candidateCons = [
    ...(conAttendance[currentYear - 1] ?? []),
    ...(conAttendance[currentYear] ?? []),
  ];

  // if no attendance data
  if (candidateCons.length < 1) return false;

  // iterate through each convention attendance in the year
  for (const currentCon of candidateCons) {
    // obtain the start and end dates of each con
    const startDate = new Date(currentCon.startDate);
    const originalEndDate = new Date(currentCon.endDate);

    // obtain the last date 31 days after the con ends
    // end date is always the last day at 23:59:59, so add 31 days and 1 second
    const extendedEndDate = new Date(originalEndDate);
    extendedEndDate.setDate(extendedEndDate.getDate() + numExtraDays);
    extendedEndDate.setSeconds(extendedEndDate.getSeconds() + 1);

    if (startDate <= today && today <= extendedEndDate) return true;
  }

  return false;
}

const Socials = () => {
  const showTextingSocials = displayTextingSocials();
  const socialKeys = Object.keys(author.socials) as SocialKey[];

  const visibleSocials = socialKeys.filter((socialKey) =>
    TEXTING_SOCIALS.has(socialKey) ? showTextingSocials : true,
  );

  return (
    <>
      <MyModal modalId="modal_socials" title="Socials">
        {/* <p>Let's keep in touch!</p> */}
        <p>You can connect with me here to find out what I'm up to!</p>

        <div id="socialIcons">
          {visibleSocials.map((socialKey) => {
            const config = iconMap[socialKey];
            const href = author.socials[socialKey];

            if (!config || !href) return null;

            const IconComponent = config.iconImport;

            return (
              <a
                key={socialKey}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="tooltip"
                data-tip={config.dataTip}
                aria-label={config.dataTip}
              >
                <IconComponent />
              </a>
            );
          })}
        </div>
      </MyModal>
    </>
  );
};

export default Socials;
