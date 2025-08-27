import seriesData from "../api/seriesData.json";
export const Netflixseries = () => {
  return (
    <ul className="container">
      {seriesData.map((currEle) => {
        return (
          <li key={currEle.id} className="grid">
            <div>
              <img
                src={currEle.img_url}
                alt="qot.jpg"
                width="100%"
                height="100%"
              />
            </div>
            <div style={{ marginLeft: "15px", boxShadow: "1px 1px 1px #888" }}>
              <p>Description:{currEle.description}</p>
              <h2>Name:{currEle.name}</h2>
              <h3>Rating {currEle.rating}</h3>
              <p>Cast: {currEle.cast}</p>
              <h3>Genre:{currEle.genre}</h3>

              <a href={currEle.watch_url} target="blank">
                <button>Watch Now</button>
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
