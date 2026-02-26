const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35
};
function addPerformanceScore(player) {
  let total = player.goals + player.assists;
  let perMatch = total / player.matchesPlayed;

  perMatch = perMatch.toFixed(2);
  player.performancePerMatch = Number(perMatch);

  if (player.performancePerMatch >= 1) {
    player.isKeyPlayer = true;
  } else {
    player.isKeyPlayer = false;
  }

  console.log(player);
}