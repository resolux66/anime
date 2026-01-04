import Anime from "./Anime.jsx";

function AnimeList({ title, series, onBtnClick, buttonText }) {
  const animeSeries = series.map((anime) => (
    <Anime
      key={anime.mal_id}
      anime={anime}
      onBtnClick={onBtnClick}
      buttonText={buttonText}
    />
  ));
  return (
    <div className="p2 border rounded">
      <h2 className="text-center mb-4">{title}</h2>
      <div className="d-flex flex-wrap gap-3 justify-content-center">
        {animeSeries}
      </div>
    </div>
  );
}

export default AnimeList;
