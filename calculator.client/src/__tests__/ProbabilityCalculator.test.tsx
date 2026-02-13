import React from "react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

import renderWithProviders from "@/Utils/test-utils";
import ProbabilityCalculator from "@/Components/ProbabilityCalculator";
import probabilityCalculatorApiService from "@/Services/Api/ProbabilityCalculatorApiService";

describe("ProbabilityCalculator component", () => {
  it("renders calculator form", () => {
    renderWithProviders(<ProbabilityCalculator />);
    expect(screen.getByText(/Probability Calculator/i)).toBeInTheDocument();
    expect(screen.getAllByLabelText(/Probability A/i)).toHaveLength(1);
    expect(screen.getAllByLabelText(/Probability B/i)).toHaveLength(1);
    expect(screen.getAllByPlaceholderText(/Select function/i)).toHaveLength(1);
    expect(screen.getByText("Calculate")).toBeInTheDocument();
  });

  it("shows validation error when submitting empty form", async () => {
    renderWithProviders(<ProbabilityCalculator />);
    fireEvent.click(screen.getByRole("button", { name: /calculate/i }));

    expect(
      await screen.findByText(/Probability A is required/i),
    ).toBeInTheDocument();
  });

  it("displays result after successful calculation", async () => {
    vi.spyOn(probabilityCalculatorApiService, "calculate").mockResolvedValue({
      result: 0.25,
    });
    renderWithProviders(<ProbabilityCalculator />);

    fireEvent.change(screen.getByLabelText(/Probability A/i), {
      target: { value: "0.5" },
    });

    fireEvent.change(screen.getByLabelText(/Probability B/i), {
      target: { value: "0.5" },
    });

    await userEvent.click(screen.getByPlaceholderText("Select function"));
    await userEvent.click(screen.getByRole("option", { name: "Either" }));

    fireEvent.click(screen.getByText("Calculate"));

    await waitFor(
      () => {
        expect(screen.getByText(/Result:/i)).toBeInTheDocument();
        // expect(screen.getByTestId("result")).toHaveTextContent("0.25");
      },
      { timeout: 2000 },
    );
  });
});
