import { useState } from "react";
import useRestaurentMenu from "../utils/useRestaurentMenu";
import RestaurentCategory from "./RestaurentCategory";
import ShimmerCard from "./ShimmerCard";

const ResMenu = () => {
  const [showItems, setShowItems] = useState(0);
  const menuData = useRestaurentMenu();
  if (menuData === null) return <ShimmerCard />;
  const { name } = menuData.cards[2].card.card.info;
  const { itemCards } =
    menuData.cards[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card;
  console.log(menuData.cards[4].groupedCard.cardGroupMap.REGULAR.cards);
  const categories =
    menuData.cards[4].groupedCard.cardGroupMap.REGULAR.cards.filter(
      (res) =>
        res?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );

  console.log(categories);
  return (
    <div className="text-center">
      <div>
        {categories.map((res, index) => {
          return (
            <RestaurentCategory
              key={res?.card?.card.title}
              data={res?.card?.card}
              showItems={index === showItems ? true : false}
              setShowItems={() =>
                setShowItems((prev) => (prev === index ? null : index))
              }
            />
          );
        })}
      </div>
    </div>
  );
};

export default ResMenu;
