const { spelers } = require("./database/data");

speler1 = Symbol();
speler2 = Symbol();

class match {
  constructor(id1, id2) {
    this.id = 512;

    this.spelers = [id1, id2];

    this[speler1] = spelers.find((speler) => speler.id == id1);
    this[speler2] = spelers.find((speler) => speler.id == id2);

    if (speler1 == undefined || speler2 == undefined) {
      console.log("not a vallid id!");
    }

    this.resultaat = [];
  }
  voegResultaatToe(nieuwResultaatLinkerKant, nieuwResultaatRechterKant) {
    this.resultaat = [nieuwResultaatLinkerKant, nieuwResultaatRechterKant];
  }
}

mijnMatch = new match(101, 120);
mijnMatch.voegResultaatToe(2, 8);
console.log(mijnMatch);
