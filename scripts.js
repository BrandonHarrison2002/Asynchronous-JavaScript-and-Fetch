const API = "https://pokeapi.co/api/v2/pokemon/";

const finder = document.getElementById("finder");
const search = document.getElementById("search-btn");

const pokemonInfo = document.getElementById("pokemon-info");
const pokemonImage = document.getElementById("pokemon-image");
const pokemonName = document.getElementById("pokemon-name");

const type1 = document.getElementById("pokemon-type1");
const type2 = document.getElementById("pokemon-type2");
const abilities = document.getElementById("pokemon-abilities");

const hp = document.getElementById("pokemon-hp");
const attack = document.getElementById("pokemon-attack");
const defense = document.getElementById("pokemon-defense");
const sa = document.getElementById("pokemon-sa");
const sd = document.getElementById("pokemon-sd");
const speed = document.getElementById("pokemon-speed");

const audioEl = document.getElementById("pokemon-audio");

const move1 = document.getElementById("move1");
const move2 = document.getElementById("move2");
const move3 = document.getElementById("move3");
const move4 = document.getElementById("move4");

const addTeamBtn = document.getElementById("add-team-btn");
const teamList = document.getElementById("team-list");

let currentPokemon = null;    
let team = [];                 

const typeColors = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD"
};

function fillMoves(e, moves) {
    e.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.textContent = "Select a move...";
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.selected = true;
    e.appendChild(placeholder);

    moves.forEach((m) => {
        const options = document.createElement("option");
        options.value = m;
        options.textContent = m;
        e.appendChild(options);
    });
}

function searchPokemon() {
    const query = finder.value.trim().toLowerCase();
    if (!query) return;

    fetch(API + query)
        .then((res) => {
            if (!res.ok) throw new Error("Not found");
            return res.json();
        })
        .then((data) => {
            currentPokemon = data;
            pokemonInfo.style.display = "flex";

            pokemonImage.src = data.sprites.front_default;
            pokemonImage.alt = data.name;
            pokemonName.textContent = data.name;

            const types = data.types.map(t => t.type.name);
            type1.textContent = types[0] ? `${types[0]}` : "";
            type2.textContent = types[1] ? `${types[1]}` : "";
            type1.style.backgroundColor = typeColors[types[0]] || "#777";
            type2.style.backgroundColor = typeColors[types[1]] || "#777";

            abilities.textContent = "Abilities: " + data.abilities.map(a => a.ability.name).join(", ");

            const cry = (data.cries && (data.cries.latest || data.cries.legacy)) ? (data.cries.latest || data.cries.legacy) : ""; // Check for cry
            if (cry) {
                audioEl.src = cry;
                audioEl.style.display = "block";
                audioEl.load();
            } else {
                audioEl.removeAttribute("src");
                audioEl.style.display = "none";
                audioEl.load();
            }

            const stats = {};
            data.stats.forEach(s => stats[s.stat.name] = s.base_stat);

            hp.textContent = `HP: ${stats["hp"]}`;
            attack.textContent = `Attack: ${stats["attack"]}`;
            defense.textContent = `Defense: ${stats["defense"]}`;
            sa.textContent = `Sp. Atk: ${stats["special-attack"]}`;
            sd.textContent = `Sp. Def: ${stats["special-defense"]}`;
            speed.textContent = `Speed: ${stats["speed"]}`;

            const moves = data.moves.map(m => m.move.name);
            fillMoves(move1, moves);
            fillMoves(move2, moves);
            fillMoves(move3, moves);
            fillMoves(move4, moves);
        })
        .catch((err) => {
            console.log(err);
        });
}

function renderTeam() {
    teamList.innerHTML = "";

    team.forEach((member, index) => {
        const card = document.createElement("div");
        card.className = "team-card";

        const img = document.createElement("img");
        img.src = member.sprite;
        img.alt = member.name;

        const info = document.createElement("div");
        info.innerHTML = `
        <strong style="text-transform: capitalize">${member.name}</strong><br>
        <span class="moves">Moves: ${member.moves.join(", ")}</span>
        `;

        card.appendChild(img);
        card.appendChild(info);

        teamList.appendChild(card);
    });
}

function addToTeam() {
    if (!currentPokemon) return;
    const selectedMoves = [
        move1.value,
        move2.value,
        move3.value,
        move4.value
    ];
    if (selectedMoves.includes("") || selectedMoves.includes(undefined)) return;

    const member = {
        name: currentPokemon.name,
        sprite: currentPokemon.sprites.front_default,
        moves: selectedMoves
    };

    if (team.length >= 6) return;

    team.push(member);
    renderTeam();
}


search.addEventListener("click", searchPokemon);
finder.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchPokemon();
});
addTeamBtn.addEventListener("click", addToTeam);

