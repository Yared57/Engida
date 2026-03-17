import "./searchitem.css";
import { Link } from "react-router-dom";
function getRatingDescription(rating){
    if(rating >= 4.5) return "Excellent"
    if(rating >= 4) return "Very Good"
    if(rating >= 3) return "Good"
    if(rating >= 2) return "Fair"
    return "Poor"
}
const SearchItem = ({item}) => {
  return (
    <div className="searchItem">
      <img
        src={item.images}
        className="siImg"
      />
      <div className="siDesc">
        <h1 className="siTitle">{item.name}</h1>
        <span className="siDistance">{item.distance}</span>
        <span className="siTaxiOp">Free airport taxi</span>
        <span className="siSubtitle">
          Studio Apartment with Air conditioning
        </span>
        <span className="siFeatures">
          {item.dectription}
        </span>
        <span className="siCancelOp">Free cancellation </span>
        <span className="siCancelOpSubtitle">
          You can cancel later, so lock in this great price today!
        </span>
      </div>
      <div className="siDetails">
        {item.rating? <div className="siRating">
          <span>{getRatingDescription(item.rating)}</span>
          <button>{item.rating}</button>
        </div>:null}
       
        <div className="siDetailTexts">
          <span className="siPrice">{item.cheapestPrice}</span>
          <Link to={`/hotels/${item._id}`}>
            <button className="siCheckButton">See availability</button>
          </Link>
          <span className="siTaxOp">Includes taxes and fees</span>
          
        </div>
      </div>
    </div>
  );
};

export default SearchItem;
