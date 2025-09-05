import { AiFillStar } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addtoCart } from "../redux/slices/CartSlice";

const FoodCard = ({ id, img, name, price, desc, rating, handleToast }) => {
  const dispatch = useDispatch();
  return (
    <div id="Card" className="card py- 5 " style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" height={"200px"} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <span style={{ color: "red" }}>₹{price}</span>
        <p style={{ fontSize: "small" }}>{desc.slice(0, 100)}....</p>
        <div>
          <span style={{ marginRight: "90px", fontSize: "x-large" }}>
            <AiFillStar /> {rating}
          </span>
          <button
            className="btn p-1"
            onClick={() => {
              dispatch(addtoCart({ id, name, img, price, rating, qty: 1 }));
              handleToast(name);
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};
export default FoodCard;
