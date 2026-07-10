import { useState } from "react";
import "./Slideshow.scss";
import arrowLeft from "../../assets/arrow-left.png";
import arrowRight from "../../assets/arrow-right.png";

function Slideshow({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === pictures.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const previousSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? pictures.length - 1 : prevIndex - 1,
    );
  };

  return (
    <section className="slideshow">
      <img
        src={pictures[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        className="slideshow__image"
      />

      {pictures.length > 1 && (
        <>
          <button className="slideshow__left" onClick={previousSlide}>
            <img src={arrowLeft} alt="Previous" />
          </button>
          <button className="slideshow__right" onClick={nextSlide}>
            <img src={arrowRight} alt="Next" />
          </button>
          <p className="slideshow__counter">
            {currentIndex + 1}/{pictures.length}
          </p>
        </>
      )}
    </section>
  );
}

export default Slideshow;
