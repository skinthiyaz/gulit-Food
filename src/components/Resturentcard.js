import { CDN_URL } from "../utils/constants";


const Resturentcard = (props) => {
  const { rsData } = props;
  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
    costForTwo,
    sla,
    locality,
  } = rsData?.info;
  return (
    <div className="restaurent-card">
      <img className="restaurent-image" src={CDN_URL + cloudinaryImageId} />
      <h3>{name}</h3>
      <h4>{cuisines.join(" , ")}</h4> 
      <h4>{avgRating}</h4>
      <h4>{costForTwo}</h4>
      <h4>{sla.slaString}</h4>
      <h4>{locality}</h4>
    </div>
  );
};

export default Resturentcard;
