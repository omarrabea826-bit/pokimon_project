const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");

searchBtn.addEventListener("click", searchPokemon);

// Map each Pokemon type to a display color
const typeColors = {
    water: "blue",
    fire: "orange"
};

function searchPokemon() {
    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name";
        return;
    }

    message.textContent = "Searching for " + name;
    pokemonList.innerHTML = "";

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokemon not found");
            }
            return response.json();
        })
        .then(data => {
            // Read the type names from the API response
            const types = data.types.map(t => t.type.name);

            // Log the types to the console
            console.log("Pokemon:", data.name, "Type:", types.join(", "));

            message.textContent = "Found: " + data.name;

            // Show the picture
            const img = document.createElement("img");
            img.src = data.sprites.front_default;
            img.alt = data.name;
            pokemonList.appendChild(img);

            // Show each type in its color
            types.forEach(type => {
                const p = document.createElement("p");
                p.textContent = "Type: " + type;
                p.style.color = typeColors[type] || "black";
                p.style.fontWeight = "bold";
                pokemonList.appendChild(p);
            });
        })
        .catch(error => {
            console.log(error);
            message.textContent = "Search failed";
        });
}