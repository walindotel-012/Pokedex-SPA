export default function PokemonCard(pokemon) {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const isFavorite = favorites.some((f) => f.name === pokemon.name);

  const card = document.createElement("div");
  card.className =
    "bg-white rounded-2xl shadow p-4 flex flex-col items-center hover:shadow-lg transition";

  card.innerHTML = `
    <img src="${pokemon.image}" alt="${pokemon.name}" class="w-24 h-24 object-contain mb-2" />
    <h2 class="text-lg font-bold text-primary capitalize">${pokemon.name}</h2>
    <p class="text-sm text-textGray">Tipo: ${pokemon.type.join(", ")}</p>
    <p class="text-sm text-textGray">Habilidad: ${pokemon.ability}</p>
    <button class="mt-2 px-3 py-1 rounded transition ${
      isFavorite
        ? "bg-secondary text-white"
        : "bg-primary text-white hover:bg-secondary"
    }">
      ${isFavorite ? "★ Favorito" : "☆ Favorito"}
    </button>
  `;

  // Evento para agregar/remover favoritos
  const button = card.querySelector("button");
  button.addEventListener("click", () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (isFavorite) {
      favs = favs.filter((f) => f.name !== pokemon.name);
    } else {
      favs.push(pokemon);
    }
    localStorage.setItem("favorites", JSON.stringify(favs));
    window.location.reload();
  });

  return card;
}
