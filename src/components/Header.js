import {useState } from "react";
import {LOGO_URL} from "../utils/constants"

const Header = () => {

 let [btnName,setBtnName] = useState("login");
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src= {LOGO_URL}
        />
      </div>
      <div className="list">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact us</li>
          <li>Cart</li>
        </ul>
      </div>
     <button className="login-btn" onClick={() => {
      setBtnName(btnName === "login"?"logout":"login")
     }} >{btnName}</button>
    </div>
  );
};

export default Header;
