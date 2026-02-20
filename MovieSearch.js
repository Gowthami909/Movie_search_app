async function searchMovie() {
    const movieName = document.getElementById("movieInput").value.trim();
    const resultDiv = document.getElementById("movieResult");

    if (movieName === "") return;

    const apiKey = "e1144377"; // 🔁 Replace this
    const url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            resultDiv.innerHTML = "<p>Movie not found ❌</p>";
            return;
        }

        resultDiv.innerHTML = `
            <img src="${data.Poster}" alt="Poster">
            <h3>${data.Title} (${data.Year})</h3>
            <p>⭐ IMDb Rating: ${data.imdbRating}</p>
            <p>🎭 Genre: ${data.Genre}</p>
            <p>${data.Plot}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "<p>Error fetching data ⚠</p>";
    }
}
