import React from "react";
import "./Category.css";

function Category() {
    const categories = [{
        name:"Chicken",
        image:"icons/chicken.jpg"
    },
    {
        name:"Mutton",
        image:"icons/mutton.jpg"
    },
    {
        name:"Sea Food",
        image:"icons/Sea Food.jpg"
    },
    {
        name:"Eggs",
        image:"icons/eggs.jpg"
    },
    {
        name:"Cold Cuts",
        image:"icons/Cold Cuts.jpg"

    },
    {
        name:"Ready to Cook",
        image:"icons/Ready to Cook.jpg"
    },

    {
        name:"Exotic Meat",
        image:"icons/Exotic Meat.jpg"
    },
    {
        name:"Pet Food",
        image:"icons/Pet Food.jpg"
    }]
    return (
        <div id="category">
           <h1>Explore Category</h1>
           
           <div className="category-container">
           {categories.map((item,index)=>(
            <div className="category-card" key={index}>
                <img src={item.image} alt={item.name}/>
                <p>{item.name}</p>

            </div>

           ))}
            
           </div>
        </div>
    );
}

export default Category;