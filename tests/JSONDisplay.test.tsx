import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import JSONDisplay from "../src/components/custom/JSONDisplay";
beforeEach(() => {
  vi.clearAllMocks();
});
const modelStructure = [
  {
    uuid: "theYoungYellow",
    entry_name: "The Young Yellow",
    last_updated: "March 11, 2015",
    created_at: "March 11, 2015",
  },
  {
    uuid: "theSkyCrawlersInnocentAces",
    entry_name: "The Sky Crawlers Innocent Aces",
    last_updated: "October 16, 2008",
    created_at: "October 16, 2008",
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
