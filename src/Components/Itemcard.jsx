import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import "../Components/Itemcard.css";
import { MdDelete } from "react-icons/md";
import { removeFormCart , incrementQty, decrementQty} from "../redux/slices/CartSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

const Itemcard = ({ id, name, img, price, qty }) => {
  const dispatch = useDispatch();
  return (
    <div className="item">
      <MdDelete
        onClick={() => {
          dispatch(removeFormCart({ id }));
          toast(`${name} Removed!`)
        }}
        className="dustbin"
      />
      <img src={img} width={"50px"} height={"50px"} alt="" />
      <div>
        <h6>{name}</h6>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "red", fontSize: "large" }}>₹{price}</span>
          <div className="Quantity">
            <AiOutlineMinus className="plusMinus" onClick={() => qty > 1 ? dispatch(decrementQty({id})) : (qty = 0) } />
            <span>{qty}</span>
            <AiOutlinePlus className="plusMinus" onClick={() => qty <= 1 ? dispatch(incrementQty ({id})) : (qty = 0) }  />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Itemcard;
