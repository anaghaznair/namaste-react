import { render, screen, act, fireEvent } from "@testing-library/react";
import Body from "../Body";
import MOCK_DATA from "./Mock/SearchMockData.json";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MOCK_DATA);
    },
  });
});

test("Should render the Body component with Search", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Body />
      </BrowserRouter>
    )
  );

  const search = screen.getByRole("button", { name: "Search" });
  const searchInput = screen.getByPlaceholderText("Search");
  fireEvent.change(searchInput, { target: { value: "pizza" } });
  fireEvent.click(search);
  const finalList = screen.getAllByTestId("resCard");
  expect(finalList.length).toBe(2);

  const topRatedButton = screen.getByRole("button", {
    name: "Top Rated Restaurants",
  });
  fireEvent.click(topRatedButton);
  const topRatedList = screen.getAllByTestId("resCard");
  expect(topRatedList.length).toBe(1);
});
