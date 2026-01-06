import RestaurentCard, { withPromotedLabel } from "../RestaurentCard";
import MOCK_DATA from "./Mock/RestaurentMockData";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

test("should render Restaurent Card", () => {
  render(<RestaurentCard resCard={MOCK_DATA} />);

  const restoName = screen.getByText("Dessi Cuppa");
  expect(restoName).toBeInTheDocument();
});

test("should render Restaurent Card with Promoted", () => {
  const PromotedRestaurent = withPromotedLabel(RestaurentCard);
  render(<PromotedRestaurent resCard={MOCK_DATA} />);

  const restoName = screen.getByText("PROMOTED");
  expect(restoName).toBeInTheDocument();
});
