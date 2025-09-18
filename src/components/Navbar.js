export default function Navbar() {
  const nav = document.createElement("nav");
  nav.className = "bg-primary text-white p-4 flex justify-between items-center shadow-md";

  nav.innerHTML = `
    <h1 class="text-xl font-bold">PokeDex</h1>
    <ul class="flex gap-4">
      <li><a href="#/" class="hover:text-gray-200 transition">Inicio</a></li>
      <li><a href="#/favorites" class="hover:text-gray-200 transition">Favoritos</a></li>
    </ul>
  `;
  return nav;
}
