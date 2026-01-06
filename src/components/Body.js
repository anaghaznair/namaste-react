import RestaurentCard, { withPromotedLabel } from "./RestaurentCard";
// import resData from "../utils/mockData";
import { useContext, useEffect, useState } from "react";
import ShimmerCard from "./ShimmerCard";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [listOfRestaurents, setlistOfRestaurents] = useState([]);
  const [filteredtlist, setFilteredList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const PromotedRestaurent = withPromotedLabel(RestaurentCard);

  useEffect(() => {
    fetchData();
  }, []);

  const { loggedInUser, setLoginName } = useContext(UserContext);
  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=8.5424096&lng=76.88536189999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    // console.log(json);
    setlistOfRestaurents(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setFilteredList(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  const onlineStatus = useOnlineStatus();
  if (!onlineStatus) {
    return (
      <div>
        <h1>Ooops!! Looks like you are offline..please try again</h1>
      </div>
    );
  }

  return listOfRestaurents.length === 0 ? (
    <ShimmerCard />
  ) : (
    <div className="body px-4">
      <div className="flex items-center justify-items-start gap-3 py-5 pl-8">
        <div className="relative flex">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-body"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            id="search"
            type="text"
            className="block w-full p-3 ps-9 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body rounded-xl border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 "
            placeholder="Search"
            required
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="absolute end-1.5 bottom-1.5 text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none bg-red-300"
            onClick={() => {
              // const newListOfRes = [...listOfRestaurents];
              const filteredListRest = listOfRestaurents.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFilteredList(filteredListRest);
            }}
          >
            Search
          </button>
        </div>

        <button
          className="mb-0 bg-gradient-to-r from-red-400 via-red-500 to-red-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-red-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-red-800/80 text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 transition-all duration-300 ease-in-out"
          onClick={() => {
            const filteredList = listOfRestaurents.filter(
              (res) => res.info.avgRating > 4.5
            );
            setFilteredList(filteredList);
          }}
        >
          Top Rated Restaurants
        </button>
        <div className="flex shadow-xs rounded-base rounded-xl">
          <span className="border-gray-300 inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-default-medium border-e-0 rounded-s-base rounded-l-xl">
            <svg
              className="w-4 h-4 text-body"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
          </span>
          <input
            type="text"
            id="website-admin"
            className="border-gray-300 rounded-none rounded-e-base block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body rounded-r-xl"
            placeholder="User Name"
            value={loggedInUser}
            onChange={(e) => {
              setLoginName(e.target.value);
            }}
          />
        </div>
      </div>
      <div className="res-container flex flex-wrap p-4 shadow-red-200 gap-2">
        {filteredtlist.map((restaurent) => (
          <Link
            className="w-[350]  mr-2 hover:border-[rgb(232,232,232)] hover:shadow-[0px_0.4rem_1.8rem_rgba(28,28,28,0.12)] box-border p-2.5 hover:rounded-2xl"
            key={restaurent.info.id}
            to={"/restaurant/" + restaurent.info.id}
          >
            {restaurent.info.avgRating >= 4.5 ? (
              <PromotedRestaurent resCard={restaurent} />
            ) : (
              <RestaurentCard resCard={restaurent} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
