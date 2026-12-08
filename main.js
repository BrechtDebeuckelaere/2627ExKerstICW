express = require("express");
app = express();

const { spelers, match } = require("./database/data.js");

app.get("/allUsers", (req, res) => {
  users = "";
  spelers.forEach(
    (speler) => (users += `/${speler.voornaam}, ${speler.achternaam}/`),
  );
  res.send(users);
});

app.get("/scores/:userID", (req, res) => {
  persoon = match.find((persoon) => persoon.id == req.params.userID);
  resultaat = persoon.resultaat;
  res.send(resultaat);
});

app.get("/gewonnen/:userID", (req, res) => {
  matchIdIsIn = match.filter(
    (checkMatch) =>
      checkMatch["spelers"][0] == req.params.userID ||
      checkMatch["spelers"][1] == req.params.userID,
  );

  matchWon = matchIdIsIn.filter(
    (matchID) => matchID.resultaat[1] > matchID.resultaat[0],
  );

  matchIdWon = matchWon.map((matchCheck) => matchCheck.id);

  res.send(matchIdWon);
});

app.get("/match/:IDMatch", (req, res) => {
  correctMatch = match.find(
    (matchCheck) => matchCheck.id == req.params.IDMatch,
  );

  res.send(correctMatch);
});

app.get(
  "/newMatch/matchid/:id/speler1id/:speler1id/speler2id/:speler2id",
  (req, res) => {
    speler1 = req.params.speler1id;
    speler2 = req.params.speler2id;
    id = req.params.id;
    res.send({
      "id": id,
      "spelers": [speler1, speler2],
      "resultaat": [],
    });
  },
);

//{
//  id: 501,
//spelers: [101, 102],
//resultaat: [2, 3], // aantal gewonnen sets max 3
//},

app.listen(3001, (err) => {
  console.log("server actief op http://localhost:3001");
});
