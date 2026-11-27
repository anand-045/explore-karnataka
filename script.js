const destinations = [
  {
    name: "Hampi", category: "Heritage", region: "Vijayanagara legacy · Vijayanagara district",
    description: "Once the flourishing capital of the Vijayanagara Empire, Hampi is a remarkable landscape of temple complexes, stone chariots, royal enclosures and boulder-strewn hills.",
    history: "Hampi flourished under the Vijayanagara rulers, particularly during the 14th to 16th centuries. Its surviving monuments form part of a UNESCO World Heritage Site.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcQ7WM-vUECh-a5G9t1hxKWZV82nySUiI6Upt4ElSowQ&s=10",
    map: "Hampi, Karnataka, India", tag: "ANCIENT KINGDOMS"
  },
  {
    name: "Mysuru", category: "Heritage", region: "Royal heritage · Mysuru district",
    description: "A city of graceful avenues, palace architecture, vibrant markets and enduring cultural traditions, Mysuru carries the imprint of its royal past.",
    history: "Mysuru was the historic seat of the Wadiyar dynasty. The Mysore Palace, rebuilt in the early 20th century, remains one of the city's best-known landmarks.",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=82",
    map: "Mysore Palace, Mysuru, Karnataka, India", tag: "ROYAL KARNATAKA"
  },
  {
    name: "Coorg", category: "Nature", region: "Western Ghats · Kodagu district",
    description: "Mist-covered hills, coffee estates, forest trails and a distinctive local culture make Kodagu a memorable escape into the Western Ghats.",
    history: "Kodagu, often called Coorg, has a distinct Kodava heritage and a long association with coffee cultivation. Its landscapes are part of the biodiverse Western Ghats.",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=82",
    map: "Madikeri, Kodagu, Karnataka, India", tag: "HILL COUNTRY"
  },
  {
    name: "Gokarna", category: "Coastal", region: "Arabian Sea coast · Uttara Kannada district",
    description: "A laid-back coastal town where palm-fringed beaches meet a long-standing temple town atmosphere and dramatic stretches of shoreline.",
    history: "Gokarna is known for the Mahabaleshwar Temple and its place in Hindu pilgrimage traditions, as well as beaches along the Arabian Sea.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=82",
    map: "Gokarna, Karnataka, India", tag: "COASTAL STORIES"
  },
  {
    name: "Badami", category: "Heritage", region: "Chalukyan heritage · Bagalkot district",
    description: "Red sandstone cliffs frame cave temples, ancient carvings and a tranquil lake in this historic town of northern Karnataka.",
    history: "Badami served as the capital of the Early Chalukyas from the 6th century. Its rock-cut cave temples are celebrated for their early Chalukyan art and architecture.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSav9WxmK6Rw6yovqOyL7RJ8mgfI_HRcJ1hRDPPb3kx-Q&s=10",
    map: "Badami Cave Temples, Karnataka, India", tag: "STONE & SCRIPTURE"
  },
  {
    name: "Chikkamagaluru", category: "Nature", region: "Coffee country · Chikkamagaluru district",
    description: "A landscape of rolling coffee plantations, forested slopes and high mountain viewpoints beneath the Western Ghats.",
    history: "The region is closely associated with the history of coffee cultivation in India. The surrounding hills include Mullayanagiri, Karnataka's highest peak.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=82",
    map: "Chikkamagaluru, Karnataka, India", tag: "COFFEE & CLOUDS"
  },
  {
    name: "Belur", category: "Heritage", region: "Hoysala heritage · Hassan district",
    description: "Intricate stone sculpture and extraordinary temple craftsmanship make Belur an essential stop for lovers of art and architecture.",
    history: "The Chennakeshava Temple was commissioned by Hoysala king Vishnuvardhana in the 12th century. Belur's Hoysala monuments are part of a UNESCO World Heritage listing.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnXKOXdjG8lNtyTPhzPyr9cS3FqsQ-BmOcmpqjgH8UwQ&s=10",
    map: "Chennakeshava Temple, Belur, Karnataka, India", tag: "HOYSALA ART"
  },
  {
    name: "Dandeli", category: "Adventure", region: "Western Ghats · Uttara Kannada district",
    description: "Dense forests, the Kali River and rich wildlife create a setting for river experiences, nature walks and outdoor adventure.",
    history: "Dandeli sits within a biodiverse forest landscape in the Western Ghats. The Kali River and nearby protected areas are central to the region's nature tourism.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=82",
    map: "Dandeli, Karnataka, India", tag: "WILD KARNATAKA"
  },
  {
    name: "Murudeshwar", category: "Coastal", region: "Arabian Sea coast · Uttara Kannada district",
    description: "A striking coastal setting known for its towering Shiva statue, temple complex and views across the Arabian Sea.",
    history: "Murudeshwar is a prominent pilgrimage destination on Karnataka's coast. Its temple complex stands beside the sea near the town's shoreline.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=82",
    map: "Murudeshwar Temple, Karnataka, India", tag: "SEA & SPIRIT"
  },
  {
    name: "Jog Falls", category: "Nature", region: "Sharavathi River · Shivamogga district",
    description: "The Sharavathi River plunges dramatically over a rugged escarpment, creating one of India's best-known waterfall landscapes.",
    history: "Jog Falls is formed by the Sharavathi River and is among India's highest plunge waterfalls. Its appearance changes significantly with the monsoon and seasonal flow.",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=82",
    map: "Jog Falls, Karnataka, India", tag: "WATER & WONDER"
  },
  {
    name: "Srirangapatna", category: "Heritage", region: "Island town · Mandya district",
    description: "Set on an island in the Kaveri River, Srirangapatna brings together temple traditions, fortifications and the history of Mysore's rulers.",
    history: "Srirangapatna was the capital of Tipu Sultan's kingdom and the site of the 1799 siege. The town preserves important monuments from the period.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuQ6mkrX7eESZ95K16M4Su7BMbjRrVmoaVzLExOfmHgQ&s",
    map: "Srirangapatna, Karnataka, India", tag: "HISTORY ON AN ISLAND"
  },
  {
    name: "Nandi Hills", category: "Adventure", region: "Hill escape · Chikkaballapur district",
    description: "A hilltop retreat known for wide sunrise views, winding roads and a cooler landscape just beyond Bengaluru.",
    history: "Nandi Hills has long held strategic importance due to its elevated position. The hill area also contains historic fortifications and sites associated with Tipu Sultan.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=82",
    map: "Nandi Hills, Karnataka, India", tag: "ABOVE THE CLOUDS"
  }
];

