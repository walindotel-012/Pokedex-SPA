(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const t of r)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function o(r){const t={};return r.integrity&&(t.integrity=r.integrity),r.referrerPolicy&&(t.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?t.credentials="include":r.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(r){if(r.ep)return;r.ep=!0;const t=o(r);fetch(r.href,t)}})();function d(){const e=document.createElement("nav");return e.className="bg-primary text-white p-4 flex justify-between items-center shadow-md",e.innerHTML=`
    <h1 class="text-xl font-bold">PokeDex</h1>
    <ul class="flex gap-4">
      <li><a href="#/" class="hover:text-gray-200 transition">Inicio</a></li>
      <li><a href="#/favorites" class="hover:text-gray-200 transition">Favoritos</a></li>
    </ul>
  `,e}async function f(e=50){const n=`https://pokeapi.co/api/v2/pokemon?limit=${e}`,r=(await(await fetch(n)).json()).results.map(async t=>{const s=await(await fetch(t.url)).json();return{name:s.name,image:s.sprites.other["official-artwork"].front_default,type:s.types.map(l=>l.type.name),ability:s.abilities[0]?.ability.name||"N/A"}});return Promise.all(r)}function p(e){const o=(JSON.parse(localStorage.getItem("favorites"))||[]).some(t=>t.name===e.name),a=document.createElement("div");return a.className="bg-white rounded-2xl shadow p-4 flex flex-col items-center hover:shadow-lg transition",a.innerHTML=`
    <img src="${e.image}" alt="${e.name}" class="w-24 h-24 object-contain mb-2" />
    <h2 class="text-lg font-bold text-primary capitalize">${e.name}</h2>
    <p class="text-sm text-textGray">Tipo: ${e.type.join(", ")}</p>
    <p class="text-sm text-textGray">Habilidad: ${e.ability}</p>
    <button class="mt-2 px-3 py-1 rounded transition ${o?"bg-secondary text-white":"bg-primary text-white hover:bg-secondary"}">
      ${o?"★ Favorito":"☆ Favorito"}
    </button>
  `,a.querySelector("button").addEventListener("click",()=>{let t=JSON.parse(localStorage.getItem("favorites"))||[];o?t=t.filter(i=>i.name!==e.name):t.push(e),localStorage.setItem("favorites",JSON.stringify(t)),window.location.reload()}),a}function h(){const e=document.createElement("div");e.appendChild(d());const n=document.createElement("div");n.className="p-4 flex flex-col gap-4 sm:flex-row sm:justify-between",n.innerHTML=`
    <input type="text" id="search" placeholder="Buscar por nombre..."
      class="border rounded p-2 w-full sm:w-1/3" />
    <select id="typeFilter" class="border rounded p-2 w-full sm:w-1/4">
      <option value="">Filtrar por tipo</option>
    </select>
    <select id="abilityFilter" class="border rounded p-2 w-full sm:w-1/4">
      <option value="">Filtrar por habilidad</option>
    </select>
  `,e.appendChild(n);const o=document.createElement("div");o.id="pokemonGrid",o.className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4",e.appendChild(o);let a=[];function r(){const t=document.querySelector("#search").value.toLowerCase(),i=document.querySelector("#typeFilter").value,s=document.querySelector("#abilityFilter").value;o.innerHTML="",a.filter(l=>l.name.toLowerCase().includes(t)&&(i?l.type.includes(i):!0)&&(s?l.ability===s:!0)).forEach(l=>o.appendChild(p(l)))}return f().then(t=>{a=t;const i=[...new Set(t.flatMap(c=>c.type))],s=document.querySelector("#typeFilter");i.forEach(c=>s.appendChild(new Option(c,c)));const l=[...new Set(t.map(c=>c.ability))],m=document.querySelector("#abilityFilter");l.forEach(c=>m.appendChild(new Option(c,c))),r()}),e.addEventListener("input",r),e.addEventListener("change",r),e}function y(){const e=document.createElement("div");e.appendChild(d());const n=document.createElement("div");n.className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4",e.appendChild(n);const o=JSON.parse(localStorage.getItem("favorites"))||[];return o.length===0?n.innerHTML="<p class='text-center text-gray-500 col-span-full'>No tienes favoritos aún</p>":o.forEach(a=>n.appendChild(p(a))),e}const g={"":h,"#/favorites":y};function u(){const e=document.querySelector("#app"),n=window.location.hash||"";e.innerHTML="";const o=g[n];o?e.appendChild(o()):e.innerHTML="<h1 class='text-center text-red-500 mt-10'>Página no encontrada</h1>"}window.addEventListener("load",u);window.addEventListener("hashchange",u);
