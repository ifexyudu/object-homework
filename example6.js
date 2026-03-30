let clubs = [
  { name: "Chelsea", wins: 20, draws: 10, losses: 8 },
  { name: "Arsenal", wins: 22, draws: 6, losses: 10 },
  { name: "Man City", wins: 25, draws: 5, losses: 8 },
  { name: "Liverpool", wins: 21, draws: 9, losses: 8 },
  { name: "Man United", wins: 18, draws: 12, losses: 8 }
];

let highestPoints = 0;
let topClub = "";

for (let i = 0; i < clubs.length; i++) {
  let club = clubs[i];

  let points = (club.wins * 3) + (club.draws * 1);


  console.log(club.name + ": " + points + " points");

  if (points > highestPoints) {
    highestPoints = points;
    topClub = club.name;
  }
}

console.log("Top Club:", topClub, "with", highestPoints, "points");