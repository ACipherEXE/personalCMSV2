import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import SideBar from "../src/components/custom/SideBar";
import userEvent from "@testing-library/user-event";

const sidebarItems = ["Model", "JSON structure"];
var selectedSidebarItem = sidebarItems[0];
const buttonText = "Wings of theve";

const sidebarDummyFunction = vi.fn();
beforeEach(() => {
  vi.clearAllMocks();
});
describe("SideBar", () => {
  it("It should render all sidebar items", () => {
    render(
      <SideBar
        sidebarItems={sidebarItems}
        onItemClick={(item: string) => {
          selectedSidebarItem = item;
        }}
      />,
    );
    expect(screen.getByText(sidebarItems[0])).toBeInTheDocument();
    expect(screen.getByText(sidebarItems[1])).toBeInTheDocument();
  });

  it("When a sidebarItem is clicked it should update the selectedSidebarItem", async () => {
    render(
      <SideBar
        sidebarItems={sidebarItems}
        onItemClick={(item: string) => {
          selectedSidebarItem = item;
        }}
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: sidebarItems[1] }),
    );
    expect(screen.getByText(sidebarItems[0])).toBeInTheDocument();
    expect(screen.getByText(sidebarItems[1])).toBeInTheDocument();
    expect(selectedSidebarItem).toBe(sidebarItems[1]);
  });
});

describe("SideBar with button", () => {
  it("It should render all sidebar items with buttonText", () => {
    render(
      <SideBar
        sidebarItems={sidebarItems}
        onItemClick={(item: string) => {
          selectedSidebarItem = item;
        }}
        buttonText={buttonText}
        onButtonClick={sidebarDummyFunction}
      />,
    );
    expect(screen.getByText(sidebarItems[0])).toBeInTheDocument();
    expect(screen.getByText(sidebarItems[1])).toBeInTheDocument();
    expect(screen.getByText(buttonText)).toBeInTheDocument();
  });

  it("When a sidebarItem is clicked it should update the selectedSidebarItem", async () => {
    render(
      <SideBar
        sidebarItems={sidebarItems}
        onItemClick={(item: string) => {
          selectedSidebarItem = item;
        }}
        buttonText={buttonText}
        onButtonClick={sidebarDummyFunction}
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: sidebarItems[1] }),
    );
    expect(screen.getByText(sidebarItems[0])).toBeInTheDocument();
    expect(screen.getByText(sidebarItems[1])).toBeInTheDocument();
    expect(screen.getByText(buttonText)).toBeInTheDocument();
    expect(selectedSidebarItem).toBe(sidebarItems[1]);
  });
  it("When a button is clicked it should trigger a function", async () => {
    render(
      <SideBar
        sidebarItems={sidebarItems}
        onItemClick={(item: string) => {
          selectedSidebarItem = item;
        }}
        buttonText={buttonText}
        onButtonClick={sidebarDummyFunction}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: buttonText }));
    expect(screen.getByText(sidebarItems[0])).toBeInTheDocument();
    expect(screen.getByText(sidebarItems[1])).toBeInTheDocument();
    expect(screen.getByText(buttonText)).toBeInTheDocument();
    expect(sidebarDummyFunction).toHaveBeenCalledTimes(1);
  });
});
