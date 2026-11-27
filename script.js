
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQEusvxCtEXwtOcnI9eNnVMoSlzqtwd9CRIfj4uKigIcw4iAbGW4sLiNk&s=10",
    map: "Mysore Palace, Mysuru, Karnataka, India", tag: "ROYAL KARNATAKA"
  },
  {
    name: "Coorg", category: "Nature", region: "Western Ghats · Kodagu district",
    description: "Mist-covered hills, coffee estates, forest trails and a distinctive local culture make Kodagu a memorable escape into the Western Ghats.",
    history: "Kodagu, often called Coorg, has a distinct Kodava heritage and a long association with coffee cultivation. Its landscapes are part of the biodiverse Western Ghats.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9WzRqkKauIaN5OiQPCSF9W9CTTpdQXNbX4E5p7kG6AQ&s=10",
    map: "Madikeri, Kodagu, Karnataka, India", tag: "HILL COUNTRY"
  },
  {
    name: "Gokarna", category: "Coastal", region: "Arabian Sea coast · Uttara Kannada district",
    description: "A laid-back coastal town where palm-fringed beaches meet a long-standing temple town atmosphere and dramatic stretches of shoreline.",
    history: "Gokarna is known for the Mahabaleshwar Temple and its place in Hindu pilgrimage traditions, as well as beaches along the Arabian Sea.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuC_xVsoSzjNxTg-2z1whjokTOsq0gp6XQAMHy-VJuYg&s=10",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv47LiJ1x5awCYKjuDwJcPxXMI7jOuCE7KUKzQAlJ3_Q&s=10",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtZV7ptNPs8pNtn2XRA_rDImN_cI19N58BFNgHMglf_Q&s=10",
    map: "Dandeli, Karnataka, India", tag: "WILD KARNATAKA"
  },
  {
    name: "Murudeshwar", category: "Coastal", region: "Arabian Sea coast · Uttara Kannada district",
    description: "A striking coastal setting known for its towering Shiva statue, temple complex and views across the Arabian Sea.",
    history: "Murudeshwar is a prominent pilgrimage destination on Karnataka's coast. Its temple complex stands beside the sea near the town's shoreline.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsUvV-FB7W0s8nSmHNAESTFK2cwDg24M7Sm4jWHMaK3w&s=10",
    map: "Murudeshwar Temple, Karnataka, India", tag: "SEA & SPIRIT"
  },
  {
    name: "Jog Falls", category: "Nature", region: "Sharavathi River · Shivamogga district",
    description: "The Sharavathi River plunges dramatically over a rugged escarpment, creating one of India's best-known waterfall landscapes.",
    history: "Jog Falls is formed by the Sharavathi River and is among India's highest plunge waterfalls. Its appearance changes significantly with the monsoon and seasonal flow.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbFEbVN7BCnKiPUN9beMRw5xCPC9BdRBFz36yndONMog&s=10",
    map: "Jog Falls, Karnataka, India", tag: "WATER & WONDER"
  },
  {
    name: "Srirangapatna", category: "Heritage", region: "Island town · Mandya district",
    description: "Set on an island in the Kaveri River, Srirangapatna brings together temple traditions, fortifications and the history of Mysore's rulers.",
    history: "Srirangapatna was the capital of Tipu Sultan's kingdom and the site of the 1799 siege. The town preserves important monuments from the period.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShIl51ZUlCPjKgX-1uUe8xZ9hh4k7-_pMgoc6uI0boXA&s=10",
    map: "Srirangapatna, Karnataka, India", tag: "HISTORY ON AN ISLAND"
  },
  {
    name: "Nandi Hills", category: "Adventure", region: "Hill escape · Chikkaballapur district",
    description: "A hilltop retreat known for wide sunrise views, winding roads and a cooler landscape just beyond Bengaluru.",
    history: "Nandi Hills has long held strategic importance due to its elevated position. The hill area also contains historic fortifications and sites associated with Tipu Sultan.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbB-4bStyUT2o8N6HG_PKdq8BmyJ_G1TunjRJN_JcI6Q&s=10",
    map: "Nandi Hills, Karnataka, India", tag: "ABOVE THE CLOUDS"
  },

  // Four new destinations for the CI/CD demonstration
  {
    name: "Basavakalyan", category: "Heritage", region: "Historic capital · Bidar district",
    description: "A historic town in northern Karnataka known for its fort, cultural legacy and association with the social reformer Basavanna.",
    history: "Basavakalyan, historically known as Kalyana, was an important centre during the Western Chalukya period. It is also closely associated with the 12th-century Sharana movement.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpqBly0DHBsQVCoV-JNryG9lJuGGijQ8GwmTTRAu9gaw&s=10",
    map: "Basavakalyan Fort, Karnataka, India", tag: "LEGACY OF KALYANA"
  },
  {
    name: "Bidar Fort", category: "Heritage", region: "Deccan heritage · Bidar district",
    description: "An imposing medieval fort with monumental gateways, palaces and historic structures that reflect the Deccan's layered past.",
    history: "Bidar became an important capital under the Bahmani Sultanate in the 15th century. The fort complex contains structures associated with the Bahmani and Barid Shahi periods.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvzT6ZkST7akTu0AXXI6h6o56WS0zZQYDioutL_CYFkw&s=10",
    map: "Bidar Fort, Bidar, Karnataka, India", tag: "DECCAN FORTRESS"
  },
  {
    name: "Aihole", category: "Heritage", region: "Early Chalukyan heritage · Bagalkot district",
    description: "A remarkable archaeological landscape of temples and stone monuments that reveal the evolution of early Indian temple architecture.",
    history: "Aihole was an important centre under the Early Chalukyas. Its many temples and monuments illustrate experiments in temple design from around the 6th century onward.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAFA62n0CwTN_yVGi50j8qZS5baR2f8GAMxII7amb_0g&s=10",
    map: "Aihole, Bagalkot, Karnataka, India", tag: "CRADLE OF ARCHITECTURE"
  },
  {
    name: "Pattadakal", category: "Heritage", region: "UNESCO heritage · Bagalkot district",
    description: "A celebrated group of temples where northern and southern Indian architectural styles meet in an extraordinary riverside setting.",
    history: "Pattadakal flourished under the Early Chalukyas and served as a ceremonial centre. Its group of monuments is recognised as a UNESCO World Heritage Site.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcEg7pLj1MNmn_Wo3b_g8alnxlMLYUiT5I2W5UMvJarg&s=10",
    map: "Pattadakal, Karnataka, India", tag: "A UNESCO LEGACY"
  }
];

