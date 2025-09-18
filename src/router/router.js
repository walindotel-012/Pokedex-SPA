// Router SPA básico usando hash (#)
import Home from "../pages/Home.js";
import Favorites from "../pages/Favorites.js";

const routes = {
  "": Home,
  "#/favorites": Favorites,
};

export function router() {
  const app = document.querySelector("#app");
  const path = window.location.hash || "";
  app.innerHTML = "";
  const Page = routes[path];
  if (Page) {
    app.appendChild(Page());
  } else {
    app.innerHTML = "<h1 class='text-center text-red-500 mt-10'>Página no encontrada</h1>";
  }
}
