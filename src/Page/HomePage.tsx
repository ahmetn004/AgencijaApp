import Header from "../Components/Header";
import NavBar from "../Components/Navbar";
import Home from "../Sections/Home";
import About from "../Sections/About";
import Gallery from "../Sections/Gallery";
import Reviews from "../Sections/Reviews";
import Footer from "../Sections/Footer";
import Tours from "../Sections/Tours";

export default function HomePage() {
  return (
    <>
      <Header />
      <NavBar />
      <Home />
      <Tours/>
      <About />
      <Gallery />
      <Reviews />
      <Footer />
    </>
  );
}
