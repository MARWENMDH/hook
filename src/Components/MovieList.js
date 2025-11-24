import MovieCard from "./MovieCard";

const MovieList = ({ rate, searchTerm, movies }) => {
  return (
    <div className="movies">
      {movies
        .filter(
          (el) =>
            el.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
            el.rating >= rate
        )
        .map((el, i) => (
          <MovieCard key={i} el={el} />
        ))}
    </div>
  );
};
export default MovieList;
