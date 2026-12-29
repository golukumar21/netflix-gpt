import Header from "./Header";
import useNowPlayingMoviews from "../hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import usePopularMoviews from "../hooks/usePopularMovies";

const Browse = () => {
  useNowPlayingMoviews();
  usePopularMoviews();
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
