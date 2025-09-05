import { FaUtensils } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { setSearch } from "../redux/slices/searchSlice";
const Header = () => {

  const dispatch = useDispatch();
  return (
    <nav
      className="navbar navbar-expand-lg  bg-dark border-bottom border-body"
      data-bs-theme="dark"
    >
      <div className="container-fluid">
        <h2>
          {" "}
          <a
            style={{ color: "rgb(241, 162, 15)" }}
            className="navbar-brand"
            href="#"
          >
            fryer Story
            <FaUtensils />
          </a>
        </h2>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse " style={{marginLeft: "300px"}} id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item me-4">
              <a className="nav-link active" aria-current="page" href="#">
                Home
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#menu">
                Menu
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#map">
                location
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#aboutus">
                About us
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#contactus">
                Contact us
              </a>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control "
              type="search"
              placeholder="Search"
              aria-label="Search"
              onChange={(e)  => dispatch(setSearch(e.target.value))}
            />
            <button className="btn btn-outline-light" 
              onClick={ (e) => dispatch(setSearch(e.target.value))}
             type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};
export default Header;
