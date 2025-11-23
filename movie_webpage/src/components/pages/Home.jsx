import MovieCard from "../MovieCard"

function Home() {
    const movies = [
        { id: 1, title: "john wick", release_date: "2020" },
        { id: 2, title: "Terminator", release_date: "2021" },
        { id: 3, title: "The Matrix", release_date: "1919" }
    ]

    return (
        <div className="home">
            <div className="movies-grid">
                {movies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    )
}

export default Home;
