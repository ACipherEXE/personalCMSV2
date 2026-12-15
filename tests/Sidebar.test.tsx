import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SideBar from "../src/components/custom/SideBar";
import userEvent from "@testing-library/user-event";

const sidebarItems = ["Model", "JSON structure"];
var selectedSidebarItem = sidebarItems[0];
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

  it("When a sidebarItem is clicked it should change the selectedSidebarItem", async () => {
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
