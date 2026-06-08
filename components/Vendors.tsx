import react from "react";
 import "../components/Vendors.css"

function Vendors () {
    const vendors=[
        {
            image:"../icons/Meat Artisans.jpg",
            name:"The Meat Artisans",
            discription:"Premium Prime Cuts",
            rating:4.8,
            time:"25-30mins",
            delivery:"Free Delivery",
            safty:"Certified Fresh"
        },
        {
            image:"../icons/Coastal Catch.jpg",
            name:"Coastal Catch",
            discription:"Fresh Daily Seafood ",
            rating:4.6,
            time:"30-40mins",
            delivery:"Free Delivery",
            safty:"Certified Fresh"
        },
        {
            image:"../icons/Hertage.jpg",
            name:"Heritage Farms",
            discription:"Farm-Fresh Poultry",
            rating:4.9,
            time:"20-25mins",
            delivery:"Free Delivery",
            safty:"Certified Fresh"
        },
        {
            image:"../icons/Royal Mutton House.jpg",
            name:"Royal Mutton House",
            discription:"Tender Lamb & Goat",
            rating:4.7,
            time:"35-45mins",
            delivery:"Free Delivery",
            safty:"Certified Fresh"
        }

    ]
    return(
     
        <div className="vendors">
            <h1>Top-Rated Vendors</h1>
            <p>The most trusted local butchers and seafood experts in your area</p>
            <div className="vendor-container">
                {vendors.map((vendor,index)=>(
                    <div className="vendor-card" key={index}>
                        <div className="wrapper">
                            <img src={vendor.image} alt={vendor.name}/>
                            <span className="time">🕒{vendor.time}</span>
                        </div>
                        <div className="vendor-details">
                            <h3>{vendor.name}</h3>
                            <span>☆{vendor.rating} </span>
                            </div>

                        <div id="discription">
                            <p>{vendor.discription}</p>
                        </div>    
                        <div className="vendor-delivery">
                            <span >🛡{vendor.safty}</span>
                            <span >🚛{vendor.delivery}</span>
                       </div>
                       
                    </div>
                ))}
                </div>


                <div className="banner">
                <div className="banner-content">
                    <h4>Limited Offer</h4>
                    <h1>First Order? Get <span> 25% OFF  </span> on <br/> Premium Cold Cuts </h1>
                    <p>Join 10,000+ satisfied meat lovers. Download our mobile app for <br/> exclusive daily deals and priority delivery.</p>

                <div className="btn-group">
                    <button className="claim-btn">Claim Discount</button>
                    <button className="menu-btn">View Menu</button>
                </div>
                </div>


                <div className="food">
                    <img src={"./icons/Food.jpg"}/>
                </div>

                </div>
                
           

        </div>
        
    )
        
    
}
export default Vendors