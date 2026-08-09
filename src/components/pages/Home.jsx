import Banner from "../pages/Banner";
import About from "./About";
import Blog from "./Blog";
import Price from "./Price";
import Portfolio from "./Portfolio";
import Review from "./Review";
import Service from "./Service";

const Home = () => {
  return (
    <>
      <Banner />
      <Service />
      <About />
      <Portfolio />
      <Price />
      <Review />
      <Blog />
    </>
  );
};

export default Home;
