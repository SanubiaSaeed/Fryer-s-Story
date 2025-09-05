import "../Components/CategoryMenu.css";
import { useEffect, useState } from "react";
import FoodData from "../Data/foodData";
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../redux/slices/CategorySlice";
const CategoryMenu = () => {
  const [categories, setCategories] = useState([]);

  const ListUniqueCategories = () => {
    const uniqueCategories = [
      ...new Set(FoodData.map((food) => food.category)),
    ];
    setCategories(uniqueCategories);
  };
  useEffect(() => {
    ListUniqueCategories();
  }, []);

  const dispatch = useDispatch();
  const selectedCategory = useSelector((state) => state.category.category);

  return (
    <div id="menu" className="Ctbackground px-5 ">
      <h3>Find The Best Food.</h3>
      <div className="my-4 flex ">
        <button
            className={`btn px-3 py-2 ctbutton ${
                selectedCategory ===  "All" &&
                "bg-white text-warning"
              } `}
       
          onClick={() => dispatch(setCategory("All"))}
        >
          All
        </button>
        {categories.map((category, index) => {
          return (
            <button
              key={index}
              className={`btn px-3 py-2 ctbutton ${
                selectedCategory === category &&
                "bg-white text-warning"
              } `}
              onClick={() => dispatch(setCategory(category))}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryMenu;
