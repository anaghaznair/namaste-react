const { configureStore } = require("@reduxjs/toolkit");
import cartReducer from "./CardSlice";

const AppStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default AppStore;
