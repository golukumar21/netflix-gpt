import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import useNowPlayingMoviews from "../hooks/useNowPlayingMovies";
import usePopularMoviews from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpcomingMovies from "../hooks/useUpcomingMovies";

const Browse = () => {
  useNowPlayingMoviews();
  usePopularMoviews();
  useTopRatedMovies();
  useUpcomingMovies();
  return (
    <>
      <Header />
      <MainContainer />
      <SecondaryContainer />
      {/**
       *  MainContainer
       *  - VideContainer
       *  - VideoTitle
       * SecondaryContainer
       *  - MoviewList * n
       *    - cards * n
       */}
    </>
  );
};

export default Browse;
