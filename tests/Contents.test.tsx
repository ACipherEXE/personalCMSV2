import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Contents from "../src/components/Pages/Contents/Contents";
import {
  getContentEntries,
  getContentModels,
} from "../src/API/MiddlewareAPICalls";
import { contentPath } from "../src/paths/content-path";

// 1. Replace the API so no real network/Supabase calls happen
vi.mock("@/API/MiddlewareAPICalls", () => ({
  getContentModels: vi.fn(),
  getContentEntries: vi.fn(),
  createContentEntry: vi.fn(),
}));

// 2. Keep the real router, but swap useNavigate for a spy
const navigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router-dom")>()),
  useNavigate: () => navigate,
}));

const entries = [
  {
    id: "01a2529e-b5d3-7dd6-b1c0-5c5893359032",
    modelUuid: "ace",
    createdAt: "2026-12-07T22:27:42.675775Z",
    updatedAt: "2026-12-07T22:28:15.892672Z",
    name: "Galm 1 - Cipher",
    modelName: "Ace",
  },
  {
    id: "01a2529d-3627-7577-9a49-85a614d28665",
    modelUuid: "plane",
    createdAt: "2026-12-07T22:26:04.455058Z",
    updatedAt: "2026-12-11T04:44:41.855588Z",
    name: "F-15C Eagle",
    modelName: "Plane",
  },
];

function renderContents() {
  return render(
    <MemoryRouter>
      <Contents />
    </MemoryRouter>,
  );
}
beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getContentModels).mockResolvedValue([
    { entryName: "Reference", uuid: "m1" },
  ] as never);
});
describe("Page: Contents", () => {
  it("Loading State", () => {
    vi.mocked(getContentEntries).mockResolvedValue(entries as never);
    renderContents();

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders each entry as a link to its page", async () => {
    vi.mocked(getContentEntries).mockResolvedValue(entries as never);
    renderContents();
    expect(
      await screen.findByRole("link", { name: "F-15C Eagle" }),
    ).toHaveAttribute("href", `${contentPath.contentEntry}${entries[1].id}`);
    expect(screen.getByRole("cell", { name: "Plane" })).toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  it("shows the empty message when there are no entries", async () => {
    vi.mocked(getContentEntries).mockResolvedValue([] as never);
    renderContents();

    expect(
      await screen.findByText("No Models / Something went wrong"),
    ).toBeInTheDocument();
  });

  it("shows the empty message when the API returns nothing", async () => {
    vi.mocked(getContentEntries).mockResolvedValue(undefined as never);
    renderContents();

    expect(
      await screen.findByText("No Models / Something went wrong"),
    ).toBeInTheDocument();
  });

  it("loads models and entries once on mount", async () => {
    vi.mocked(getContentEntries).mockResolvedValue(entries as never);
    renderContents();

    await screen.findByText("Plane");

    expect(getContentModels).toHaveBeenCalledTimes(1);
    expect(getContentEntries).toHaveBeenCalledTimes(1);
  });
});
