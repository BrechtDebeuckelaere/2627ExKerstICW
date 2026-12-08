const spelers = [
  {
    id: 101,
    voornaam: "Emma",
    achternaam: "De Smet",
  },
  {
    id: 102,
    voornaam: "Lucas",
    achternaam: "Peeters",
  },
  {
    id: 103,
    voornaam: "Noah",
    achternaam: "Janssens",
  },
  {
    id: 104,
    voornaam: "Mila",
    achternaam: "Maes",
  },
];

const match = [
  {
    id: 501,
    spelers: [101, 102],
    resultaat: [2, 3], // aantal gewonnen sets max 3
  },
  {
    id: 502,
    spelers: [101, 104],
    resultaat: [3, 0],
  },
  {
    id: 503,
    spelers: [102, 103],
    resultaat: [2, 3],
  },
  {
    id: 504,
    spelers: [101, 103],
    resultaat: [1, 3],
  },
  {
    id: 505,
    spelers: [102, 104],
    resultaat: [3, 1],
  },
  {
    id: 506,
    spelers: [103, 104],
    resultaat: [3, 2],
  },
  {
    id: 507,
    spelers: [102, 101],
    resultaat: [3, 1],
  },
  {
    id: 508,
    spelers: [104, 101],
    resultaat: [2, 3],
  },
  {
    id: 509,
    spelers: [103, 102],
    resultaat: [1, 3],
  },
  {
    id: 510,
    spelers: [103, 101],
    resultaat: [3, 0],
  },
  {
    id: 511,
    spelers: [104, 102],
    resultaat: [0, 3],
  },
];

module.exports = { spelers, match };
