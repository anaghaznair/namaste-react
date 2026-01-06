import { render, act, screen, fireEvent } from "@testing-library/react";
import ResMenu from "../ResMenu";
import MOCK_DATA from "./Mock/ResMenu.json";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import AppStore from "../../utils/AppStore";
import "@testing-library/jest-dom";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MOCK_DATA);
    },
  });
});

test("Should load restaurent menu component", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Provider store={AppStore}>
          <ResMenu />
        </Provider>
      </BrowserRouter>
    )
  );
  const accordionHeader = screen.getByText("Recommended (3)");
  fireEvent.click(accordionHeader);
  //   const lengthFood = screen.getAllByTestId("fooditems");
  //   expect(lengthFood.length).toBe(3);
  //   console.log(lengthFood);
});