const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const filterList = document.getElementById("filterList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("destinationDialog");
const dialogContent = document.getElementById("dialogContent");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

let activeFilter = "All";

function mapsUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

function renderDestinations() {
  const term = searchInput.value.trim().toLowerCase();

  const filtered = destinations.filter(place => {
    const matchesFilter =
      activeFilter === "All" || place.category === activeFilter;

    const matchesSearch =
      `${place.name} ${place.category} ${place.region} ${place.description}`
        .toLowerCase()
        .includes(term);

    return matchesFilter && matchesSearch;
  });

  resultCount.textContent =
    `${filtered.length} ${filtered.length === 1 ? "destination" : "destinations"}`;

  emptyState.hidden = filtered.length !== 0;

  grid.innerHTML = filtered.map(place => {
    const index = destinations.indexOf(place) + 1;

    return `
      <article class="destination-card">
        <button
          class="card-image-wrap image-open"
          type="button"
          data-details="${place.name}"
          aria-label="View the story of ${place.name}"
        >
          <img
            class="card-image"
            src="${place.image}"
            alt="${place.name}, Karnataka"
            loading="lazy"
          >
          <span class="card-number">
            ${String(index).padStart(2, "0")} / ${destinations.length}
          </span>
          <span class="image-hint">EXPLORE STORY ↗</span>
        </button>

        <div class="card-body">
          <div class="card-meta">${place.tag} · ${place.category}</div>

          <div class="card-title-row">
            <h3 class="card-title">${place.name}</h3>
            <button
              class="card-arrow"
              type="button"
              data-details="${place.name}"
              aria-label="Read about ${place.name}"
            >↗</button>
          </div>

          <p class="card-description">${place.description}</p>

          <div class="card-links">
            <button type="button" data-details="${place.name}">
              READ THE STORY
            </button>
            <a
              href="${mapsUrl(place.map)}"
              target="_blank"
              rel="noopener noreferrer"
            >VIEW LOCATION ↗</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function showDetails(name) {
  const place = destinations.find(item => item.name === name);
  if (!place) return;

  dialogContent.innerHTML = `
    <img
      class="dialog-image"
      src="${place.image}"
      alt="${place.name}, Karnataka"
    >

    <div class="dialog-body">
      <div class="card-meta">${place.tag} · ${place.category}</div>
      <h2>${place.name}</h2>
      <p>${place.description}</p>
      <p>${place.history}</p>

      <div class="dialog-fact">${place.region.toUpperCase()}</div>

      <div class="dialog-actions">
        <a
          href="${mapsUrl(place.map)}"
          target="_blank"
          rel="noopener noreferrer"
        >OPEN IN GOOGLE MAPS ↗</a>

        <button class="secondary" type="button" id="dialogBack">
          BACK TO PLACES
        </button>
      </div>
    </div>
  `;

  dialog.showModal();

  document.getElementById("dialogBack").addEventListener("click", () => {
    dialog.close();
  });
}

// Category filter
filterList.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  filterList.querySelectorAll(".filter-chip").forEach(chip => {
    chip.classList.toggle("active", chip === button);
  });

  renderDestinations();
});

// Search
searchInput.addEventListener("input", renderDestinations);

// Clicking an image, arrow or Read the Story opens the same popup
grid.addEventListener("click", event => {
  const trigger = event.target.closest("[data-details]");
  if (trigger) showDetails(trigger.dataset.details);
});

// Popup controls
document.getElementById("dialogClose").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && dialog.open) dialog.close();

  // Ctrl + K or Cmd + K focuses the destination search
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Initial render
renderDestinations();
