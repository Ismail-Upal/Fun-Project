let selectedPlayers = [];
let lastSearchedPlayers = [];

function handleSearch() {
  const input = document.getElementById("playerInput").value.trim();
  if (input === "") {
    alert("Please enter a player name.");
    return;
  }

  fetch(`https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${encodeURIComponent(input)}`)
    .then(res => res.json())
    .then(data => {
      if (data.player) {
        lastSearchedPlayers = data.player;
        showSearchResults(data.player);
      } else {
        lastSearchedPlayers = [];
        document.getElementById("searchResults").innerHTML = "<p>No players found.</p>";
      }
    })
    .catch(err => {
      console.error("Error:", err);
    });
}

function showSearchResults(players) {
  const container = document.getElementById("searchResults");
  container.innerHTML = "";

  players.forEach(player => {
    const card = document.createElement("div");
    card.className = "player-card";

    const image = player.strCutout || player.strThumb || "https://via.placeholder.com/250x250?text=No+Image";

    card.innerHTML = `
      <img src="${image}" alt="${player.strPlayer}">
      <h3>${player.strPlayer}</h3>
      <p><strong>Team:</strong> ${player.strTeam || "N/A"}</p>
      <p><strong>Position:</strong> ${player.strPosition || "N/A"}</p>
      <p><strong>Nationality:</strong> ${player.strNationality || "N/A"}</p>
      <p><strong>Height:</strong> ${player.strHeight || "N/A"}</p>
      <p><strong>Weight:</strong> ${player.strWeight || "N/A"}</p>
    `;

    const selectBtn = document.createElement("button");
    const detailsBtn = document.createElement("button");

    const isAlreadySelected = selectedPlayers.some(p => p.idPlayer === player.idPlayer);

    if (isAlreadySelected) {
      selectBtn.textContent = "Selected ✅";
      selectBtn.disabled = true;
    } else {
      selectBtn.textContent = "Select Player";
      selectBtn.disabled = selectedPlayers.length >= 11;
      selectBtn.onclick = () => {
        if (selectedPlayers.length >= 11) {
          alert("You can't select more than 11 players.");
          return;
        }

        selectedPlayers.push(player);
        updateSelectedTeam();
        showSearchResults(players);
      };
    }

    detailsBtn.textContent = "Details";
    detailsBtn.onclick = () => showPlayerDetails(player);

    card.appendChild(selectBtn);
    card.appendChild(detailsBtn);
    container.appendChild(card);
  });
}

function updateSelectedTeam() {
  const list = document.getElementById("teamList");
  const title = document.querySelector(".right h2");

  title.textContent = `Selected Team (${selectedPlayers.length} / 11)`;
  list.innerHTML = "";

  selectedPlayers.forEach(player => {
    const div = document.createElement("div");
    div.className = "team-member";

    div.innerHTML = `
      <strong>${player.strPlayer}</strong> (${player.strPosition || "N/A"})
    `;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove ❌";
    removeBtn.onclick = () => {
      removePlayer(player.idPlayer);
    };

    const detailsBtn = document.createElement("button");
    detailsBtn.textContent = "Details";
    detailsBtn.onclick = () => showPlayerDetails(player);

    div.appendChild(detailsBtn);
    div.appendChild(removeBtn);
    list.appendChild(div);
  });
}

function removePlayer(idPlayer) {
  selectedPlayers = selectedPlayers.filter(p => p.idPlayer !== idPlayer);
  updateSelectedTeam();
  showSearchResults(lastSearchedPlayers);
}

function showPlayerDetails(player) {
  const info = `
Name: ${player.strPlayer}
Team: ${player.strTeam || "N/A"}
Position: ${player.strPosition || "N/A"}
Nationality: ${player.strNationality || "N/A"}
Height: ${player.strHeight || "N/A"}
Weight: ${player.strWeight || "N/A"}
Description: ${player.strDescriptionEN ? player.strDescriptionEN.slice(0, 300) + "..." : "N/A"}
  `;
  alert(info);
}
