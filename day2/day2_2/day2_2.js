
const API_URL = "https://rickandmortyapi.com/api/character";

const characterContainer = document.getElementById("characterContainer");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
const toastIcon = document.getElementById("toastIcon");

let currentPage = 1;
let totalPages = 1;
let currentSearch = "";
let toastTimer;

// Toast notification function
function showToast(text, type = "success") {

    clearTimeout(toastTimer);

    toastMessage.textContent = text;
    toast.className = "toast";

    if (type === "error") {
        toast.classList.add("error");
        toastIcon.textContent = "✕";
    } else {
        toastIcon.textContent = "✓";
    }

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Skeleton loading effect
function showSkeleton() {

    characterContainer.innerHTML = "";

    for (let i = 0; i < 8; i++) {

        const skeleton = document.createElement("div");

        skeleton.className = "skeleton";

        characterContainer.appendChild(skeleton);
    }
}

// Fetch API data
async function fetchCharacters(page = 1, name = "") {

    message.textContent = "Loading characters...";

    showSkeleton();

    try {

        const url =
            `${API_URL}?page=${page}&name=${encodeURIComponent(name)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("No characters found!");
        }

        const data = await response.json();

        currentPage = page;
        totalPages = data.info.pages;

        displayCharacters(data.results);

        message.textContent =
            `Showing ${data.results.length} characters`;

        updatePagination();

        showToast("Characters loaded successfully!");

    } catch (error) {

        characterContainer.innerHTML = "";

        message.textContent = error.message;

        totalPages = 1;
        currentPage = 1;

        updatePagination();

        showToast(error.message, "error");
    }
}

// Create character card
function displayCharacters(characters) {

    characterContainer.innerHTML = "";

    characters.forEach((character, index) => {

        const card = document.createElement("div");

        card.className = "card";
        card.style.animationDelay = `${index * 60}ms`;

        const img = document.createElement("img");

        img.src = character.image;
        img.alt = character.name;

        img.addEventListener("load", () => {
            img.classList.add("loaded");
        });

        const content = document.createElement("div");

        content.className = "card-content";

        const heading = document.createElement("h2");
        heading.textContent = character.name;

        const status = document.createElement("p");
        status.className = "status";
        status.textContent = `● ${character.status}`;

        const species = document.createElement("p");
        species.textContent = `Species: ${character.species}`;

        const gender = document.createElement("p");
        gender.textContent = `Gender: ${character.gender}`;

        const origin = document.createElement("p");
        origin.textContent = `Origin: ${character.origin.name}`;

        const location = document.createElement("p");
        location.textContent = `Location: ${character.location.name}`;

        content.append(
            heading,
            status,
            species,
            gender,
            origin,
            location
        );

        card.append(img, content);

        characterContainer.appendChild(card);
    });
}

// Search functionality
function searchCharacters() {

    currentSearch = searchInput.value.trim();

    fetchCharacters(1, currentSearch);

}

// Pagination
function updatePagination() {

    pageNumber.textContent =
        `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage >= totalPages;
}

// Event listeners
searchBtn.addEventListener("click", searchCharacters);

searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchCharacters();
    }

});

nextBtn.addEventListener("click", () => {

    if (currentPage < totalPages) {
        fetchCharacters(currentPage + 1, currentSearch);
    }

});

prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {
        fetchCharacters(currentPage - 1, currentSearch);
    }

});

// Initial API request
fetchCharacters();
