import { useDispatch } from "react-redux";
import { CDN_URL } from "../utils/constants";
import { addItem } from "../utils/CardSlice";
const ItemList = ({ items, showAddButton }) => {
  const dispatch = useDispatch();

  const handleClickOnAdd = (res) => {
    dispatch(addItem(res));
  };

  return (
    <div>
      <ul>
        {items.map((res) => (
          <li key={res?.card?.info?.id}>
            <div
              data-testid="fooditems"
              className="flex justify-between mt-10 mb-5 pb-10 border-b border-gray-200 last:border-b-0"
            >
              <div className="flex flex-col justify-items-start text-start w-[450px]">
                <h1 className="font-bold text-gray-700">
                  {res?.card?.info?.name}
                </h1>
                <h2 className="font-bold">
                  ₹
                  {res?.card?.info?.price
                    ? res?.card?.info?.price / 100
                    : res?.card?.info?.defaultPrice / 100}
                </h2>
                <h3 className="text-gray-500 font-medium">
                  {res?.card?.info?.description}
                </h3>
              </div>
              <div className="w-[156px] h-[144pxpx] relative">
                <img
                  className="w-[100%] h-[100%] rounded-2xl"
                  src={CDN_URL + res?.card?.info?.imageId}
                  alt="Meghna biriyani"
                />
                {showAddButton && (
                  <button
                    className="absolute bottom-[-16px] left-7 bg-gray-100 p-1 rounded-lt-lg w-[100px] text-green-600 font-bold shadow-lg rounded-lg "
                    onClick={() => {
                      handleClickOnAdd(res);
                    }}
                  >
                    ADD
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ItemList;
