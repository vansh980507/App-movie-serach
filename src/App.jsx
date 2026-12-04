import { useState } from "react"
import "./App.css"


function App() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchMovie(e) {
    e.preventDefault();
    if (!search.trim()) return;

    const apikey = "f0e38836";
    const url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search.trim())}`;

    try {
      setLoading(true);
      setError("");
      setResult(null);
      const res = await fetch(url);
      if (!res.ok) throw new Error("Movie not found");
      const data = await res.json();
      if (data.Response === "False") {
        throw new Error(data.Error || "Movie not found");
      }
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search</h1>
      <form onSubmit={searchMovie}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a movie..."
        />
        <button type="submit">Submit</button>
      </form>
      {error && <h3>{error}</h3>}
      {loading && <h2>Loading...</h2>}
      <div className="movie-list">
        {result?.Search?.map((val) => (
          <div className="movie" key={val.imdbID}>
            {val.Poster !== "N/A" && <img src={val.Poster} alt={val.Title} />}
            <h2>{val.Title}</h2>
            <p>{val.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

  


export default App