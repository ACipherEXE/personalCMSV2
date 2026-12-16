import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import TableDisplay from "../src/components/custom/TableDisplay";
import userEvent from "@testing-library/user-event";
import { typesList } from "../src/constants/Types";
import type { modelInterface } from "../src/interfaces/ModelInterface";

const modelStructure = {
  uuid: "genericContainer",
  entryName: "Generic Container",
  fields: [
    {
      id: "sampleOfMyWork",
      name: "Sample of my work",
      type: "String",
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
      id: "generic",
      name: "Generic",
      type: "Reference",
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
  createdAt: "2026-12-07T23:10:53.569509Z",
  lastUpdated: "2026-12-15T16:44:31.139313Z",
} as modelInterface;
const modelId = modelStructure.uuid;
const addNewFieldDummy = vi.fn();
const removeFieldFromContentModelDummy = vi.fn();
beforeEach(() => {
  vi.clearAllMocks();
});
describe("TableDisplay", () => {
  it("Adding a field", async () => {
    const user = userEvent.setup();
    render(
      modelStructure?.fields && (
        <TableDisplay
          headers={["Name", "Type", "Action"]}
          rows={modelStructure.fields}
          rowKeys={["name", "type", "action"]}
          dropdownOptions={typesList}
          addNewField={async ({ userInput, selectedType }) => {
            if (modelId) {
              addNewFieldDummy(userInput, selectedType);
            }
          }}
          removeField={async (fieldName) => {
            if (modelId) {
              removeFieldFromContentModelDummy(fieldName);
            }
          }}
        />
      ),
    );
    // Table should have data
    expect(screen.getByText(modelStructure.fields[0].name)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[0].type)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[1].name)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[1].type)).toBeInTheDocument();
    // Pop up should appear
    await userEvent.click(
      screen.getByRole("button", { name: "Add New Field" }),
    );
    expect(screen.getByText("Create Field")).toBeInTheDocument();
    expect(screen.getByText("Choose a type")).toBeInTheDocument();
    // Create a new field
    await userEvent.click(
      screen.getByRole("button", { name: "Choose a type" }),
    );
    await userEvent.click(screen.getByRole("menuitem", { name: "String" }));
    await user.type(
      screen.getByPlaceholderText("Field name"),
      "This is a test",
    );
    expect(screen.getByPlaceholderText("Field name")).toHaveValue(
      "This is a test",
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Add New Field" }),
    );
    expect(addNewFieldDummy).toHaveBeenCalledTimes(1);
  });
  it("Remove a field", async () => {
    const user = userEvent.setup();
    render(
      modelStructure?.fields && (
        <TableDisplay
          headers={["Name", "Type", "Action"]}
          rows={modelStructure.fields}
          rowKeys={["name", "type", "action"]}
          dropdownOptions={typesList}
          addNewField={async ({ userInput, selectedType }) => {
            if (modelId) {
              addNewFieldDummy(userInput, selectedType);
            }
          }}
          removeField={async (fieldName) => {
            if (modelId) {
              removeFieldFromContentModelDummy(fieldName);
            }
          }}
        />
      ),
    );
    // Table should have data
    expect(screen.getByText(modelStructure.fields[0].name)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[0].type)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[1].name)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[1].type)).toBeInTheDocument();

    await user.click(
      within(screen.getByRole("row", { name: /Generic/ })).getByRole("button", {
        name: "Remove",
      }),
    );
    expect(removeFieldFromContentModelDummy).toHaveBeenCalledTimes(1);
  });
});
