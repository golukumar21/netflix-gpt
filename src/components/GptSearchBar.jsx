import { useDispatch, useSelector } from "react-redux";
import { lang } from "../utils/languageConstants";
import { API_OPTIONS } from "../utils/constants";
import { useRef } from "react";
import ai from "../utils/gemini";
import { addGptMovieReults } from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const searchText = useRef(null);
  const langKey = useSelector((state) => state.config.lang);

  // Search movie in TMDB
  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${movie}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS,
    );

    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async () => {
    console.log(searchText.current.value);
    if (!searchText.current.value) return;
    // Make an API call to GPT API and get Movie Results
    const query =
      "Act as a Movie Recommendation System and suggest some movies for thr query" +
      searchText.current.value.trim() +
      ". only give me names of 5 movies, comma seperated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya";
    try {
      const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: query,
      });
      const movies = interaction.output_text.split(",").map((m) => m.trim());
      console.log(movies);
      if (!movies) {
        // TODO: Write Error Handling
      } else {
        // For Each movie I will search TMDB API
        const promiseArray = movies.map((movie) => searchMovieTMDB(movie));

        const tmdbResults = await Promise.all(promiseArray);
        console.log(tmdbResults);
        dispatch(
          addGptMovieReults({ movieNames: movies, movieResults: tmdbResults }),
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="pt-[10%] flex justify-center">
      <form
        className="w-1/2 bg-black grid grid-cols-12"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          className="p-4 m-4 bg-white text-black rounded-lg col-span-9"
          placeholder={lang[langKey].gptSearchPlaceholder}
        />
        <button
          className="py-2 px-4 m-4 bg-red-700 text-white col-span-3 rounded-lg cursor-pointer"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