const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const filterList = document.getElementById("filterList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("destinationDialog");
const dialogContent = document.getElementById("dialogContent");

let activeFilter = "All";

function mapsUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

function renderDestinations() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = destinations.filter(place => {
    const matchesFilter = activeFilter === "All" || place.category === activeFilter;
    const matchesSearch = `${place.name} ${place.category} ${place.region} ${place.description}`.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  });

  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "destination" : "destinations"}`;
  emptyState.hidden = filtered.length !== 0;

  grid.innerHTML = filtered.map(place => {
    const index = destinations.indexOf(place) + 1;
    return `
      <article class="destination-card">
        <div class="card-image-wrap">
          <img class="card-image" src="${place.image}" alt="${place.name}, Karnataka" loading="lazy">
          <span class="card-number">${String(index).padStart(2, "0")} / ${destinations.length}</span>
        </div>
        <div class="card-body">
          <div class="card-meta">${place.tag} · ${place.category}</div>
          <div class="card-title-row">
            <h3 class="card-title">${place.name}</h3>
            <button class="card-arrow" data-details="${place.name}" aria-label="Read about ${place.name}">↗</button>
          </div>
          <p class="card-description">${place.description}</p>
          <div class="card-links">
            <button data-details="${place.name}">READ THE STORY</button>
            <a href="${mapsUrl(place.map)}" target="_blank" rel="noopener noreferrer">VIEW LOCATION ↗</a>
          </div>
        </div>
      </article>`;
  }).join("");
}

function showDetails(name) {
  const place = destinations.find(item => item.name === name);
  if (!place) return;

  dialogContent.innerHTML = `
    <img class="dialog-image" src="${place.image}" alt="${place.name}, Karnataka">
    <div class="dialog-body">
      <div class="card-meta">${place.tag} · ${place.category}</div>
      <h2>${place.name}</h2>
      <p>${place.description}</p>
      <p>${place.history}</p>
      <div class="dialog-fact">${place.region.toUpperCase()}</div>
      <div class="dialog-actions">
        <a href="${mapsUrl(place.map)}" target="_blank" rel="noopener noreferrer">OPEN IN GOOGLE MAPS ↗</a>
        <a class="secondary" href="#destinations" id="dialogBack">BACK TO PLACES</a>
      </div>
    </div>`;
  dialog.showModal();
  const back = document.getElementById("dialogBack");
  back.addEventListener("click", () => dialog.close());
}

filterList.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterList.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderDestinations();
});

searchInput.addEventListener("input", renderDestinations);

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-details]");
  if (button) showDetails(button.dataset.details);
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.addEventListener("click", event => {
  if (event.target.matches("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});


document.getElementById("year").textContent = new Date().getFullYear();
renderDestinations();
