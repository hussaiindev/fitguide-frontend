import p4 from "../assets/p4.jpg";
import p1 from "../assets/p1.jpg";
import p15 from "../assets/p15.jpeg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div
      id="carouselHero"
      className="carousel slide hero-carousel"
      data-bs-ride="carousel"
      data-bs-interval="4500"
    >
      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active">
          <img src={p15} className="d-block w-100" alt="FitGuide" />
          <div className="hero-overlay">
            <span className="hero-tag">Your Fitness Journey Starts Here</span>
            <h1 className="hero-title">
              Train Hard.
              <br />
              <span>Live Strong.</span>
            </h1>
            <p className="hero-subtitle">
              Exercises, plans, and nutrition — everything a gym-goer needs, in
              one place.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Link to="/register" className="btn-hero-primary">
                Start Free Today
              </Link>
              <a href="#features" className="btn-hero-outline">
                Explore Features
              </a>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img src={p1} className="d-block w-100" alt="Exercises" />
          <div className="hero-overlay">
            <span className="hero-tag">Exercise Library</span>
            <h1 className="hero-title">
              Master
              <br />
              <span>Every Move.</span>
            </h1>
            <p className="hero-subtitle">
              50+ exercises with step-by-step instructions and muscle group
              filters.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Link to="/exercises" className="btn-hero-primary">
                Browse Exercises
              </Link>
            </div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img src={p4} className="d-block w-100" alt="Nutrition" />
          <div className="hero-overlay">
            <span className="hero-tag">Nutrition Guide</span>
            <h1 className="hero-title">
              Fuel Your
              <br />
              <span>Progress.</span>
            </h1>
            <p className="hero-subtitle">
              Meal plans, macro guides, and diet tips built for serious
              gym-goers.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Link to="/nutrition" className="btn-hero-primary">
                View Nutrition
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselHero"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselHero"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>

      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselHero"
          data-bs-slide-to="0"
          className="active"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselHero"
          data-bs-slide-to="1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselHero"
          data-bs-slide-to="2"
        ></button>
      </div>
    </div>
  );
}

export default Hero;