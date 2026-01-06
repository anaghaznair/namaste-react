import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearItem } from "../utils/CardSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const handleClearCart = () => {
    dispatch(clearItem());
  };
  const cartItems = useSelector((store) => store.cart.items);
  return (
    <div>
      <div className="w-6/12 bg-grey-40 mx-auto my-4 shadow-lg p-4  rounded-2xl">
        <div className="flex justify-between">
          <div>
            <h1 className="font-bold text-xl">Cart Items</h1>
          </div>
          <div>
            <button
              className="mb-0 bg-gradient-to-r from-red-400 via-red-500 to-red-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-red-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-red-800/80 text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 transition-all duration-300 ease-in-out"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>
        <ItemList items={cartItems} showAddButton={false} />
        {cartItems.length === 0 && (
          <div className="flex flex-col items-center gap-6">
            <img
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/2xempty_cart_yfxml0"
              className="w-[271px] h-[256px]"
            />
            <div className="font-bold text-xl">Your cart is empty</div>
            <div className="text-gray-600 font-medium">
              You can go to home page to view more restaurants
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
