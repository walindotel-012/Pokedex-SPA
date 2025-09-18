(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const t of o)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function r(o){const t={};return o.integrity&&(t.integrity=o.integrity),o.referrerPolicy&&(t.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?t.credentials="include":o.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(o){if(o.ep)return;o.ep=!0;const t=r(o);fetch(o.href,t)}})();function p(){const e=document.createElement("nav");return e.className="bg-primary text-white p-4 flex justify-between items-center shadow-md",e.innerHTML=`
    <h1 class="text-xl font-bold">PokeDex</h1>
    <ul class="flex gap-4">
      <li><a href="#/" class="hover:text-gray-200 transition">Inicio</a></li>
      <li><a href="#/favorites" class="hover:text-gray-200 transition">Favoritos</a></li>
    </ul>
  `,e}async function h(e=20){const n=`https://pokeapi.co/api/v2/pokemon?limit=${e}`,o=(await(await fetch(n)).json()).results.map(async t=>{const s=await(await fetch(t.url)).json();return{name:s.name,image:s.sprites.other["official-artwork"].front_default,type:s.types.map(l=>l.type.name),ability:s.abilities[0]?.ability.name||"N/A"}});return Promise.all(o)}function u(e){const r=(JSON.parse(localStorage.getItem("favorites"))||[]).some(t=>t.name===e.name),a=document.createElement("div");return a.className="bg-white rounded-2xl shadow p-4 flex flex-col items-center hover:shadow-lg transition",a.innerHTML=`
    <img src="${e.image}" alt="${e.name}" class="w-24 h-24 object-contain mb-2" />
    <h2 class="text-lg font-bold text-primary capitalize">${e.name}</h2>
    <p class="text-sm text-textGray">Tipo: ${e.type.join(", ")}</p>
    <p class="text-sm text-textGray">Habilidad: ${e.ability}</p>
    <button class="mt-2 px-3 py-1 rounded transition ${r?"bg-secondary text-white":"bg-primary text-white hover:bg-secondary"}">
      ${r?"★ Favorito":"☆ Favorito"}
    </button>
  `,a.querySelector("button").addEventListener("click",()=>{let t=JSON.parse(localStorage.getItem("favorites"))||[];r?t=t.filter(i=>i.name!==e.name):t.push(e),localStorage.setItem("favorites",JSON.stringify(t)),window.location.reload()}),a}function y(){const e=document.createElement("div");e.appendChild(p());const n=document.createElement("div");n.className="p-4 flex flex-col gap-4 sm:flex-row sm:justify-between",n.innerHTML=`
    <input type="text" id="search" placeholder="Buscar por nombre..."
      class="border rounded p-2 w-full sm:w-1/3" />
    <select id="typeFilter" class="border rounded p-2 w-full sm:w-1/4">
      <option value="">Filtrar por tipo</option>
    </select>
    <select id="abilityFilter" class="border rounded p-2 w-full sm:w-1/4">
      <option value="">Filtrar por habilidad</option>
    </select>
  `,e.appendChild(n);const r=document.createElement("div");r.id="pokemonGrid",r.className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4",e.appendChild(r);let a=[];function o(){const t=document.querySelector("#search").value.toLowerCase(),i=document.querySelector("#typeFilter").value,s=document.querySelector("#abilityFilter").value;r.innerHTML="",a.filter(l=>l.name.toLowerCase().includes(t)&&(i?l.type.includes(i):!0)&&(s?l.ability===s:!0)).forEach(l=>{r.appendChild(u(l))})}return h(50).then(t=>{a=t;const i=[...new Set(t.flatMap(c=>c.type))],s=document.querySelector("#typeFilter");i.forEach(c=>{const d=document.createElement("option");d.value=c,d.textContent=c,s.appendChild(d)});const l=[...new Set(t.map(c=>c.ability))],f=document.querySelector("#abilityFilter");l.forEach(c=>{const d=document.createElement("option");d.value=c,d.textContent=c,f.appendChild(d)}),o()}),e.addEventListener("input",o),e.addEventListener("change",o),e}function g(){const e=document.createElement("div");e.appendChild(p());const n=document.createElement("div");n.className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4",e.appendChild(n);const r=JSON.parse(localStorage.getItem("favorites"))||[];return r.length===0?n.innerHTML="<p class='text-center text-gray-500 col-span-full'>No tienes favoritos aún</p>":r.forEach(a=>{n.appendChild(u(a))}),e}const v={"":y,"#/favorites":g};function m(){const e=document.querySelector("#app"),n=window.location.hash||"";e.innerHTML="";const r=v[n];r?e.appendChild(r()):e.innerHTML="<h1 class='text-center text-red-500 mt-10'>Página no encontrada</h1>"}window.addEventListener("load",m);window.addEventListener("hashchange",m);
