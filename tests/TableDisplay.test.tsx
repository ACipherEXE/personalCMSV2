import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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
  it("It should display the two fields and the types", () => {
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
    expect(screen.getByText(modelStructure.fields[0].name)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[0].type)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[1].name)).toBeInTheDocument();
    expect(screen.getByText(modelStructure.fields[1].type)).toBeInTheDocument();
  });
  it("It should open pop up", async () => {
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
    await userEvent.click(
      screen.getByRole("button", { name: "Add New Field" }),
    );
    expect(screen.getByText("Create Field")).toBeInTheDocument();
    expect(screen.getByText("Choose a type")).toBeInTheDocument();
  });
  it("Add a new field", async () => {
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
    await userEvent.click(
      screen.getByRole("button", { name: "Add New Field" }),
    );
    expect(screen.getByText("Create Field")).toBeInTheDocument();
    expect(screen.getByText("Choose a type")).toBeInTheDocument();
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
});
