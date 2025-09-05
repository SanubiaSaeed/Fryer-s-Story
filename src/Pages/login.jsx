import { FaUtensils } from "react-icons/fa6";
import "./login.css";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router";

const Login = () => {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (name, value) => {
    const loginValue = { ...loginData };
    loginValue[name] = value;

    setLoginData(loginValue);
  };

  const handleLogin = async () => {
    try {
      const response = await axios({
        method: "POST",
        url: "https://dummyjson.com/auth/login",
        data: { ...loginData },
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 200) {
        toast.success("Login successful!");
        navigate("/");
      } else {
        toast.error("Unable to login, check credentials!");
      }
    } catch {
      toast.error("Unable to login, check credentials!");
    }
  };
  return (
    <>
      <div
        className="container-fluid background02"
        style={{ height: "100vh;" }}
      >
        <div className="row main">
          <div className="col-lg-4 banner1  d-none d-lg-block"></div>
          <div
            id="Form"
            className="col-lg-4 d-flex align-items-center justify-content-center"
          >
            <div className="w-75">
              <div className="d-flex logo align-items-center justify-content-center mb-4">
                <h2 style={{ fontweight: "500" }}>
                  {" "}
                  <a className="navbar-brand" href="#">
                    fryer Story
                    <FaUtensils />
                  </a>
                </h2>
              </div>
              <form>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    UserName
                  </label>
                  <input
                    type="text"
                    className="form-control input-box"
                    name="username"
                    value={loginData.username}
                    placeholder="Please enter UserName"
                    onChange={(e) => {
                      handleChange(e.target.name, e.target.value);
                    }}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control input-box"
                    id="password"
                    name="password"
                    value={loginData.password}
                    placeholder="password"
                    onChange={(e) => {
                      handleChange(e.target.name, e.target.value);
                    }}
                  />
                </div>
                <div id="passwordHelpBlock" className="form-text mb-3">
                  Your password must be 8-20 characters long, contain letters
                  and numbers, and must not contain spaces, special characters,
                  or emoji.
                </div>{" "}
                <button
                  type="button"
                  className="btn btn-danger submit-btn w-100"
                  onClick={() => {
                    handleLogin();
                  }}
                >
                  login
                </button>
                <div style={{ marginTop: "20px" }}>
                  <p style={{ textAlign: "center" }}>
                    Dont have an account ?<a href="#">Sign Up</a>
                  </p>
                </div>
                <div style={{ textAlign: "center" }}>
                  {" "}
                  <b>Continue with:</b>
                  <a href="#">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="currentColor"
                      className="bi bi-facebook"
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                    </svg>
                    Facebook
                  </a>{" "}
                  <br />
                  <b>OR</b>
                  <a href="#">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="currentColor"
                      className="bi bi-google"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
                    </svg>
                    Google{" "}
                  </a>
                </div>
              </form>
            </div>
          </div>
          <div className="col-lg-4 banner2  d-none d-lg-block"></div>
        </div>
      </div>
    </>
  );
};
export default Login;
