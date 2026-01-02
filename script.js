const API_KEY = "7e8cd5f3";
const API_URL = "https://www.omdbapi.com/";

const searchInput = document.getElementById("searchInput");
const moviesContainer = document.getElementById("movies");

let debounceTimer;

async function searchMovies(query) {
    if (query.length < 2) {
        moviesContainer.innerHTML = "";
        return;
    }

    try {
        const response = await fetch(`${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
        const data = await response.json();

        moviesContainer.innerHTML = "";

        if (data.Response === "False") {
            moviesContainer.innerHTML = `<p class="error">Ничего не найдено</p>`;
            return;
        }

        data.Search.forEach(movie => {
            const movieCard = document.createElement("div");
            movieCard.className = "movie-card";
            movieCard.innerHTML = `
                <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=Нет+фото"}">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
            `;

            // ПЕРЕХОД: Передаем ID фильма в URL
            movieCard.addEventListener("click", () => {
                window.location.href = `movie.html?id=${movie.imdbID}`;
            });

            moviesContainer.appendChild(movieCard);
        });
    } catch (error) {
        moviesContainer.innerHTML = `<p class="error">Ошибка сети</p>`;
    }
}

searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        searchMovies(searchInput.value.trim());
    }, 500);
});