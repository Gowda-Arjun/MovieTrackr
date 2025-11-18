import "./MovieCard.css";

export default function MovieCard() {

  return (
    <div className="section-wrapper">
      

      <div className="cards-container">
        {Array.from({ length: 10 }).map((_, index) => (
          <div className="movie-card" key={index}>
            <div
              className="poster"
              style={{ backgroundImage: "url(https://via.placeholder.com/180x250)" }}
            ></div>
            <div className="card-bottom"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

