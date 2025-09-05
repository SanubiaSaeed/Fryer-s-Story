import "../Components/FoodItems.css";
import FoodCard from "./FoodCard";
import FoodData from "../Data/foodData";
import toast, { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";

const FoodItems = () => {
  const search = useSelector((state) => state.search.search);
  const category = useSelector((state) => state.category.category);
  const handleToast = (name) => toast.success(`Added ${name} `);
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="foodContainer d-flex flex-wrap ">
        {FoodData.filter((food) => {
          if (category === "All") {
            return food.name.toLowerCase().includes(search.toLowerCase());
          } else {
            return (
              category === food.category &&
              food.name.toLowerCase().includes(search.toLowerCase())
            );
          }
        }).map((food) => {
          return (
            <FoodCard
              key={food.id}
              id={food.id}
              name={food.name}
              price={food.price}
              rating={food.rating}
              desc={food.desc}
              img={food.img}
              handleToast={handleToast}
            />
          );
        })}

        {/* {FoodData.map((food ) => {
        return (
          <FoodCard
          key={food.id}
          id= {food.id}
          name={food.name}
          price={food.price}
          rating={food.rating}
          desc={food.desc}
          img={food.img}
          handleToast={handleToast}
           
          />
        );
      })} */}
      </div>
    </>
  );
};
export default FoodItems;
