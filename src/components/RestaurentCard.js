import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurentCard = ({ resCard }) => {
  // const { resCard } = props;
  // console.log(resCard);
  // const {resCard.card.info.name} = props;
  const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } =
    resCard?.info;
  const { deliveryTime } = resCard?.info?.sla;
  const { loggedInUser } = useContext(UserContext);

  return (
    <div data-testid="resCard" className="res-card">
      <div>
        <img
          className="w-[100%] h-[248px] rounded-2xl"
          src={CDN_URL + cloudinaryImageId}
          alt="Meghna biriyani"
        />
      </div>
      <div>
        <h3 className="font-bold">{name}</h3>
        <h4 className="font-normal">{cuisines.join(", ")}</h4>
        <h4 className="font-normal">{avgRating}</h4>
        <h4 className="font-medium">{costForTwo}</h4>
        <h4 className="font-normal">{deliveryTime + " minutes"}</h4>
        <h3 className="font-bold">{loggedInUser}</h3>
      </div>
    </div>
  );
};

export const withPromotedLabel = (RestaurentCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white   p-2 rounded-b-lg">
          PROMOTED
        </label>
        <RestaurentCard {...props} />
      </div>
    );
  };
};

export default RestaurentCard;
