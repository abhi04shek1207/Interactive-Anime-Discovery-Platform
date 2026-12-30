export const shows = [
  {
    name: "One Piece",
    year: 1999,
    color: "#68dfff",
    genre: "High seas adventure",
    intro:
      "Luffy sets sail to find a legendary treasure. Every island brings a new mystery and a possible crewmate.",
    traits: [
      "A crew chasing impossible dreams",
      "Islands along the Grand Line",
      "Devil Fruit powers and inventive tactics",
      "Playful, with long emotional payoffs",
    ],
    cast: [
      [
        "Monkey D. Luffy",
        "A rubber-bodied captain who wants to become King of the Pirates.",
        "He becomes one of the Four Emperors.",
      ],
      [
        "Roronoa Zoro",
        "A swordsman who fights with three blades.",
        "He trains under Mihawk during the time skip.",
      ],
      [
        "Nami",
        "A gifted navigator with a talent for reading the weather.",
        "She joins the crew for good after Arlong’s defeat.",
      ],
    ],
  },
  {
    name: "Naruto",
    year: 2002,
    color: "#ff9e48",
    genre: "Ninja coming of age",
    intro:
      "A young ninja wants his village to see him differently. His toughest tests come from the bonds he forms on Team 7.",
    traits: [
      "Recognition, rivalry and forgiveness",
      "Hidden villages and ninja clans",
      "Chakra, illusions and martial arts",
      "Earnest, with intense rivalries",
    ],
    cast: [
      [
        "Naruto Uzumaki",
        "A determined ninja who dreams of leading his village.",
        "He becomes the Seventh Hokage.",
      ],
      [
        "Sasuke Uchiha",
        "A talented teammate driven by his family’s past.",
        "He leaves the village to train with Orochimaru.",
      ],
      [
        "Sakura Haruno",
        "A sharp student with precise chakra control.",
        "She becomes a medical ninja under Tsunade.",
      ],
    ],
  },
  {
    name: "Bleach",
    year: 2004,
    color: "#c8adff",
    genre: "Supernatural action",
    intro:
      "Ichigo can see ghosts. An unexpected encounter with a Soul Reaper turns that gift into a duty to protect both worlds.",
    traits: [
      "Protecting friends and discovering identity",
      "Karakura Town and the Soul Society",
      "Spiritual pressure and sword releases",
      "Atmospheric, with sharp bursts of comedy",
    ],
    cast: [
      [
        "Ichigo Kurosaki",
        "A teenager who can see spirits.",
        "His mother was a Quincy.",
      ],
      [
        "Rukia Kuchiki",
        "A Soul Reaper who introduces Ichigo to her world.",
        "She becomes captain of Squad 13.",
      ],
      [
        "Uryu Ishida",
        "An archer who uses spiritual energy.",
        "He joins the Sternritter as a double agent.",
      ],
    ],
  },
];
export const questions = [
  [
    "Where would you start?",
    "An uncharted island",
    "A hidden village",
    "A city haunted by spirits",
  ],
  [
    "Which fight sounds best?",
    "Unpredictable powers",
    "A tactical team battle",
    "A supernatural sword duel",
  ],
  [
    "What keeps you watching?",
    "A mystery spanning the world",
    "A rivalry that changes both friends",
    "Secrets about a hero’s identity",
  ],
];
export function winner(votes) {
  const scores = shows.map((_, i) => votes.filter((v) => v === i).length);
  return votes.find((v) => scores[v] === Math.max(...scores));
}
