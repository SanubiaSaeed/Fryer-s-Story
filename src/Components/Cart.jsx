
import { useEffect, useState } from "react";
import "../Components/Cart.css";
import Itemcard from "./Itemcard";
import { IoMdClose } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";


const Cart = () => {
  const [activeCart, setActiveCart] = useState(false);
  const cartItems = useSelector((state) => state.cart.cart);
  const TotalQty = cartItems.reduce((totalQty, item) => totalQty + item.qty, 0 );
  const TotalPrice = cartItems.reduce((total, item) => total  + item.qty * item.price , 0);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    if(TotalQty > 0){
      setBounce(true);
      setTimeout(() => setBounce(false), 500)
    }
  },[TotalQty])

  const navigate = useNavigate();

  return (
    <>
      <div
        className=" CartSection position-fixed top-0 end-0 p-3 mb-3 z-3 transition"
        style={{ transform: activeCart ? "translateX(0)" : "translateX(100%)" }}
      >
        <div
          className="my-3"
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <span className="MyOrder">My Order</span>
          <IoMdClose
            className="cross"
            onClick={() => {
              console.log("clicked");

              setActiveCart(!activeCart);
            }}
            aria-label="Close Cart"
          />
        </div>

        { cartItems.length ?  cartItems.map((food) => {
          return (
            <Itemcard
              key={food.id}
              id={food.id}
              name={food.name}
              price={food.price}
              img={food.img}
              qty={food.qty}
            />
          );
        }) : <h4>Your Cart is Empty!</h4>  }

        <div style={{ position: "absolute", bottom: 0 }}>
          <h5>Items : {TotalQty}  </h5>
          <h5>Total Amount : {TotalPrice} </h5>
          <hr />
          <button className="btn mb-3 Checkout" onClick={() => navigate("/Success")} >Checkout</button>
        </div>
      </div>
      <FaShoppingCart
        className={`shopping position-fixed rounded-circle shadow z-1 p-2 transition ${bounce ? "bounce" : "" }`}
        onClick={() => {
          setActiveCart(!activeCart);
        }}
        aria-label="Open/Close Cart"
      />
    </>
  );
};

export default Cart;
