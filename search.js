const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const title = searchInput.value.trim();

        if (title) {
            window.location.href =
                `movie.html?title=${encodeURIComponent(title)}`;
        }
    }
});
