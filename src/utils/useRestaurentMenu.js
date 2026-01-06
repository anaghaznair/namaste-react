import { useState, useEffect } from "react";
// import { MENU_API } from "./constants";

const useRestaurentMenu = () => {
  const [menuData, setMenuData] = useState(null);
  useEffect(() => {
    fetchMenuData();
  }, []);
  const fetchMenuData = async function () {
    const data = await fetch(
      "https://namastedev.com/api/v1/listRestaurantMenu/123456"
    );
    const json = await data.json();
    console.log(json);
    setMenuData(json.data);
  };
  return menuData;
};

export default useRestaurentMenu;
