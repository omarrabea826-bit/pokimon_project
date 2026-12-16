const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");

searchBtn.addEventListener("click", searchPokemon);

function searchPokemon() {

    const name = searchInput.value;

    message.textContent = "Searching for " + name;

    console.log(name);
}