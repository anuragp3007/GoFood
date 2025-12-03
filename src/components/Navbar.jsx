import { Link,useNavigate } from "react-router-dom";
import React from "react";
import Badge  from "react-bootstrap/Badge";  
import { useCart } from "./ContextReducer";
import Modal from "../Modal";
import Cart from "../screens/Cart";

export default function Navbar() {
  const [cartView,setCartView]=React.useState(false);
  let data = useCart();
  const navigate=useNavigate();
  const handleLogout =()=>{
    localStorage.removeItem("authToken");
    window.location.href="/login";
  }
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container-fluid">
          <Link className="navbar-brand fs-1 fst-italic" to="/">
            GoFood
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="/navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link active fs-5"
                  aria-current="page"
                  to="/"
                >
                  Home
                </Link>
              </li>
              {localStorage.getItem("authToken") ? (
                <li className="nav-item">
                  <Link
                    className="nav-link active fs-5"
                    aria-current="page"
                    to="/myOrder"
                  >
                    My Orders
                  </Link>
                </li>
              ) : (
                ""
              )}
            </ul>
            {!localStorage.getItem("authToken") ? 
            <div className="d-flex">
              
              <Link className="btn bg-white text-success mx-1" to="/login">
                Login
              </Link>
              <Link className="btn bg-white text-success mx-1" to="/creatuser">
                SignUp
              </Link>
            </div>
            :<div>
            <div className="btn fw-bold bg-white text-success  mx-2" onClick={()=>{setCartView(true)}}>
              My Cart{" "}
              <Badge pill bg="danger">{data.length}</Badge>
            </div>
            {cartView?<Modal onClose={()=>setCartView(false)}><Cart/></Modal>:null}
            <div className="btn bg-white fw-bold mx-2 text-danger" onClick={handleLogout}>
              Logout
            </div>
            </div>
            }
          </div>
        </div>
      </nav>
    </div>
  );
}
