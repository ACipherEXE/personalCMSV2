import { useEffect, useState } from "react";
// import {
//   getSpecificContentEntry,
//   getSpecificContentModel,
// } from "../../../API/superBaseAPICalls";
import {
  getSpecificContentEntry,
  getSpecificContentModel,
  updateSpecificContentEntry,
} from "../../../API/MiddlewareAPICalls";
import type {
  contentInterface,
  modelInterface,
} from "../../../interfaces/ModelInterface";
import SideBar from "../../custom/SideBar";
import { Button } from "../../ui/button";
import { useNavigate, useParams } from "react-router-dom";
import JSONDisplay from "../../custom/JSONDisplay";
import ContentDisplay from "../../custom/ContentDisplay";
import { contentPath } from "../../../paths/content-path";

function Content() {
  const { entryId } = useParams();
  const [modelStructure, setModelStructure] = useState<modelInterface | null>(
    null,
  );
  const [entryStructure, setEntryStructure] = useState<contentInterface | null>(
    null,
  );
  const sidebarItems = ["Content Editor", "JSON structure"];
  const [selectedSidebarItem, setSelectedSidebarItem] = useState<string | null>(
    sidebarItems[0],
  );
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const handleSidebarClick = (item: string) => {
    setSelectedSidebarItem(item);
  };
  useEffect(() => {
    const fetchSpecificContent = async () => {
      if (!entryId) return;
      const entry = (await getSpecificContentEntry(entryId)) || null;
      if (!entry?.modelUuid) return;
      const model = (await getSpecificContentModel(entry.modelUuid)) || null;
      console.log("model", model);
      console.log("entry", entry);
      setModelStructure(model ?? null);
      setEntryStructure(entry ?? null);
      setIsLoading(false);
    };
    fetchSpecificContent();
  }, [entryId]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-4 p-4 border-b border-gray-700">
        <Button
          variant="ghost"
          onClick={() => navigate(contentPath.content)}
          className="text-white"
        >
          ← Back
        </Button>
        <h1 className="text-white text-xl font-semibold">
          {entryStructure?.name ?? "Loading..."}
        </h1>
      </div>

      <div className="flex flex-1">
        {!isLoading && (
          <SideBar
            sidebarItems={sidebarItems}
            onItemClick={handleSidebarClick}
            buttonText="Publish"
            onButtonClick={() => {
              if (!entryStructure || !entryId) return;
              console.log("entryStructure?.fields", entryStructure?.fields);
              updateSpecificContentEntry(entryId, entryStructure?.fields);
            }}
          />
        )}
        <main className="flex-1 p-4">
          {isLoading ? (
            <div className="text-white text-center">Loading...</div>
          ) : !modelStructure ? (
            <div className="text-white text-center">Model not found</div>
          ) : (
            <>
              {selectedSidebarItem === sidebarItems[0] &&
                modelStructure?.fields && (
                  <ContentDisplay
                    headers={["Content Editor"]}
                    rows={modelStructure.fields}
                    rowsContent={entryStructure?.fields || {}}
                    modifiedContent={(output) => {
                      setEntryStructure((prev) => {
                        console.log("output", output);
                        if (!prev) return prev;
                        return {
                          ...prev,
                          fields: output,
                        };
                      });
                    }}
                  />
                )}
              {selectedSidebarItem === sidebarItems[1] &&
                modelStructure?.fields && (
                  <JSONDisplay rawJSON={modelStructure} />
                )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default Content;
