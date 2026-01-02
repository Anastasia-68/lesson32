const API_KEY = "7e8cd5f3";
const API_URL = "https://www.omdbapi.com/";

const contentBlock = document.getElementById("movie-content");

async function loadMovieDetails() {
    // Получаем ID из адреса: ?id=tt12345
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = urlParams.get('id');

    if (!movieId) {
        contentBlock.innerHTML = "<h1>Фильм не выбран</h1><a href='index.html'>Назад</a>";
        return;
    }

    try {
        const response = await fetch(`${API_URL}?apikey=${API_KEY}&i=${movieId}&plot=full`);
        const movie = await response.json();

        if (movie.Response === "False") {
            contentBlock.innerHTML = "<h1>Фильм не найден</h1>";
            return;
        }

        // Рисуем страницу
        contentBlock.innerHTML = `
            <div class="movie-full-view">
                <div class="poster-side">
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/400"}" alt="Постер">
                </div>
                <div class="info-side">
                    <h1>${movie.Title}</h1>
                    <p><strong>Год:</strong> ${movie.Year}</p>
                    <p><strong>Рейтинг:</strong> ⭐ ${movie.imdbRating}</p>
                    <p><strong>Сюжет:</strong> ${movie.Plot}</p>
                    <p><strong>Актеры:</strong> ${movie.Actors}</p>
                    <button onclick="window.location.href='index.html'" class="back-btn">← Назад к поиску</button>
                </div>
            </div>
        `;
    } catch (error) {
        contentBlock.innerHTML = "<h1>Ошибка загрузки</h1>";
    }
}

loadMovieDetails();