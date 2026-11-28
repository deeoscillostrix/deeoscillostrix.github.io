// const timezoneOffsets = {
//   cet: "+02:00", // Central European Time

//   // Indonesia
//   wib: "+07:00", // Western Indonesian Time / Waktu Indonesia Barat
//   wita: "+08:00", // Central Indonesian Time / Waktu Indonesia Tengah
//   wit: "+09:00", // Eastern Indonesian Time / Waktu Indonesia Timur

//   sgt: "+08:00",
//   myt: "+08:00",
// };

// IANA Zones
const timezones = {
  am_est: "America/New_York", // UTC-5, EST

  au_bne: "Australia/Brisbane", // UTC+10, AEST
  au_per: "Australia/Perth", // UTC+9, AWST

  eu_london: "Europe/London", // UTC, GMT
  eu_sweden: "Europe/Stockholm", // UTC+1, CEST

  hongkong: "Asia/Hong_Kong", // UTC+8, HKT

  id_bali: "Asia/Makassar", // UTC+8, WITA
  id_jakarta: "Asia/Jakarta", // UTC+7, WIB

  my_borneo: "Asia/Kuching",
  my_kl: "Asia/Kuala_Lumpur",

  singapore: "Asia/Singapore",
};

const defaultMidnight = "T00:00:00";
const beforeMidnight = "T23:59:59";

export interface Event {
  codename: string;
  name: string;
  startDate: Date;
  endDate: Date;
  timeZone: string;
  venue?: string;
  theme?: string;
  website?: string;

  ticketNo?: number | -1;
  tier?: string;
}

const conWebsites = {
  archive: {
    iwag: "https://iwag-archive.furries.id/",
    nfc: "https://archive.nordicfuzzcon.org/year/",
  },

  ac: "https://www.anthrocon.org/",
  bah: "https://borneoanthrohub.com/",
  cfz: "https://confuzzled.org.uk/",
  furban: "https://www.furban.net/",
  furum: "https://furum.org/",
  furdu: "https://furdu.com.au/",
  fwa: "https://furryweekend.com/",
  iwag: "https://iwag.furries.id/en/",
  lifc: "https://www.littleislandfur.com/",
  myfur: "https://myfur.org/",
  nfc: "https://nordicfuzzcon.org/",
  pawai: "https://pawai.id/",
  waff: "https://waff.net.au/",
};

const convention = {
  ac: {
    codename: "ac",
    name: "Anthrocon 🇺🇸", // am_est
    timeZone: timezones.am_est,
    website: conWebsites.ac,
  },
  bah: {
    codename: "bah",
    name: "Borneo Anthro Hub 🇲🇾",
    timeZone: timezones.my_borneo,
    website: conWebsites.bah,
  },
  cfz: {
    codename: "cfz",
    name: "Confuzzled 🇬🇧", // eu_london
    timeZone: timezones.eu_london,
    website: conWebsites.cfz,
  },
  furban: {
    codename: "furban",
    name: "Furban Jungle 🇭🇰",
    timeZone: timezones.hongkong,
    website: conWebsites.furban,
  },
  furdu: {
    codename: "furdu",
    name: "Furry Down Under 🇦🇺", // au_bne
    timeZone: timezones.au_bne,
    website: conWebsites.furdu,
  },
  furdu_tot: {
    codename: "furdu_tot",
    name: "Furry Down Under: Tails of Terror 🇦🇺", // au_bne
    timeZone: timezones.au_bne,
  },
  furum: {
    codename: "furum",
    name: "Furs Upon Malaysia 🇲🇾",
    timeZone: timezones.my_kl,
    website: conWebsites.furum,
  },
  fwa: {
    codename: "fwa",
    name: "Furry Weekend Atlanta 🇺🇸", // am_est
    timeZone: timezones.am_est,
    website: conWebsites.fwa,
  },
  iwag: {
    codename: "iwag",
    name: "Indonesian Weekend Anthro Gathering 🇮🇩", // id_jakarta
    timeZone: timezones.id_jakarta,
    website: conWebsites.iwag,
  },
  lifc: {
    codename: "lifc",
    name: "Little Island Fur Con 🇸🇬",
    timeZone: timezones.singapore,
    website: conWebsites.lifc,
  },
  myfur: {
    codename: "myfur",
    name: "MYFur 🇲🇾",
    timeZone: timezones.my_kl,
    website: conWebsites.myfur,
  },
  nfc: {
    codename: "nfc",
    name: "NordicFuzzCon 🇸🇪", // eu_sweden
    timeZone: timezones.eu_sweden,
    website: conWebsites.nfc,
  },
  pawai: {
    codename: "pawai",
    name: "Party Along with Anthro Indonesia 🇮🇩", // id_bali
    timeZone: timezones.id_bali,
    website: conWebsites.pawai,
  },
  waff: {
    codename: "waff",
    name: "WA Fur Frenzy 🇦🇺", //au_per
    timeZone: timezones.au_per,
    website: conWebsites.waff,
  },
};

