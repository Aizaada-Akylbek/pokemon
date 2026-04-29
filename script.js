const typeColor = {
  bug: "#26de81",
  dragon: "#ffeaa7",
  electric: "#fed330",
  fairy: "#FF0069",
  fighting: "#30336b",
  fire: "#f0932b",
  flying: "#81ecec",
  grass: "#00b894",
  ground: "#EFB549",
  ghost: "#a55eea",
  ice: "#74b9ff",
  normal: "#95afc0",
  poison: "#6c5ce7",
  psychic: "#a29bfe",
  rock: "#2d3436",
  water: "#0190FF",
};
const url = "https://pokeapi.co/api/v2/pokemon/";
const card = document.getElementById("card");
const btn = document.getElementById("btn");
const randomBtn = document.getElementById("random-btn");
const searchInput = document.getElementById("search-input");

const getPokeData = (query) => {
  const value = (query || "").trim().toLowerCase();
  if (!value) {
    card.innerHTML = "<p>Please enter a pokemon name.</p>";
    return;
  }

  const finalUrl = `${url}${value}`;
  fetch(finalUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Pokemon not found");
      }
      return response.json();
    })
    .then((data) => {
      generateCard(data);
    })
    .catch((error) => {
      card.innerHTML = `<p>${error.message}</p>`;
    });
};

// Generate Card
let generateCard = (data) => {
  // Get necessary data and assign it to variables
  const hp = data.stats[0].base_stat;
  const imgSrc =
    data.sprites.other?.dream_world?.front_default ||
    data.sprites.other?.["official-artwork"]?.front_default ||
    data.sprites.front_default ||
    "";
  const pokeName = data.name[0].toUpperCase() + data.name.slice(1);
  const statAttack = data.stats[1].base_stat;
  const statDefense = data.stats[2].base_stat;
  const statSpeed = data.stats[5].base_stat;

  // Set themeColor based on pokemon type
  const primaryType = data.types?.[0]?.type?.name;
  const themeColor = typeColor[primaryType] || "#d6d9e6";
  card.innerHTML = `
        <p class="hp">
          <span>HP</span>
            ${hp}
        </p>
        <img src=${imgSrc} />
        <h2 class="poke-name">${pokeName}</h2>
        <div class="types">
         
        </div>
        <div class="stats">
          <div>
            <h3>${statAttack}</h3>
            <p>Attack</p>
          </div>
          <div>
            <h3>${statDefense}</h3>
            <p>Defense</p>
          </div>
          <div>
            <h3>${statSpeed}</h3>
            <p>Speed</p>
          </div>
        </div>
  `;
  appendTypes(data.types);
  styleCard(themeColor);
};
let appendTypes = (types) => {
  types.forEach((item) => {
    let span = document.createElement("SPAN");
    span.textContent = item.type.name;
    document.querySelector(".types").appendChild(span);
  });
};
let styleCard = (color) => {
  card.style.background = `radial-gradient(circle at 50% 0%, ${color} 36%, #ffffff 36%)`;
  card.querySelectorAll(".types span").forEach((typeColor) => {
    typeColor.style.backgroundColor = color;
  });
};

btn.addEventListener("click", () => getPokeData(searchInput.value));
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getPokeData(searchInput.value);
  }
});
randomBtn.addEventListener("click", () => {
  const id = Math.floor(Math.random() * 150) + 1;
  searchInput.value = "";
  getPokeData(String(id));
});
window.addEventListener("load", () => {
  searchInput.value = "pikachu";
  getPokeData(searchInput.value);
});
