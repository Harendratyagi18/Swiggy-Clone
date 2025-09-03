// import RestaurantCard from "./RestaurantCard";
// import { useState, useEffect } from "react";
// import Shimmer from "./Shimmer";
// import res from "../utils/mockData";
// import{Link} from "react-router-dom";


// const Body = () => {
//   const [listOfRestaurants, setlistOfRestaurant] = useState([]);
//   const [filteredRestaurants, setFilteredRestaurants] = useState([]);
//   const [searchText, setSearchText] = useState("");


//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     const data = await fetch(
//       "https://www.swiggy.com/dapi/restaurants/list/v5?lat=27.49870&lng=77.66690&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
//     const json = await data.json();
//     console.log(json);
//     setlistOfRestaurant(json.data.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants );
//     setFilteredRestaurants(json.data.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    
      
//   };


//   return listOfRestaurants.length === 0 ? (<Shimmer />)

//     : (
//       <div className="body">
//         <div className="filter">
//           <div className="search">
//             <input type="text" className="search-box" value={searchText} onChange={(e) => {
//               setSearchText(e.target.value);
//             }} />
//             <button onClick={() => {
//               console.log(searchText);
//               const filteredRestaurant = listOfRestaurants.filter(
//                 (res) => res.info.name.toLowerCase().includes(searchText.toLowerCase())
//               );
//               setFilteredRestaurants(filteredRestaurant);
//             }}>Search</button>

//             <button
//               className="filter-btn"
//               onClick={() => {
//                 const filteredList = listOfRestaurants.filter(
//                   (res) => res.info.avgRating > 4
//                 );
//                 setFilteredRestaurants(filteredList);
//               }}
//             >top rated restaurants</button>
//           </div>
//         </div>

//         <div className="res-container">

//           {filteredRestaurants.map((restaurant) => (
//            <Link 
//            key={restaurant.info.id}
//            to ={"/restaurants/"+restaurant.info.id}> <RestaurantCard  resData={restaurant} /></Link>
//           ))}



//         </div>
//       </div>
//     );
// };


// export default Body;



import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import res from "../utils/mockData";
import { Link } from "react-router-dom";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  const fetchData = async () => {
    try {
      const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=27.49870&lng=77.66690&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await data.json();
      // Log the structure for debugging
      console.log(json.data.cards);

      const restaurants =
        json.data.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants ||
        [];

      // If API returns no restaurants, fallback to mock data
      if (restaurants.length === 0) {
        setListOfRestaurants(res);
        setFilteredRestaurants(res);
      } else {
        setListOfRestaurants(restaurants);
        setFilteredRestaurants(restaurants);
      }
    } catch (error) {
      // On error (CORS, network, etc.), fallback to mock data
      console.error("Fetch error, using mock data:", error);
      setListOfRestaurants(res);
      setFilteredRestaurants(res);
    }
  };

  if (listOfRestaurants.length === 0) return <Shimmer />;

  return (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            onClick={() => {
              const filteredRestaurant = listOfRestaurants.filter(
                (res) =>
                  res.info.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase())
              );
              setFilteredRestaurants(filteredRestaurant);
            }}
          >
            Search
          </button>

          <button
            className="filter-btn"
            onClick={() => {
              const filteredList = listOfRestaurants.filter(
                (res) => res.info.avgRating > 4
              );
              setFilteredRestaurants(filteredList);
            }}
          >
            top rated restaurants
          </button>
        </div>
      </div>

      <div className="res-container">
        {filteredRestaurants.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={"/restaurants/" + restaurant.info.id}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;