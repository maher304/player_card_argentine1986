const teamName = document.getElementById("team");
const typeOfSport = document.getElementById("sport");
const worldCupYear = document.getElementById("year");
const headCoach = document.getElementById("head-coach");
const playerCards = document.getElementById("player-cards");
const playersDropdownList = document.getElementById("players");

const myFavoriteFootballTeam = {
  team: "Argentina",
  sport: "Football",
  year: 1986,
  headCoach: { coachName: "Carlos Bilardo" },
  players: [
    { name: "Sergio Almirón", position: "forward", number: 1, isCaptain: false, nickname: null },
    { name: "Sergio Batista", position: "midfielder", number: 2, isCaptain: false, nickname: null },
    { name: "Ricardo Bochini", position: "midfielder", number: 3, isCaptain: false, nickname: "El Bocha" },
    { name: "Claudio Borghi", position: "midfielder", number: 4, isCaptain: false, nickname: "Bichi" },
    { name: "José Luis Brown", position: "defender", number: 5, isCaptain: false, nickname: "Tata" },
    { name: "Daniel Passarella", position: "defender", number: 6, isCaptain: false, nickname: "El Gran Capitán" },
    { name: "Jorge Burruchaga", position: "forward", number: 7, isCaptain: false, nickname: "Burru" },
    { name: "Néstor Clausen", position: "defender", number: 8, isCaptain: false, nickname: null },
    { name: "José Luis Cuciuffo", position: "defender", number: 9, isCaptain: false, nickname: "El Cuchu" },
    { name: "Diego Maradona", position: "midfielder", number: 10, isCaptain: true, nickname: "El Pibe de Oro" },
    { name: "Jorge Valdano", position: "forward", number: 11, isCaptain: false, nickname: "The Philosopher of Football" },
    { name: "Héctor Enrique", position: "midfielder", number: 12, isCaptain: false, nickname: null },
    { name: "Oscar Garré", position: "defender", number: 13, isCaptain: false, nickname: null },
    { name: "Ricardo Giusti", position: "midfielder", number: 14, isCaptain: false, nickname: null },
    { name: "Luis Islas", position: "goalkeeper", number: 15, isCaptain: false, nickname: "El loco" },
    { name: "Julio Olarticoechea", position: "defender", number: 16, isCaptain: false, nickname: null },
    { name: "Pedro Pasculli", position: "forward", number: 17, isCaptain: false, nickname: null },
    { name: "Nery Pumpido", position: "goalkeeper", number: 18, isCaptain: false, nickname: null },
    { name: "Oscar Ruggeri", position: "defender", number: 19, isCaptain: false, nickname: "El Cabezón" },
    { name: "Carlos Tapia", position: "midfielder", number: 20, isCaptain: false, nickname: null },
    { name: "Marcelo Trobbiani", position: "midfielder", number: 21, isCaptain: false, nickname: "Calesita" },
    { name: "Héctor Zelada", position: "goalkeeper", number: 22, isCaptain: false, nickname: null },
  ]
};

// Display team info
teamName.textContent = myFavoriteFootballTeam.team;
typeOfSport.textContent = myFavoriteFootballTeam.sport;
worldCupYear.textContent = myFavoriteFootballTeam.year;
headCoach.textContent = myFavoriteFootballTeam.headCoach.coachName;

// Render cards
function renderPlayers(list) {
  playerCards.innerHTML = list
    .map(p => `
      <div class="player-card">
        <h2>${p.isCaptain ? "(Captain)" : ""} ${p.name}</h2>
        <p>Position: ${p.position}</p>
        <p>Number: ${p.number}</p>
        <p>Nickname: ${p.nickname ?? "N/A"}</p>
      </div>
    `)
    .join("");
}

renderPlayers(myFavoriteFootballTeam.players);

// Filter system
playersDropdownList.addEventListener("change", (e) => {
  const value = e.target.value;

  let filtered = myFavoriteFootballTeam.players;

  if (value === "nickname") filtered = filtered.filter(p => p.nickname);
  else if (value !== "all") filtered = filtered.filter(p => p.position === value);

  renderPlayers(filtered);
});
