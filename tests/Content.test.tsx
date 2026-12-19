import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getSpecificContentEntry,
  getSpecificContentModel,
} from "../src/API/MiddlewareAPICalls";
import Content from "../src/components/Pages/Contents/Content";
vi.mock("@/API/MiddlewareAPICalls", () => ({
  getSpecificContentEntry: vi.fn(),
  getSpecificContentModel: vi.fn(),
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
    description: {
      "en-US":
        "A mercenary pilot employed by the Ustio Air Force's 6th Air Division. He was the flight leader of Galm Team and primarily led the squadron during the Belkan War of 1995.",
    },
  },
  name: "Galm 1/Cipher",
  modelName: "Ace",
};
const model = {
  uuid: "ace",
  entryName: "Ace",
  fields: [
    {
      id: "name",
      name: "Name",
      type: "Symbol",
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
  ],
  createdAt: "2026-05-28T00:00:00Z",
  lastUpdated: "2026-12-07T20:35:37.174469Z",
};

describe("Page: Content", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getSpecificContentModel).mockResolvedValue(model as never);
    vi.mocked(getSpecificContentEntry).mockResolvedValue(entry as never);
  });
  it("Loading State", () => {
    renderContent();
    expect(screen.getAllByText("Loading...")).toHaveLength(2);
  });
  it("fetches the entry by route param, then the model by modelUuid", async () => {
    renderContent();
    await screen.findByText(entry.name);

    expect(getSpecificContentEntry).toHaveBeenCalledWith(entry.id);
    expect(getSpecificContentModel).toHaveBeenCalledWith(entry.modelUuid);
  });
});
