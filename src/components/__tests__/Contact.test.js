import Contact from "../Contact";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

describe("Contact US Test Cases", () => {
  test("Should load contact us component", () => {
    render(<Contact />);

    const header = screen.getByRole("heading");
    expect(header).toBeInTheDocument();
  });

  it("Should load button inside contact component", () => {
    render(<Contact />);

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  test("Should load input inside contact component", () => {
    render(<Contact />);
    const input = screen.getAllByRole("textbox");
    expect(input.length).toBe(5);
  });

  test("Should load text area inside the contact component", () => {
    render(<Contact />);
    const textArea = screen.getByRole("textbox", { name: /message/i });
    expect(textArea).toBeInTheDocument();
  });
});
