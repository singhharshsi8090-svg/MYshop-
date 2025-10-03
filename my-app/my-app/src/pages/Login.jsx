import React from 'react';
import Welcome_img from '../assets/welcome .png';
import './Login.css';
export default function Login() {
    return (
        <>
            <div className="page">



                <div className="Signup-page-container">

                    <img src={Welcome_img} alt="" height='250px' />
                    <p>Sign Up to view your profile</p>




                    <div className="input-container">
                        <div className="country-dropdown">
                            <select name="country" id="no">
                                <option value="india">India +91</option>
                                <option value="usa">USA +1</option>
                                <option value="uk">UK +44</option>
                                <option value="canada">Canada +1</option>
                                <option value="australia">Australia +61</option>
                            </select>

                            <input type="text" placeholder='Phone Number' />
                            <button className="Continue-button"> Continue</button>

                        </div>


                    </div>
                </div>
            </div>

        </>
    );
}
