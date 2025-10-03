import "./Hero.css"
import c_1 from "../assets/1744634654837.webp"
import c_2 from "../assets/1744634725496.webp"
import c_3 from "../assets/1744634780426.webp"
import c_4 from "../assets/1744634814643.webp"
import c_5 from "../assets/1744634835018.webp"
import c_6 from "../assets/1744634871107.webp"
import c_7 from "../assets/1744634909968.webp"
import c_8 from "../assets/1744634937295.webp"
import hero_img2 from "../assets/1744698265981.webp"
import i_1 from "../assets/1744722796811.webp"
import i_2 from "../assets/1744635113661.webp"
import i_3 from "../assets/1744635139351.webp"
import i_4 from "../assets/1744635189897.webp"
import img_p1 from "../assets/1744635542873.webp";
import img_p2 from "../assets/1744635521751.webp";
import img_p3 from "../assets/1744635497001.webp";
import img_p4 from "../assets/1744635432891.webp";
import img_p5 from "../assets/1744635402151.webp";
import img_p6 from "../assets/1744635464683.webp";
import Brand_img from "../assets/14025690.png";
import Bc_1 from "../assets/1743159415385.webp"
import Bc_2 from "../assets/1743159393231.webp"
import Bc_3 from "../assets/1743159377598.webp"
import Bc_4 from "../assets/1743159302944.webp"
import Bc_5 from "../assets/1744636599446.webp"
import Bc_6 from "../assets/xiaomi-mi-logo-icon.png"
import Bc_7 from "../assets/1743159322237.webp"
import Bc_8 from "../assets/1743159415385.webp"
import Bc_9 from "../assets/1743159393231.webp"
import Bc_10 from "../assets/1743159363205.webp"
function Hero() {
                     

    return (
        <>
            <div>

                <div className="hero-container">

                    <div className="hero-container1">
                        <img src={c_1} alt="" />
                        <p className='textc_1'>Ethnic Wear</p>
                    </div>

                    <div className="hero-container2">
                        <img src={c_2} alt="" />
                        <p className='textc_2'>Western Dresses</p>
                    </div>
                    <div className="hero-container3">
                        <img src={c_3} alt="" />
                        <p className='textc_3'>Menswear</p>
                    </div>
                    <div className="hero-container4">
                        <img src={c_4} alt="" />
                        <p className='textc_4'>Footwears</p>
                    </div>
                    <div className="hero-container5">
                        <img src={c_5} alt="" />
                        <p className='textc_5'>Home Decor</p>
                    </div>
                    <div className="hero-container6">
                        <img src={c_6} alt="" />
                        <p className='textc_6'>Beauty</p>
                    </div>
                    <div className="hero-container7">
                        <img src={c_7} alt="" />
                        <p className='textc_7'>Accessories</p>
                    </div>
                    <div className="hero-container8">
                        <img src={c_8} alt="" />
                        <p className='textc_8'>Grocery</p>
                    </div>
                </div>
            </div>
            <div className="hero-container2B">
                <img className='img_2B' src={hero_img2} alt="" />
                <div className="hero-container2-1">

                    <button className='shop-now'>
                        <p className='shop_text'>Shop Now</p>
                    </button>

                </div>
            </div>
            <div className="hero-container-item1">
                <div className="container-item1">
                    <img src={i_1} alt="" />

                </div>
            </div>
            <div className="hero-container-item2">
                <div className="container-item1">
                    <img src={i_2} alt="" />

                </div>
            </div>
            <div className="hero-container-item3">
                <div className="container-item1">
                    <img src={i_3} alt="" />

                </div>
            </div>
            <div className="hero-container-item4">
                <div className="container-item1">
                    <img src={i_4} alt="" />

                </div>

            </div>
            <div className="text-container_s">

                <p className='slide-text'>Original Brands
                    <div className="text_imgs">
                        <img src={Brand_img} sizes="3px" alt="" />
                    </div>
                </p>
                <p className='view-text'> VIEW ALL ⪢ </p>
            </div>




            <div className="hero_s">
                <div className="gallery">



                    <div className="slide_container">

                        <span><img src={img_p1} alt="" /></span>
                        <span><img src={img_p2} alt="" /></span>
                        <span><img src={img_p3} alt="" /></span>

                    </div>
                    <div>
                        <span><img src={img_p4} alt="" /></span>
                        <span><img src={img_p5} alt="" /></span>
                        <span><img src={img_p6} alt="" /></span>

                    </div>
  <button class="btn-next">{">"}</button>

                </div>

            </div>
            <div className="Brands-slider">
                <div className="Brands-tracker">


                    <div className="slide1">
                        <img src={Bc_1} alt="" height='100px' /></div>
                    <div className="slide2">
                        <img src={Bc_2} alt="" height='100px' />
                    </div>
                    <div className="slide3">
                        <img src={Bc_3} alt="" height='100px' /></div>
                    <div className="slide4">
                        <img src={Bc_4} alt="" height='100px' /></div>
                    <div className="slide5">
                        <img src={Bc_5} alt="" height='50px' /></div>
                    <div className="slide6">
                        <img src={Bc_6} alt="" height='85px' /></div>
                    <div className="slide7">
                        <img src={Bc_7} alt="" height='100px' /></div>
                    <div className="slide8">
                        <img src={Bc_8} alt="" height='100px' /></div>
                    <div className="slide9">
                        <img src={Bc_9} alt="" height='100px' /></div>

                    <div className="slide10">
                        <img src={Bc_10} alt="" height='100px' /></div>

                    <div className="slide1">
                        <img src={Bc_1} alt="" height='100px' /></div>
                </div>
            </div>


            {/*Product for you*/}
            <div className="You"> <h1>Products For You</h1></div>
            {/*Item-------------*/}
            <div className="you_container">
                <div className="selection_container">
                    <select className="s_1" id="no">
                        <option value="i" margin-left='1px'  >Sort by :Relevance </option>
                        <option value="u">Sort by :New Arrivals</option>
                        <option value="k">Sort by :Price (High to Low)</option>
                        <option value="c">Sort by :To</option>
                        <option value="a">Sort by :Happy</option>
                    </select>
                </div>
                <div className="divider_s">
                    
                </div>
                {/* selection gender */}
                <div className="selection_container2">
                    <select className="s_1" id="no">
                        <option value="i" margin-left='1px'  >Category </option>
                        <option value="u">Male</option>
                        <option value="k"> Female</option>

                    </select>

                    <select className="s_1" id="no">
                        <option value="i" margin-left='1px'  >Gender </option>
                        <option value="u">Male</option>
                        <option value="k"> Female</option>

                    </select>



                </div>
            </div>



        </>
    )
}


export default Hero;
