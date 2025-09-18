import "./assets/style.css";
import { router } from "./router/router.js";

// Ejecutar router al cargar y cambiar hash
window.addEventListener("load", router);
window.addEventListener("hashchange", router);
