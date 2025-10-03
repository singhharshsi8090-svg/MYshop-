import React from 'react'
import banner from "../assets/banner .png";
import './Banner.css'
import Days_img from "../assets/returns.svg";
import Cash_img from "../assets/cod.svg";
import Lowest_img from "../assets/lowest-price.svg";
const Banner = () => {
  return (
    <div>
       <div className="banner-container">
        <img src={banner} alt="Banner" className='banner-image' />
        <div className="shop-Button">
       
          <button className='shop-now-1'>
            <p className='shop_text.1'>Shop Now</p>
          </button>
        </div>
      </div>
       <div className="hero-text1">
        <div className="hero-r">
          <h1>Trusted by Millions</h1>
          <h1>Smart Shopping</h1>
        </div>
      </div>

    
 <div className="policy-container">
        <div className="policy">
          <img className='Days' src={Days_img} height='20px' alt="" />
          <p>7 Days Return</p>
          <div className="divider-p1"></div>
          <img className='Cash' src={Cash_img} height='20px' alt="" />
          <p>Cash on Delivery</p>
          <div className="divider-p2"></div>
          <img className='Lowest' src={Lowest_img} height='20px' alt="" />
          <p>Lowest Price</p>

        </div>
      </div>
</div>

  )
}

export default Banner
