import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import NavBar from "../src/components/custom/NavBar";
import { MemoryRouter } from "react-router-dom";
beforeEach(() => {
  vi.clearAllMocks();
});

describe("NavBar", () => {
  it("It should render all sidebar items", () => {
    render(
      <MemoryRouter>
        <NavBar>Ace Combat 04: Shattered Skies</NavBar>
      </MemoryRouter>,
    );

    expect(
      screen.getByText("Ace Combat 04: Shattered Skies"),
    ).toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Models")).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});
