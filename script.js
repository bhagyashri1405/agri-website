const crops = [
  { name: "Rice", season: "Kharif", soil: "Clay or clay loam", water: "High" },
  { name: "Wheat", season: "Rabi", soil: "Well-drained loam", water: "Medium" },
  { name: "Maize", season: "Kharif", soil: "Fertile sandy loam", water: "Medium" },
  { name: "Cotton", season: "Kharif", soil: "Black soil", water: "Medium" },
  { name: "Soybean", season: "Kharif", soil: "Well-drained loam", water: "Medium" },
  { name: "Chickpea", season: "Rabi", soil: "Sandy loam", water: "Low" },
  { name: "Onion", season: "Rabi", soil: "Loose, fertile loam", water: "Medium" },
  { name: "Sugarcane", season: "Annual", soil: "Deep rich loam", water: "High" }
];

// Crops page only
if (document.getElementById("cropList")) {
  const list = document.getElementById("cropList");
  const search = document.getElementById("search");
  const season = document.getElementById("season");
  
  function showCrops() {
    const text = search.value.trim().toLowerCase();
    const found = crops.filter(c =>
      c.name.toLowerCase().includes(text) &&
      (season.value === "All" || c.season === season.value));
    list.innerHTML = found.map(c => `
      <article class="card">
        <h3>${c.name}</h3>
        <p>Season: ${c.season}</p>
        <p>Soil: ${c.soil}</p>
        <p>Water need: ${c.water}</p>
      </article>`).join("");
    document.getElementById("empty").hidden = found.length > 0;
  }
  search.addEventListener("input", showCrops);
  season.addEventListener("change", showCrops);
  showCrops();
}

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open"));
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});

// Contact page only. Demo form: there is no server, so nothing is sent
if (document.getElementById("form")) {
  document.getElementById("form").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("status").textContent =
      "Form looks complete. This demo does not send messages yet.";
    e.target.reset();
  });
}
