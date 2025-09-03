import { LOGO_URL } from "../utils/constants";
import {  useState } from "react";
import {Link} from "react-router-dom";


const Header=()=>{
  const [btnNameReact,setBtnNameReact]=useState("Login");

  console.log("Header render");
// if the dependency array is empty=[] then it will call only once after first render
// if the dependency array has some variables then it will call after first render and whenever the variable changes
// if there is no dependency array then it will call after every render
  
  return(
    <div className="header">
        <div className="logo-container">
           <img className="logo" src={LOGO_URL} />
        </div>
        <div className="nav-items">
            <ul>
                <li>
                
                 <Link to ="/"> Home </Link></li>
                <li>
                  <Link to="/about">About Us</Link></li>
                <li>
                  <Link to="/contact">Contact Us </Link> </li>
                <li>Cart</li>
                <button className="login" onClick={()=>{
                  btnNameReact==="Login"?setBtnNameReact("Logout"):setBtnNameReact("Login");
                 }}>
                {btnNameReact} 
                </button>
            </ul>
        </div>
    </div>
  );
};

export default Header;