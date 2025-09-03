import Resturentcard from "./Resturentcard";
import { useEffect, useState } from "react";
import Shemar from "./Shemar";

const Body = () => {
  const arr = useState([]);
  const [resturants, setRestaurants] = arr;

  const [filteredResturants, setFilteredResturants] = useState([]);

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    console.log(json);

    //this is what optinal chaining
    setRestaurants(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setFilteredResturants(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    // console.log(json);
  };

  //this is conditional rendering
  // if (restunarents.length === 0){
  //   return Shemar();
  // }

  //this is also conditional rendering using ternary operator
  return resturants.length === 0 ? (
    <Shemar />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for restaurents"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="search-btn"
            onClick={() => {
              const filteredResturants = resturants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFilteredResturants(filteredResturants);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filtered = resturants.filter(
              (res) => res.info.avgRating > 4.4
            );
            setRestaurants(filtered);
          }}
        >
          Top Rated Restaurents
        </button>
      </div>

      <div className="rs-container">
        {filteredResturants.map((restaurant) => (
          <Resturentcard key={restaurant.info.id} rsData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
