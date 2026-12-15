import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import JSONDisplay from "../src/components/custom/JSONDisplay";
import { mockModelData } from "../src/mockData/ModelData";
beforeEach(() => {
  vi.clearAllMocks();
});
const modelStructure = mockModelData;
describe("JSONDisplay", () => {
  it("It should render the JSON object", () => {
    const { container } = render(<JSONDisplay rawJSON={modelStructure} />);
    const pre = container.querySelector("pre");
    expect(pre).toBeInTheDocument();
    expect(pre?.textContent).toBe(JSON.stringify(modelStructure, null, 2));
  });
});
