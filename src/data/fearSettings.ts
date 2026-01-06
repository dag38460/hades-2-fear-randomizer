export class FearSetting {
  id: string;
  name: string;
  baseTemplate: string; // may contain "{value}"
  levels: number[];
  levelInsertions?: string[];

constructor(init: {
    id: string;
    name: string;
    levels: number[];
    baseTemplate: string;
    levelInsertions: string[];
  }) {
    this.id = init.id;
    this.name = init.name;
    this.levels = init.levels;
    this.baseTemplate = init.baseTemplate;
    this.levelInsertions = init.levelInsertions;
  }
};
  
export const fearSettings: FearSetting[] = [
  {
    id: "pain",
    name: "Vow of Pain",
    baseTemplate: "All foes deal +{value} damage.",
    levels: [0, 1, 3, 5],
    levelInsertions: ["0%", "20%", "60%", "100%"],
  },
  {
    id: "grit",
    name: "Vow of Grit",
    baseTemplate: "All foes have +{value} Health.",
    levels: [0, 1, 2, 3],
    levelInsertions: ["0%", "10%", "20%", "30%"],
  },
  {
    id: "wards",
    name: "Vow of Wards",
    baseTemplate: "All foes have {value} Barrier",
    levels: [0, 1, 2],
    levelInsertions: ["0", "1", "2"],
  },
  {
    id: "frenzy",
    name: "Vow of Frenzy",
    baseTemplate: "All foes are +{value} faster.",
    levels: [0, 3, 6],
    levelInsertions: ["0%", "20%", "40%"],
  },
  {
    id: "hordes",
    name: "Vow of Hordes",
    baseTemplate: "Most encounters have +{value} more foes.",
    levels: [0, 1, 2, 3],
    levelInsertions: ["0%", "20%", "40%", "60%"],
  },
  {
    id: "menace",
    name: "Vow of Menace",
    baseTemplate: "Most foes have a {value} chance to be from the next Region (if there is one.)",
    levels: [0, 1, 3],
    levelInsertions: ["0%", "10%", "25%"],
  },
  {
    id: "return",
    name: "Vow of Return",
    baseTemplate: "Most slain foes have a +{value} chance to become a Revenant.",
    levels: [0, 1, 2],
    levelInsertions: ["0%", "25%", "50%"],
  },
  {
    id: "fangs",
    name: "Vow of Fangs",
    baseTemplate: "Most foes with Armor also have {value} random Perk(s).",
    levels: [0, 2, 5],
    levelInsertions: ["0", "1", "2"],
  },
  {
    id: "scars",
    name: "Vow of Scars",
    baseTemplate: "Any Health effects are {value} effective.",
    levels: [0, 1, 2, 4],
    levelInsertions: ["100%", "75%", "50%", "0%"],
  },
  {
    id: "debt",
    name: "Vow of Debt",
    baseTemplate: "All items that cost Gold are +{value} more expensive.",
    levels: [0, 1, 2],
    levelInsertions: ["0%", "40%", "80%"],
  },
  {
    id: "shadow",
    name: "Vow of Shadow",
    baseTemplate: "All Encounters with Wardens contain no fewer than 1 Shadow Servant(s).",
    levels: [0, 2],
  },
  {
    id: "forfeit",
    name: "Vow of Forfeit",
    baseTemplate: "The first 1 Boon(s) in each Region become Red Onion instead.",
    levels: [0, 3],
  },
  {
    id: "time",
    name: "Vow of Time",
    baseTemplate: "You have {value} to fight through each Region (or else...).",
    levels: [0, 1, 3, 6],
    levelInsertions: ["∞", "9:00", "7:00", "5:00"],
  },
  {
    id: "void",
    name: "Vow of Void",
    baseTemplate: "You have access to {value} of your Grasp Grasp for your Arcana.",
    levels: [0, 1, 2, 3, 5],
    levelInsertions: ["100%", "60%", "40%", "20%", "0%"],
  },
  {
    id: "hubris",
    name: "Vow of Hubris",
    baseTemplate: "After you choose a Boon, Prime {value} Magick for each Rarity greater than Common.",
    levels: [0, 1, 2],
    levelInsertions: ["0", "3", "6"],
  },
  {
    id: "denial",
    name: "Vow of Denial",
    baseTemplate: "After you choose a Boon, 2 unpicked blessings shall not appear again this night.",
    levels: [0, 2],
  },
  {
    id: "rivals",
    name: "Vow of Rivals",
    baseTemplate: "The Guardians of the first {value} Region(s) shall be stronger in various ways.",
    levels: [0, 2, 5, 8, 12],
    levelInsertions: ["0", "1", "2", "3", "4"],
  },
];
  