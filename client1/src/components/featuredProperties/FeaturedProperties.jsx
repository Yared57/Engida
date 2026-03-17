import "./featuredProperties.css";
import useFetch from "../../hooks/useFetch";
import { useState } from "react";

const FeaturedProperties = () => {
  function getRatingDescription(rating){
    if(rating >= 4.5) return "Excellent"
    if(rating >= 4) return "Very Good"
    if(rating >= 3) return "Good"
    if(rating >= 2) return "Fair"
    return "Poor"
}

  const {data,loading,error}=useFetch("http://localhost:5000/api/hotel?featured=true")
  return (
    <div className="fp">
      {loading ? "Loading":data.map(item=>
      <div className="fpItem" key={item._id}>
        <img
          src={item.images[0] || "https://cf.bstatic.com/xdata/images/hotel/square600/13125860.webp?k=e148feeb802ac3d28d1391dad9e4cf1e12d9231f897d0b53ca067bde8a9d3355&o=&s=1"}
          alt=""
          className="fpImg"
        />
        <span className="fpName">{item.name}</span>
        <span className="fpCity">{item.city}</span>
        <span className="fpPrice">Starting at {item.cheapestPrice}</span>
        {item.rating?<div className="fpRating">
          <button>{item.rating || 3}</button>
          <span>{getRatingDescription(item.rating)}</span>
        </div>:null}
      </div>
      )}
      
    </div>
  );
};

export default FeaturedProperties;
