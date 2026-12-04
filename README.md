# Examen Programma ontwikkeling 2026/2027 ICW

## opgave 1

Je bouwt een website op voor het bijhouden van de scores van ping-pong competitie.
Bouw een server op met volgende specs.

1. http://localhost:3001/allUsers => geef telken voor en familienaam van de gebruikers
2. http://localhost:3001/scores/:userID => geef de scores terug als een array van objecten (1 score --> {idMatch:x , spelers: [naam1, naam2] score:[sp1, sp2]})
3. http://localhost:3001/gewonnen/:userID => geef de matchID's van de gewonnen matchen
4. http://localhost:3001/match/:IDMatch => geef de spelers weer die in die match speelden
5. http://localhost:3001 -- ZELF AANVULLEN => maakt een match tussen 2 spelers aan (voorlopig zonder resultaat)

## opgave 2

maak een class voor de matchen:

1. je moet een match kunnen toevoegen (op basis van 2 speler id's (die moeten bestaan!))
2. je moet de resultaten kunnen toevoegen op basis van een matchID

<!--
const matchx = new Match(101,103)
Matchx.getMatchID() // return match ID
Match.setScore(Matchx, [1, 0]) // static method
Matchx.setScore(1,0)
Matchx.setScore(2,0)
Matchx.setScore(3,0)
 -->
