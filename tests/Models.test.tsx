import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getContentEntries,
  getContentModels,
} from "../src/API/MiddlewareAPICalls";
import { contentPath } from "../src/paths/content-path";
import Models from "../src/components/Pages/Models/Models";
import { modelPath } from "../src/paths/model-paths";

vi.mock("@/API/MiddlewareAPICalls", () => ({
  getContentModels: vi.fn(),
  getContentEntries: vi.fn(),
  createContentEntry: vi.fn(),
}));

const models = [
  {
    uuid: "ace",
    entryName: "Ace",
    createdAt: "2026-09-28T22:06:48.455Z",
    lastUpdated: "2026-09-28T22:07:55.666Z",
  },
  {
    uuid: "plane",
    entryName: "Plane",
    createdAt: "2026-09-28T22:06:48.455Z",
    lastUpdated: "2026-09-28T22:07:55.666Z",
  },
];
function renderModels() {
  return render(
    <MemoryRouter>
      <Models />
    </MemoryRouter>,
  );
}
describe("Page: Models", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getContentModels).mockResolvedValue(models as never);
  });
  it("Loading State", () => {
    renderModels();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
  it("Renders each model and builds its link to its page", async () => {
    renderModels();
    expect(await screen.findByText("Plane")).toBeInTheDocument();
    expect(await screen.findByText("Ace")).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: "Ace" })).toHaveAttribute(
      "href",
      `${modelPath.modelEntry}${models[0].uuid}`,
    );
    expect(await screen.findByRole("link", { name: "Plane" })).toHaveAttribute(
      "href",
      `${modelPath.modelEntry}${models[1].uuid}`,
    );
  });
});
