import { useEffect, useState } from "react";
import { PropagateLoader} from "react-spinners";

const Success = () => {
  const [Loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "white",
      }}
    >
      {Loading ? (
        <PropagateLoader color="#F1A20F" />
      ) : (
        <div>
          <h2 className="mb-2 text-center">Order Successful!</h2>
          <p>Your Order has been Placed Successfully...</p>
        </div>
      )}
    </div>
  );
};
export default Success;
