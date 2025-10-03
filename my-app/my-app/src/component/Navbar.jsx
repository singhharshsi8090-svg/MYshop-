import { Link } from "react-router-dom"
import logo from '../assets/webLogo.png'
import "./Navbar.css"
import cart_icon from '../assets/Cart-shopping.png'
import profile_avtar from '../assets/profile.png'
import profile_png from '../assets/user.png'
import React, { useState } from "react";
import setting from '../assets/setting.png'
import logout_png from '../assets/logout.png'
import help_avtar from '../assets/help.png'


function App() {
    let subMenu = document.getElementById("subMenu");
    function toggleSubMenu() {
        subMenu.classList.toggle("open-menu");
    }

    return (
        <>
            {/* Top Navbar Component */}
            <div className="nav-container">
                <div className="nav-logo">
                    <img src={logo} alt="" height="205px" />
                </div>
                <div className="search">
                    <input type="text" placeholder='Search....' />
                </div>
                <div className="supllier-relations">
                    <p>Become a Supplier</p>
                </div>
                <div className="divider">
                </div>
                <div className="Investor">
                    <p>Investor Relations</p>
                </div>
                <div className="divider1">
                </div>
                {/* Profile section */}
              
                <div className="profile" >
                    <img src={profile_avtar} alt="" height="40px" onClick={toggleSubMenu} />
                    <div className="text-1">
                        <p>Profile</p>
                    </div>
                </div>
                <div className="sub-menu-wrap" id="subMenu"> {/* Yahi login button error aati hai */}
                    <div className="sub-menu">
                        <div className="user-info">
                            <img src={profile_png} alt="" height="70px" />
                            <h3>Hello User</h3>

                        </div>

                        <button className="Login-button"><Link to="/login">Login</Link></button>

                        <hr />
                        <a href="#" className="sub-menu-link">
                            <img src={setting} alt="" height="20px" />
                            <p>Settings</p>
                            <span>{'>'}</span>
                        </a>
                        <a href="#" className="sub-menu-link">
                            <img src={logout_png} alt="" height="20px" />
                            <p>Logout</p>
                            <span>{'>'}</span>
                        </a>
                        <a href="#" className="sub-menu-link">
                            <img src={help_avtar} alt="" height="20px" />
                            <p>help & support</p>
                            <span>{'>'}</span>
                        </a>
                    </div>
                </div>
                {/* Cart section */}
                <div className="cart">
                    <img src={cart_icon} alt="" height="25px" />
                    <div className="cart-count">0</div>
                    <div className="cart-text">
                        <p><Link to="/cart">Cart</Link></p>
                    </div>
                </div>
            </div>
            <div className="stip-container">
                <p><Link to="/">Home</Link></p>
                <p><Link to="/men">Men</Link></p>
                <p><Link to="/ladies">Ladies</Link></p>
                <p><Link to="/kids">Kids</Link></p>
                <p><Link to="/kitchen">Kitchen</Link></p>
                <p><Link to="/beauty">Beauty</Link></p>
                <p><Link to="/jewellery">Jewellery</Link></p>
                <p><Link to="/electronics">Electronics</Link></p>
                <p><Link to="/sports">Sports</Link></p>
                <p><Link to="/car">Car</Link></p>
            </div>
            {/* Closing fragment tag added below */}
        </>
    );
}

export default App


