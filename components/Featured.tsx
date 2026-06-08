import react from "react"
import "./Featured.css"
function Featured() {
    return (
        <div id="featured">
            <h1>Today's Featured Collections</h1>
            <p>Hand-picked premium selections for your weekend feasts</p>

            <div className="cards">
                <div className="featured-categories" id="f1">
                    <div className="shade">
                    <h2>The Sunday Roast</h2>
                    <p>Prime cuts of lamb and beef perfect <br /> for slow roasting and family <br /> gatherings.</p>
                    <button  className="exbtn">Explore Now</button>
                    </div>
                </div>

                <div className="featured-categories" id="f2">
                    <div className="shade">
                    <h2>Coastal Delights</h2>
                    <p>Sea-to-table freshness.Premium <br /> prawns, whole fish, and fillets <br /> delivered daily.</p>
                    <button className="exbtn">Explore Now</button>
                    </div>

                </div>

                <div className="featured-categories" id="f3">
                    <div className="shade">
                    <h2>Grill Master Essentials</h2>
                    <p>Marinated wings,succulent ribs, and <br /> juicy patties ready for your BBQ</p>
                    <button  className="exbtn">Explore Now</button>
                    </div>

                </div>
            </div>
        </div>
    )

}
export default Featured;