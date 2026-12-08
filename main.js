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
  matchIdIsIn = match.filter((checkmatch) =>
    checkmatch.spelers.includes(req.params.userID),
  );
  res.send(matchIdIsIn);
});

//{
//  id: 501,
//spelers: [101, 102],
//resultaat: [2, 3], // aantal gewonnen sets max 3
//},

app.listen(3001, (err) => {
  console.log("server actief op http://localhost:3001");
});
