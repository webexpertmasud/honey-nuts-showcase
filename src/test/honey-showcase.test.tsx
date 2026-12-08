import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HoneyNutsPage } from "@/components/HoneyNutsPage";

describe("Showcase ordering", () => {
  it("keeps ordering unavailable and displays the selected sample rather than submitting an order", () => {
    render(<HoneyNutsPage productImage="/test-product.webp" ingredients={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));
    fireEvent.click(screen.getByRole("button", { name: "250g" }));
    fireEvent.click(screen.getByRole("button", { name: "Order Now" }));
    expect(screen.getByText("Thank you for your interest in 2 × 250g jar. Online ordering is not open yet.")).toBeInTheDocument();
  });
});
