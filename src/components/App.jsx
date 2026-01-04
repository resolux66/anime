import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import SearchInput from "./SearchInput.jsx";
import AnimeList from "./AnimeList.jsx";
import Loading from "./Loading/Loading.jsx";

function App() {
  // const [series, setSeries] = useState([]);
  const initialSearchText = "naruto";
  const [favorites, setFavorites] = useState([]);
  const [animeResponse, setAnimeResponse] = useState({
    series: [],
    loading: false,
    error: null,
  });

  const search = async (query) => {
    setAnimeResponse({ series: [], loading: true, error: null });
    try {
      const response = await fetch(
        `https://api.jikan.moe/v4/anime?limit=6&q=${query}`
      );
      const data = await response.json();
      setAnimeResponse({ series: data.data, loading: false, error: null });
    } catch (error) {
      setAnimeResponse({ series: [], loading: false, error: error.message });
    }
  };

  useEffect(() => {
    search(initialSearchText);
  }, []);

  const addFavorite = (anime) => {
    setFavorites((prevFavorites) =>
      prevFavorites.some((fav) => fav.mal_id === anime.mal_id)
        ? prevFavorites
        : [...prevFavorites, anime]
    );
  };

  const removeFavorite = (anime) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((fav) => fav.mal_id !== anime.mal_id)
    );
  };

  const renderContent = () => {
    const { series, loading, error } = animeResponse;
    if (loading) {
      return <Loading />;
    }
    if (error) {
      return <div className="alert alert-danger">Error: {error}</div>;
    }
    return (
      <div className="row">
        <div className="col-6">
          <AnimeList
            series={series}
            title="Anime Series"
            onBtnClick={addFavorite}
            buttonText="Add to Favorites"
          />
        </div>
        <div className="col-6">
          <AnimeList
            series={favorites}
            title="Your Favorites Anime Series"
            onBtnClick={removeFavorite}
            buttonText="Remove from Favorites"
          />
        </div>
      </div>
    );
  };
  return (
    <>
      <div className="container mt-5">
        <SearchInput onSearch={search} initialText={initialSearchText} />
        {renderContent()}
      </div>
    </>
  );
}

export default App;
