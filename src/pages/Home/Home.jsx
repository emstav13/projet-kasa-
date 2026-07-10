import Banner from "../../components/Banner/Banner";
import Gallery from "../../components/Gallery/Gallery";

import homeBanner from "../../assets/home-banner.png";

function Home() {
  return (
    <>
      <Banner
        image={homeBanner}
        title="Chez vous, partout et ailleurs"
      />

      <Gallery />
    </>
  );
}

export default Home;