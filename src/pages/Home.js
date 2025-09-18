import Navbar from "../components/Navbar.js";
import { getPokemons } from "../utils/api.js";
import PokemonCard from "../components/PokemonCard.js";

export default function Home() {
  const container = document.createElement("div");
  container.appendChild(Navbar());

  // Sección filtros
  const filters = document.createElement("div");
  filters.className =
    "p-4 flex flex-col gap-4 sm:flex-row sm:justify-between";

  filters.innerHTML = `
    <input type="text" id="search" placeholder="Buscar por nombre..."
      class="border rounded p-2 w-full sm:w-1/3" />
    <select id="typeFilter" class="border rounded p-2 w-full sm:w-1/4">
      <option value="">Filtrar por tipo</option>
    </select>
    <select id="abilityFilter" class="border rounded p-2 w-full sm:w-1/4">
      <option value="">Filtrar por habilidad</option>
    </select>
  `;
  container.appendChild(filters);

  // Grid de cards
  const grid = document.createElement("div");
  grid.id = "pokemonGrid";
  grid.className =
    "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4";
  container.appendChild(grid);

  // Estado global local
  let allPokemons = [];

  // Función para renderizar con filtros
  function renderPokemons() {
    const search = document.querySelector("#search").value.toLowerCase();
    const type = document.querySelector("#typeFilter").value;
    const ability = document.querySelector("#abilityFilter").value;

    grid.innerHTML = "";

    allPokemons
      .filter((p) =>
        p.name.toLowerCase().includes(search) &&
        (type ? p.type.includes(type) : true) &&
        (ability ? p.ability === ability : true)
      )
      .forEach((pokemon) => {
        grid.appendChild(PokemonCard(pokemon));
      });
  }

  // Obtener Pokémon y poblar selectores
  getPokemons(50).then((pokemons) => {
    allPokemons = pokemons;

    // Poblar filtros de tipo
    const types = [...new Set(pokemons.flatMap((p) => p.type))];
    const typeSelect = document.querySelector("#typeFilter");
    types.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      typeSelect.appendChild(opt);
    });

    // Poblar filtros de habilidad
    const abilities = [...new Set(pokemons.map((p) => p.ability))];
    const abilitySelect = document.querySelector("#abilityFilter");
    abilities.forEach((a) => {
      const opt = document.createElement("option");
      opt.value = a;
      opt.textContent = a;
      abilitySelect.appendChild(opt);
    });

    renderPokemons();
  });

  // Eventos
  container.addEventListener("input", renderPokemons);
  container.addEventListener("change", renderPokemons);

  return container;
}
