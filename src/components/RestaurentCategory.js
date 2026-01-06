import { useState } from "react";
import ItemList from "./ItemList";

const RestaurentCategory = ({ data, showItems, setShowItems }) => {
  // console.log(data);

  const handleClick = function () {
    // console.log("Click");
    setShowItems();
  };
  return (
    <div>
      <div className="w-6/12 bg-grey-40 mx-auto my-4 shadow-lg p-4  rounded-2xl">
        <div
          className="font-bold text-lg flex justify-between cursor-pointer"
          onClick={handleClick}
        >
          <span>
            {data.title} ({data.itemCards.length})
          </span>
          <span> {showItems ? "⬆️" : "⬇️"}</span>
        </div>
        {showItems && <ItemList items={data.itemCards} showAddButton={true} />}
      </div>
      <div></div>
    </div>
  );
};

export default RestaurentCategory;