const attendance: { [year: number]: Event[] } = {
  2023: [
    {
      ...convention.lifc,
      startDate: new Date(`2023-06-10${defaultMidnight}`),
      endDate: new Date(`2023-06-11${beforeMidnight}`),
      venue: "Resorts World Sentosa Convention Centre",
      theme: "Swords & Sorcery",

      ticketNo: 171,
      tier: "Attendee",
      website: `${conWebsites.lifc}2023`,
    },
  ],
  2024: [
    {
      ...convention.lifc,
      startDate: new Date(`2024-07-06${defaultMidnight}`),
      endDate: new Date(`2024-07-07${beforeMidnight}`),
      venue: "One Farrer Hotel",
      theme: "Bloom and Gloom",

      ticketNo: 93,
      tier: "Attendee",
      website: `${conWebsites.lifc}2024`,
    },
    {
      ...convention.furum,
      venue: "Hotel Armada PJ",
      theme: "Furkini Bottom",
      startDate: new Date(`2024-12-07${defaultMidnight}`),
      endDate: new Date(`2024-12-08${beforeMidnight}`),

      ticketNo: 858,
      tier: "Sponsor",
      website: `${conWebsites.furum}2024`,
    },
  ],
  2025: [
    {
      ...convention.lifc,
      startDate: new Date(`2025-06-14${defaultMidnight}`),
      endDate: new Date(`2025-06-15${beforeMidnight}`),
      venue: "One Farrer Hotel",
      theme: "Retro Arcade",

      ticketNo: 94,
      tier: "Sponsor",
      website: `${conWebsites.lifc}2025`,
    },
    {
      ...convention.iwag,
      startDate: new Date(`2025-07-12${defaultMidnight}`),
      endDate: new Date(`2025-07-13${beforeMidnight}`),
      venue: "ibis Styles BSD",
      theme: "IWAG: Return of the Wild",

      ticketNo: 534,
      tier: "Pathfindeer",
      website: `${conWebsites.archive.iwag}2025`,
    },
    {
      ...convention.furum,
      startDate: new Date(`2025-12-13${defaultMidnight}`),
      endDate: new Date(`2025-12-14${beforeMidnight}`),
      venue: "Hotel Armada PJ",
      theme: "Fur Piece",

      ticketNo: 300,
      tier: "First Mate",
      website: `${conWebsites.furum}2025`,
    },
  ],
  2026: [
    {
      ...convention.myfur,
      startDate: new Date(`2026-05-02${defaultMidnight}`),
      endDate: new Date(`2026-05-02${beforeMidnight}`),
      venue: "Dorsett Grand Subang",
      theme: "MYFur's Got Talent",

      ticketNo: 370,
      tier: "Contestant", // Attendee
      website: `${conWebsites.myfur}2026`,
    },
    {
      ...convention.lifc,
      startDate: new Date(`2026-06-13${defaultMidnight}`),
      endDate: new Date(`2026-06-14${beforeMidnight}`),
      venue: "One Farrer Hotel",
      theme: "Mission Impawssible",

      ticketNo: 67,
      tier: "Sponsor",
      website: `${conWebsites.lifc}2026`,
    },
    {
      ...convention.bah,
      startDate: new Date(`2026-06-20${defaultMidnight}`),
      endDate: new Date(`2026-06-21${beforeMidnight}`),
      venue: "Horizon Hotel Kota Kinabalu",
      theme: "Adventure Below the Wind",

      ticketNo: 75, // SS-75 (ticket 75 overall, SS doesn't matter)
      tier: "Super Sponsor",
      website: `${conWebsites.bah}2026`,
    },
    {
      ...convention.iwag,
      startDate: new Date(`2026-07-04${defaultMidnight}`),
      endDate: new Date(`2026-07-05${beforeMidnight}`),
      venue: "ibis Styles BSD",
      theme: "Electric Dreams",

      ticketNo: 481,
      tier: "Cipher",
      website: `${conWebsites.archive.iwag}2026`,
    },
    {
      ...convention.furum,
      startDate: new Date(`2026-12-11${defaultMidnight}`),
      endDate: new Date(`2026-12-13${beforeMidnight}`),
      venue: "M World Hotel Petaling Jaya",
      theme: "FURUM X",

      ticketNo: 265,
      tier: "Super Sponsor",
      website: `${conWebsites.furum}2026`,
    },
  ],
  2027: [
    {
      ...convention.nfc,
      startDate: new Date(`2027-02-24${defaultMidnight}`),
      endDate: new Date(`2027-02-27${beforeMidnight}`),
      venue: "Clarion Malmö Live",
      theme: "Crime Noir",

      ticketNo: 5491,
      tier: "Sponsor (Bronze)",
      // website: `${conWebsites.archive.nfc}2027/live`,
    },
    {
      ...convention.myfur,
      startDate: new Date(`2027-04-24${defaultMidnight}`),
      endDate: new Date(`2027-04-25${beforeMidnight}`),
      venue: "Hotel Armada PJ",
      theme: "FurGear",

      ticketNo: 134,
      tier: "Satria", // Sponsor
      // website: `${conWebsites.myfur}2027`,
    },
    // {
    //   ...convention.fwa,
    //   startDate: new Date(`2027-05-06${defaultMidnight}`),
    //   endDate: new Date(`2027-05-09${beforeMidnight}`),
    //   venue: "Marriott Marquis",
    //   theme: "",

    //   // ticketNo: -1,
    //   tier: "",
    // },
    // {
    //   ...convention.lifc,
    //   startDate: new Date(`2027-06-19${defaultMidnight}`),
    //   endDate: new Date(`2027-06-20${beforeMidnight}`),
    //   venue: "One Farrer Hotel",
    //   theme: "Renaissance",

    //   ticketNo: -1,
    //   tier: "",
    //   // website: `${conWebsites.lifc}2027`,
    // },
    // {
    //   ...convention.iwag,
    //   startDate: new Date(`2027-07-03${defaultMidnight}`),
    //   endDate: new Date(`2027-07-04${beforeMidnight}`),
    //   venue: "Hotel Ciputra Jakarta",
    //   theme: "Fantastic Arcana",

    //   // ticketNo: -1,
    //   tier: "",
    //   // website: `${conWebsites.archive.iwag}2027`,
    // },
    // {
    //   ...convention.bah,
    //   startDate: new Date(`2027-07-10${defaultMidnight}`),
    //   endDate: new Date(`2027-07-11${beforeMidnight}`),
    //   venue: "Horizon Hotel Kota Kinabalu",
    //   theme: "Tinyverse Garden",

    //   // ticketNo: -1,
    //   tier: "",
    //   // website: `${conWebsites.bah}2027`,
    // },
    // {
    //   ...convention.furban,
    //   startDate: new Date(`2027-08-07${defaultMidnight}`),
    //   endDate: new Date(`2027-08-08${beforeMidnight}`),
    //   venue: "Eaton HK, Yau Ta Mei",
    //   theme: "Street Life",

    //   // ticketNo: -1,
    //   tier: "",
    // },
  ],
};

export default attendance;
