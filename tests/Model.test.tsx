import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { getSpecificContentModel } from "../src/API/MiddlewareAPICalls";
import type { modelInterface } from "../src/interfaces/ModelInterface";
import Model from "../src/components/Pages/Models/Model";
vi.mock("@/API/MiddlewareAPICalls", () => ({
  getSpecificContentEntry: vi.fn(),
  getSpecificContentModel: vi.fn(),
  getContentEntriesOfAModel: vi.fn(),
}));
const navigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router-dom")>()),
  useNavigate: () => navigate,
}));
const model = {
  uuid: "ace",
  entryName: "Ace",
  fields: [
    {
      id: "aceName",
      name: "Ace Name",
      type: "symbol",
      omitted: false,
      disabled: false,
      required: true,
      localized: false,
      validations: [
        {
          unique: true,
        },
      ],
    },
    {
      id: "region",
      name: "Region",
      type: "string",
      omitted: false,
      disabled: false,
      required: true,
      localized: false,
      validations: [
        {
          unique: true,
        },
      ],
    },
    {
      id: "description",
      name: "Description",
      type: "string",
      omitted: false,
      disabled: false,
      required: true,
      localized: false,
      validations: [
        {
          unique: true,
        },
      ],
    },
    {
      id: "planes",
      name: "Planes",
      type: "reference",
      omitted: false,
      disabled: false,
      required: true,
      localized: false,
      validations: [
        {
          unique: true,
        },
      ],
    },
  ],
  createdAt: "2026-05-28T00:00:00Z",
  lastUpdated: "2026-12-07T20:35:37.174469Z",
} as modelInterface;

function renderModel() {
  return render(
    <MemoryRouter initialEntries={[`/model/${model.uuid}`]}>
      <Routes>
        <Route path="/model/:modelId" element={<Model />} />
      </Routes>
    </MemoryRouter>,
  );
}
describe("Page: Model", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getSpecificContentModel).mockResolvedValue(model);
  });
  it("Loading State", () => {
    renderModel();
    expect(screen.getAllByText("Loading...")).toHaveLength(2);
  });
  it("Builds the model structure in the editor", async () => {
    renderModel();
    expect(await screen.findByText(model.entryName)).toBeInTheDocument();
    expect(screen.getByText(model.fields[0].name)).toBeInTheDocument();
    expect(screen.getByText(model.fields[1].name)).toBeInTheDocument();
    expect(screen.getByText(model.fields[2].name)).toBeInTheDocument();
    expect(screen.getByText("JSON structure")).toBeInTheDocument();
    expect(screen.getByText("← Back")).toBeInTheDocument();
  });
});
