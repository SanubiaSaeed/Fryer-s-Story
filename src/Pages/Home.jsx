import Hero from "../Components/Hero";
import Carousel from "../Components/carousel";
import Location from "../Components/location";
import AboutUs from "../Components/Aboutus";
import ContactUs from "../Components/contactus";
import CategoryMenu from "../Components/CategoryMenu";
import FoodItems from "../Components/FoodItems";
import Cart from "../Components/Cart";

function Home() {
  return (
    <>
      <Hero/>
      <CategoryMenu />
      <FoodItems />
      <Carousel />
      <Cart/>
      <Location />
      <AboutUs />
      <ContactUs />
    </>
  );
}

export default Home;
