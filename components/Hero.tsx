import React from "react";
import "./Hero.css";
function Hero(){
    return(
        <div id="hero">
            <div className="shade1">
            <div className="hero-text">
        
        <h3>Premium Fresh Meat Delivery</h3>
        <h1>Fresh Cuts, <br/>Perfectly Delivered.</h1>
        <p>Experience restaurant-quality meats from the finest local vendors.<br/> Farm-fresh, vacuum-sealed, and delivered in 45 minutes.</p>
        
        <div className="search-box">
                    <input
                        type="search"
                        placeholder="Search for Chicken, Mutton, Fish or Vendors..." />

                   <button>→</button>
        </div>

         <p className="popular-items">
                    <span>Popular:</span> Tender Chicken, Tiger Prawns, Roast Lamb
                </p>

            </div>

        </div>
        </div>
    );
}
export default Hero;




