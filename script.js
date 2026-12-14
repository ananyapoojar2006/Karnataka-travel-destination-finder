const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("detailModal");
const toast = document.getElementById("toast");

let activeCategory = "all";
let currentDestination = null;
let savedIds = JSON.parse(localStorage.getItem("wanderlySaved") || "[]");
let showingSaved = false;
let toastTimer;

function saveToStorage() {
  localStorage.setItem("wanderlySaved", JSON.stringify(savedIds));
  document.getElementById("savedCount").textContent = savedIds.length;
}

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function toggleSaved(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(savedId => savedId !== id);
    notify("Removed from your saved places.");
  } else {
    savedIds.push(id);
    notify("Destination saved for later!");
  }
  saveToStorage();
  renderDestinations();
  if (currentDestination && currentDestination.id === id) updateModalSaveButton();
}

function destinationCard(place) {
  const isSaved = savedIds.includes(place.id);
  return `
    <article class="destination-card" data-id="${place.id}" tabindex="0" aria-label="View ${place.name} details">
      <div class="card-image-wrap">
        <img class="card-image" src="${place.image}" alt="${place.name}, ${place.country}" loading="lazy"
          onerror="this.src='https://placehold.co/800x900/e8eee8/214f43?text=Explore+${encodeURIComponent(place.name)}'">
        <span class="card-tag">${place.category.toUpperCase()}</span>
        <button class="favorite-button ${isSaved ? "saved" : ""}" data-favorite="${place.id}" aria-label="${isSaved ? "Remove" : "Save"} ${place.name}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <div class="card-info">
        <p class="card-location">${place.location}</p>
        <div class="card-title-row"><h3 class="card-title">${place.name}</h3><span class="card-arrow">↗</span></div>
        <p class="card-description">${place.short}</p>
      </div>
    </article>`;
}

function renderDestinations() {
  const query = searchInput.value.trim().toLowerCase();
  const category = activeCategory;
  let filtered = destinations.filter(place => {
    const matchesText = `${place.name} ${place.country} ${place.district} ${place.region} ${place.location} ${place.short} ${place.description}`.toLowerCase().includes(query);
    const matchesCategory = category === "all" || place.category === category;
    const matchesSaved = !showingSaved || savedIds.includes(place.id);
    return matchesText && matchesCategory && matchesSaved;
  });

  grid.innerHTML = filtered.map(destinationCard).join("");
  resultCount.textContent = `${filtered.length} destination${filtered.length === 1 ? "" : "s"}${showingSaved ? " saved" : ""}`;
  emptyState.classList.toggle("hidden", filtered.length !== 0);
  grid.classList.toggle("hidden", filtered.length === 0);
  document.getElementById("savedButton").innerHTML = `♡ <span>Saved</span> <b id="savedCount">${savedIds.length}</b>`;
  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.category === activeCategory);
  });
}

function openDetails(id) {
  currentDestination = destinations.find(place => place.id === Number(id));
  if (!currentDestination) return;
  document.getElementById("modalImage").style.backgroundImage = `url("${currentDestination.image}")`;
  document.getElementById("modalCategory").textContent = `${currentDestination.category} DESTINATION`;
  document.getElementById("modalTitle").textContent = currentDestination.name;
  document.getElementById("modalLocation").textContent = currentDestination.location;
  document.getElementById("modalDescription").textContent = currentDestination.description;
  document.getElementById("modalBestTime").textContent = currentDestination.bestTime;
  document.getElementById("modalBudget").textContent = currentDestination.budget;
  updateModalSaveButton();
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function updateModalSaveButton() {
  const saved = savedIds.includes(currentDestination.id);
  document.getElementById("modalSave").innerHTML = saved ? "♥ Saved to favourites" : "♡ Save destination";
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("filterChips").addEventListener("click", event => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  activeCategory = chip.dataset.category;
  categorySelect.value = activeCategory;
  renderDestinations();
});

categorySelect.addEventListener("change", () => {
  activeCategory = categorySelect.value;
  renderDestinations();
});

document.getElementById("searchButton").addEventListener("click", () => {
  const q = searchInput.value.trim().toLowerCase();
  const exact = q && destinations.find(d => d.name.toLowerCase() === q);
  if (exact) { window.location.href = `detail.html?id=${exact.id}`; return; }
  showingSaved = false;
  renderDestinations();
  document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("keydown", event => {
  if (event.key !== "Enter") return;
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return;
  const exact = destinations.find(d => d.name.toLowerCase() === q);
  const matches = destinations.filter(d => `${d.name} ${d.district}`.toLowerCase().includes(q));
  const target = exact || (matches.length === 1 ? matches[0] : null);
  if (target) window.location.href = `detail.html?id=${target.id}`;
});

searchInput.addEventListener("input", () => {
  showingSaved = false;
  renderDestinations();
});

grid.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    event.stopPropagation();
    toggleSaved(Number(favorite.dataset.favorite));
    return;
  }
  const card = event.target.closest(".destination-card");
  if (card) window.location.href = `detail.html?id=${card.dataset.id}`;
});

grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("destination-card")) {
    event.preventDefault();
    window.location.href = `detail.html?id=${event.target.dataset.id}`;
  }
});

document.getElementById("savedButton").addEventListener("click", () => {
  showingSaved = !showingSaved;
  if (showingSaved) {
    activeCategory = "all";
    categorySelect.value = "all";
    searchInput.value = "";
    notify("Showing your saved destinations.");
  } else {
    notify("Showing all destinations.");
  }
  renderDestinations();
  document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
document.getElementById("modalSave").addEventListener("click", () => {
  if (currentDestination) toggleSaved(currentDestination.id);
});
document.getElementById("clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "all";
  activeCategory = "all";
  showingSaved = false;
  renderDestinations();
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

saveToStorage();
renderDestinations();
