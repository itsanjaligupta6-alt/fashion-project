import Navbar from "./components/Navbar.jsx";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <p className="eyebrow">
            FASHION • STYLE • YOU
          </p>

          <h1>
            Redefine
            <br />
            Your <span>Style</span>
          </h1>

          <p className="hero-description">
            Step into elegance with our latest collection.
            Because you deserve more.
          </p>

          <a href="#collections" className="shop-button">
            Shop Now →
          </a>

        </div>

        <div className="hero-image">
          <img src={heroImg} alt="Luxury fashion model" />
        </div>

      </section>

      <section className="collection" id="collections">
        <p>CURATED FOR YOU</p>
        <h2>Discover The Collection</h2>
        <span>
          Where timeless elegance meets modern fashion.
        </span>
      </section>
    </>
  );
}

export default App;