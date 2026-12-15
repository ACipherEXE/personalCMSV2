import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import JSONDisplay from "../src/components/custom/JSONDisplay";
beforeEach(() => {
  vi.clearAllMocks();
});
const modelStructure = [
  {
    uuid: "tokenContainer",
    entry_name: "Token Container",
    last_updated: "May 28, 2026",
    created_at: "May 28, 2026",
  },
  {
    uuid: "localizationToken",
    entry_name: "Localization Token",
    last_updated: "May 28, 2026",
    created_at: "May 28, 2026",
  },
];
describe("JSONDisplay", () => {
  it("It should render the JSON object", () => {
    const { container } = render(<JSONDisplay rawJSON={modelStructure} />);
    const pre = container.querySelector("pre");
    expect(pre).toBeInTheDocument();
    expect(pre?.textContent).toBe(JSON.stringify(modelStructure, null, 2));
  });
});
