const Carousel = () => {
  return (
    <div id="carouselExampleCaptions" className="carousel slide">
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
      </div>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src="/carousel3.jpg"
            className="d-block w-100"
            style={{height: "500px"}}
            alt="..."
          />
          <div className="carousel-caption d-none d-md-block">
            <h1>UPTO 50% OFF On Burger Combos</h1>
            <h3>A genuine fine-dining experience awaits.</h3>
          </div>
        </div>
        <div className="carousel-item">
          <img
            src="/carousel1.jpg"
            className="d-block w-100"
            style={{height: "500px"}}
            alt="..."
          />
          <div className="carousel-caption d-none d-md-block">
            <h1>40% OFF on South Indian cuisine</h1>
            <h3>Fulfill your comfort food cravings.</h3>
          </div>
        </div>
        <div className="carousel-item">
          <img
            src="/carousel2.jpg"
            className="d-block w-100"
            style={{height: "500px"}}
            alt="..."
          />
          <div className="carousel-caption d-none d-md-block">
            <h1>Newly Added Veg-Extravaganza PIZZA</h1>
            <h3>Its time to enjoy the finer things in life.</h3>
          </div>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};
 export default Carousel;