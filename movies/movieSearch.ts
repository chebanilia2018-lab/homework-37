const API_KEY: string = "4b168659"

interface Movie {
  Title: string
  Year: string
  Poster: string
  Type: string
}

interface MovieResponse {
  Search: Movie[]
  Response: string
  Error?: string
}

const input = document.getElementById("searchField") as HTMLInputElement
const moviesBox = document.getElementById("movies") as HTMLElement
const message = document.getElementById("message") as HTMLElement
const loader = document.getElementById("loader") as HTMLElement
const errorText = document.getElementById("errorText") as HTMLElement

input.addEventListener("input", handleInput)

async function handleInput(event: Event): Promise<void> {

  const element = event.target as HTMLInputElement
  const text: string = element.value.trim()

  moviesBox.innerHTML = ""
  errorText.classList.add("hidden")

  if (text.length < 3) {
    message.textContent = "Type at least 3 letters"
    message.classList.remove("hidden")
    return
  }

  message.classList.add("hidden")

  const movies: Movie[] = await loadMovies(text)

  if (!movies.length) {
    message.textContent = "No movies found"
    message.classList.remove("hidden")
    return
  }

  showMovies(movies)

}

async function loadMovies(search: string): Promise<Movie[]> {

  loader.classList.remove("hidden")

  let result: Movie[] = []

  try {

    const response: Response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
    )

    const data: MovieResponse = await response.json()

    if (data.Response === "False") {
      throw new Error(data.Error)
    }

    result = data.Search

  } catch (error) {

    const err = error as Error
    errorText.textContent = err.message
    errorText.classList.remove("hidden")

  } finally {

    loader.classList.add("hidden")

  }

  return result
}

function showMovies(movies: Movie[]): void {

  const sorted: Movie[] = [...movies].sort((a, b) => {
    return Number(a.Year) - Number(b.Year)
  })

  sorted.forEach(movie => {

    let poster = movie.Poster

    if (!poster || poster === "N/A") {
      poster = "https://via.placeholder.com/300x450?text=No+Image"
    }

    const card = `
    <div class="movie-card">
        <img src="${poster}">
        <h3>${movie.Title}</h3>
        <p>Year: ${movie.Year}</p>
        <p>Type: ${movie.Type}</p>
    </div>
    `

    moviesBox.innerHTML += card

  })

}