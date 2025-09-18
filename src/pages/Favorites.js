import Navbar from "../components/Navbar.js";
import PokemonCard from "../components/PokemonCard.js";

export default function Favorites() {
  const container = document.createElement("div");
  container.appendChild(Navbar());

  const grid = document.createElement("div");
  grid.className =
    "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4";
  container.appendChild(grid);

  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    grid.innerHTML =
      "<p class='text-center text-gray-500 col-span-full'>No tienes favoritos aún</p>";
  } else {
    favorites.forEach((pokemon) => {
      grid.appendChild(PokemonCard(pokemon));
    });
  }

  return container;
}
