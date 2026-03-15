const API_KEY = "4b168659";
const input = document.getElementById("searchField");
const moviesBox = document.getElementById("movies");
const message = document.getElementById("message");
const loader = document.getElementById("loader");
const errorText = document.getElementById("errorText");
input.addEventListener("input", handleInput);
async function handleInput(event) {
    const element = event.target;
    const text = element.value.trim();
    moviesBox.innerHTML = "";
    errorText.classList.add("hidden");
    if (text.length < 3) {
        message.textContent = "Type at least 3 letters";
        message.classList.remove("hidden");
        return;
    }
    message.classList.add("hidden");
    const movies = await loadMovies(text);
    if (!movies.length) {
        message.textContent = "No movies found";
        message.classList.remove("hidden");
        return;
    }
    showMovies(movies);
}
async function loadMovies(search) {
    loader.classList.remove("hidden");
    let result = [];
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`);
        const data = await response.json();
        if (data.Response === "False") {
            throw new Error(data.Error);
        }
        result = data.Search;
    }
    catch (error) {
        const err = error;
        errorText.textContent = err.message;
        errorText.classList.remove("hidden");
    }
    finally {
        loader.classList.add("hidden");
    }
    return result;
}
function showMovies(movies) {
    const sorted = [...movies].sort((a, b) => {
        return Number(a.Year) - Number(b.Year);
    });
    sorted.forEach(movie => {
        let poster = movie.Poster;
        if (!poster || poster === "N/A") {
            poster = "https://via.placeholder.com/300x450?text=No+Image";
        }
        const card = `
    <div class="movie-card">
        <img src="${poster}">
        <h3>${movie.Title}</h3>
        <p>Year: ${movie.Year}</p>
        <p>Type: ${movie.Type}</p>
    </div>
    `;
        moviesBox.innerHTML += card;
    });
}
export {};
//# sourceMappingURL=movieSearch.js.map