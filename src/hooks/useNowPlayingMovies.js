import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/movieSlice";

const useNowPlayingMoviews = () => {
  //Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  const nowPlayingMoviews = useSelector(
    (store) => store.movies.nowPlayingMoviews,
  );

  const getNowPlayingMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?page=1",
      API_OPTIONS,
    );

    const json = await data.json();
    dispatch(addNowPlayingMovies(json.results));
  };

  useEffect(() => {
    if (!nowPlayingMoviews) getNowPlayingMovies();
  }, []);
};

export default useNowPlayingMoviews;
