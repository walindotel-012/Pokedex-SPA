export async function getPokemons(limit = 20) {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}`;
  const res = await fetch(url);
  const data = await res.json();

  // Procesamos cada Pokémon
  const promises = data.results.map(async (p) => {
    const pokeRes = await fetch(p.url);
    const pokeData = await pokeRes.json();

    return {
      name: pokeData.name,
      image: pokeData.sprites.other["official-artwork"].front_default,
      type: pokeData.types.map((t) => t.type.name),
      ability: pokeData.abilities[0]?.ability.name || "N/A",
    };
  });

  return Promise.all(promises);
}
