import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getSpecificContentEntry,
  getSpecificContentModel,
} from "../src/API/MiddlewareAPICalls";
import { contentPath } from "../src/paths/content-path";
import { fields } from "../src/constants/Fields";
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
    <MemoryRouter>
      <Content />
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
  uuid: "localizationToken",
  entryName: "Localization Token",
  fields: [
    {
      id: "key",
      name: "Key",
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
      id: "string",
      name: "String",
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
      id: "componentexample",
      name: "ComponentExample",
      type: "Refrence",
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
beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getSpecificContentModel).mockResolvedValue(model as never);
  vi.mocked(getSpecificContentEntry).mockResolvedValue(entry as never);
});
describe("Page: Content", () => {
  it("Loading State", () => {
    renderContent();
    expect(screen.getAllByText("Loading...")).toHaveLength(2);
  });
});
