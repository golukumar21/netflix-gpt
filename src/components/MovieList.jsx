import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  console.log(movies);
  if (!movies) return null;

  const handleDrag = (e) => {
    if (e.buttons === 1) {
      // left button held down
      e.currentTarget.scrollLeft -= e.movementX;
    }
  };
  return (
    <div className="px-6">
      <h1 className="text-3xl text-white py-4">{title}</h1>
      <div
        className="flex overflow-x-scroll no-scrollbar cursor-grab active:cursor-grabbing select-none"
        onMouseMove={handleDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="flex">
          {movies.map((movie) => {
            return <MovieCard key={movie.id} posterPath={movie.poster_path} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
