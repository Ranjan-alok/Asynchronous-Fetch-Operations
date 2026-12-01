
const API_URL = "https://rickandmortyapi.com/api/character";

const characterContainer = document.getElementById("characterContainer");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

let currentPage = 1;
let totalPages = 1;
let currentSearch = "";

// Fetch characters from API
async function fetchCharacters(page = 1, name = "") {

    message.textContent = "Loading characters...";
    characterContainer.innerHTML = "";

    try {
        const url = `${API_URL}?page=${page}&name=${encodeURIComponent(name)}`;

        const response = await fetch(url);

        // Check API response
        if (!response.ok) {
            throw new Error("Characters not found!");
        }

        const data = await response.json();

        currentPage = page;
        totalPages = data.info.pages;

        displayCharacters(data.results);

        message.textContent = `Found ${data.info.count} characters`;

        updatePagination();

    } catch (error) {

        message.textContent = error.message;
        characterContainer.innerHTML = `
            <p>No characters found. Try another search!</p>
        `;

        totalPages = 1;
        updatePagination();
    }
}

// Display characters as cards
function displayCharacters(characters) {

    characterContainer.innerHTML = "";

    characters.forEach(character => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">

            <div class="card-content">

                <h2>${character.name}</h2>

                <p class="status">
                    ● ${character.status}
                </p>

                <p>
                    <strong>Species:</strong>
                    ${character.species}
                </p>

                <p>
                    <strong>Gender:</strong>
                    ${character.gender}
                </p>

                <p>
                    <strong>Origin:</strong>
                    ${character.origin.name}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${character.location.name}
                </p>

            </div>
        `;

        characterContainer.appendChild(card);
    });
}

// Search characters
searchBtn.addEventListener("click", () => {

    currentSearch = searchInput.value.trim();

    fetchCharacters(1, currentSearch);
});

// Search when Enter is pressed
searchInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        currentSearch = searchInput.value.trim();
        fetchCharacters(1, currentSearch);
    }
});

// Next page
nextBtn.addEventListener("click", () => {

    if (currentPage < totalPages) {
        fetchCharacters(currentPage + 1, currentSearch);
    }
});

// Previous page
prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {
        fetchCharacters(currentPage - 1, currentSearch);
    }
});

// Update pagination buttons
function updatePagination() {

    pageNumber.textContent = `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage >= totalPages;
}

// Initial API call
fetchCharacters();
