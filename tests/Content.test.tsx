import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getSpecificContentEntry,
  getSpecificContentModel,
  getContentEntriesOfAModel,
} from "../src/API/MiddlewareAPICalls";
import Content from "../src/components/Pages/Contents/Content";
import type {
  contentInterface,
  modelInterface,
} from "../src/interfaces/ModelInterface";
import userEvent from "@testing-library/user-event";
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

function renderContent() {
  return render(
    <MemoryRouter initialEntries={[`/content/${entry.id}`]}>
      <Routes>
        <Route path="/content/:entryId" element={<Content />} />
      </Routes>
    </MemoryRouter>,
  );
}
const entry = {
  id: "01a2529e-b5d3-7dd6-b1c0-5c5893359032",
  modelUuid: "ace",
  createdAt: "2026-12-07T22:27:42.675775Z",
  updatedAt: "2026-12-07T22:28:15.892672Z",
  fields: {
    name: {
      "en-US": "Cipher",
    },
    region: {
      "en-US": "Ustio",
    },
    description: {},
    planes: {
      "en-US": [
        {
          id: "01a15570-b45c-75c9-b031-de80a046660e",
          entryName: "F-15C Eagle",
          fieldName: "f15CEagle",
        },
      ],
    },
  },
  name: "Galm 1/Cipher",
  modelName: "Ace",
} as contentInterface;
const model = {
  uuid: "ace",
  entryName: "Ace",
  fields: [
    {
      id: "name",
      name: "Name",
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

const entritesOfModelType = [
  {
    id: "01a23d6a-afa4-7a34-a15f-4cdc27b02240",
    modelUuid: "planes",
    updatedAt: "2026-12-04T20:50:54.43001Z",
    name: "F-15C Eagle",
    modelName: "Planes",
  },
  {
    id: "01a23d6b-c604-7e71-bdaf-58908a8ee752",
    modelUuid: "planes",
    updatedAt: "2026-12-05T01:40:16.819706Z",
    name: "F-22A Raptor",
    modelName: "Planes",
  },
  {
    id: "01a24ed8-6179-7a91-a27b-50896f42ecf5",
    modelUuid: "planes",
    updatedAt: "2026-12-07T04:52:13.289835Z",
    name: "F-4E Phantom II",
    modelName: "Planes",
  },
  {
    id: "01a23d69-c3c3-7fac-92ad-1c4e7d07131c",
    modelUuid: "planes",
    updatedAt: "2026-12-07T21:31:14.529434Z",
    name: "ADF-11F Raven",
    modelName: "Planes",
  },
];

describe("Page: Content", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getSpecificContentModel).mockResolvedValue(model);
    vi.mocked(getSpecificContentEntry).mockResolvedValue(entry);
    vi.mocked(getContentEntriesOfAModel).mockResolvedValue(
      entritesOfModelType as never,
    );
  });
  it("Loading State", () => {
    renderContent();
    expect(screen.getAllByText("Loading...")).toHaveLength(2);
  });
  it("Fetches the entry by route param, then the model by modelUuid", async () => {
    renderContent();
    await screen.findByText(entry.name);

    expect(getSpecificContentEntry).toHaveBeenCalledWith(entry.id);
    expect(getSpecificContentModel).toHaveBeenCalledWith(entry.modelUuid);
  });
  it("Builds the model structure in the editor", async () => {
    renderContent();
    await screen.findByText(entry.name);
    expect(screen.getByText(model.fields[0].name)).toBeInTheDocument();
    expect(screen.getByText(model.fields[1].name)).toBeInTheDocument();
    expect(screen.getByText(model.fields[2].name)).toBeInTheDocument();
  });
  it("Fills the texboxes with pulled content", async () => {
    renderContent();
    await screen.findByText(entry.name);

    expect(screen.getByLabelText(model.fields[0].name)).toHaveValue("Cipher");
    expect(screen.getByLabelText(model.fields[1].name)).toHaveValue("Ustio");
    expect(screen.getByLabelText(model.fields[2].name)).toHaveAttribute(
      "placeholder",
      "Empty",
    );
  });
  it("If there is a refrence type then display the refrence component, then open and see data", async () => {
    renderContent();
    await screen.findByText(entry.name);
    expect(screen.getByText(model.fields[3].name)).toBeInTheDocument();
    expect(screen.getByText(entritesOfModelType[0].name)).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", { name: "Add a Refrence" }),
    );
    expect(screen.getByText(entritesOfModelType[1].name)).toBeInTheDocument();
    expect(screen.getByText(entritesOfModelType[2].name)).toBeInTheDocument();
    expect(screen.getByText(entritesOfModelType[3].name)).toBeInTheDocument();
  });
});
