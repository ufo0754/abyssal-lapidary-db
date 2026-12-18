export const reviewedOn = "2026-12-18";

export const guides = {
  "/": {
    label: "Endings checklist",
    answer: "Track both side stories before the coronation. Progress stays in this browser.",
    sources: [
      ["Community endings guide", "https://wikily.gg/abyssal-lapidary/endings"],
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
    ],
  },
  "/endings": {
    label: "Endings",
    answer: "For Forget Me Not, finish both side stories before accepting the coronation invitation, then choose “Go home” three times. Version 1.0.6 fixes a bug that could block the second ending and protects the pre-ceremony save.",
    sources: [
      ["Community endings guide", "https://wikily.gg/abyssal-lapidary/endings"],
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
    ],
  },
  "/crusher-faceting": {
    label: "Crusher & faceting",
    answer: "Crusher stuck after a batch? Update Abyssal Lapidary to at least 1.0.6 and select “Prepare a New Crushing Job”. The capacity upgrade adds 60 kg to the original 45 kg, for a total of 105 kg.",
    sources: [
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
      ["Community upgrade guide", "https://wikily.gg/abyssal-lapidary/house-upgrades/crusher"],
    ],
  },
  "/awareness-steles": {
    label: "Awareness & steles",
    answer: "If the Perfumer quest is missing a scent, check the black stele in the cave. The Purification Spike blueprint added in 1.0.6 is a separate workshop unlock.",
    sources: [
      ["Community endings guide", "https://wikily.gg/abyssal-lapidary/endings"],
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
    ],
  },
  "/starter-guide": {
    label: "Getting started",
    answer: "Inspect the stone before trimming it. If the jewellery editor will not let you switch designs, save the current design first, then discard the active edits to leave editing mode.",
    sources: [
      ["Steam troubleshooting FAQ", "https://store.steampowered.com/news/app/3797790/view/716798261583676126"],
      ["Steam game overview", "https://store.steampowered.com/app/3797790/"],
    ],
  },
  "/system-requirements": {
    label: "PC requirements",
    answer: "Abyssal Lapidary needs 8 GB RAM and 10 GB free space. Steam recommends 16 GB RAM, while both configurations require DirectX 12.",
    sources: [
      ["Steam PC specifications", "https://store.steampowered.com/app/3797790/"],
    ],
  },
  "/patch-notes": {
    label: "Patch notes",
    answer: "Version 1.0.6 addresses three common blockers: starting another Crusher job, triggering Ending 2 and progressing the Coronation Crown conversation with the Assembly Buyer.",
    sources: [
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
      ["Earlier fixes", "https://store.steampowered.com/news/app/3797790/view/716798261583676126"],
    ],
  },
  "/achievements": {
    label: "Achievements",
    answer: "Abyssal Lapidary has 31 official Steam achievements (App 3797790). Complete both side stories before the coronation so you can reload the automatic Eve of the Coronation save and unlock both ending achievements in one run.",
    sources: [
      ["Steam store achievements", "https://store.steampowered.com/app/3797790/"],
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
    ],
  },
  "/steam-deck-saves": {
    label: "Steam Deck & saves",
    answer: "Abyssal Lapidary supports Steam Cloud saves across PC and Steam Deck. Keep your automatic Eve of the Coronation save intact, update to V1.0.6+ for the Ending 2 and Ore Workbench fixes, and use Steam Deck's Quick Access Menu to adjust controller layouts or open the virtual keyboard.",
    sources: [
      ["Steam store page", "https://store.steampowered.com/app/3797790/"],
      ["Steam patch 1.0.6", "https://store.steampowered.com/news/app/3797790/view/716798261583677061"],
    ],
  },
} as const;
