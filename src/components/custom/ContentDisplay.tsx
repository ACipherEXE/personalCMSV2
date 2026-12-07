import { useEffect, useState } from "react";
import type {
  contentFieldsInterface,
  field,
  LocalizedField,
  referenceInterface,
} from "../../interfaces/ModelInterface";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import RefrenceContainer from "./RefrenceContainer";

interface TableDisplayProps {
  headers: string[];
  rows: field[];
  rowsContent: {
    [fieldName: string]: LocalizedField | referenceInterface[];
  };
  modifiedContent: (output: contentFieldsInterface) => void;
}

function ContentDisplay({
  headers,
  rows,
  rowsContent,
  modifiedContent,
}: TableDisplayProps) {
  const [rowContentData, setRowContentData] = useState(rowsContent);

  const updateField = (
    fieldName: string,
    locale: string,
    newValue: string | referenceInterface[],
    fieldType: string,
  ) => {
    console.log("newValue", newValue);
    /** No locale needed area */
    if (fieldType === "refrence" && typeof newValue !== "string") {
      console.log("newValue", newValue);
      setRowContentData((prev) => ({
        ...prev,
        [fieldName]: {
          [locale]: newValue,
        },
      }));
      return;
    }

    /** Locale needed area */
    if (!locale) return;
    if (typeof newValue === "string") {
      setRowContentData((prev) => ({
        ...prev,
        [fieldName]: {
          [locale]: newValue,
        },
      }));
      return;
    }
  };
  console.log(rowContentData);
  useEffect(() => {
    // Send back the latest to content every change!
    console.log("rowContentData");
    modifiedContent(rowContentData);
  }, [rowContentData]);
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {headers.map((header, i) => (
            <TableHead key={i} className="text-white">
              {header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, i) => (
          <>
            <TableRow key={i}>
              <>
                <TableCell key={row["name"]}>{row["name"]}</TableCell>
              </>
            </TableRow>
            {row.type === "refrence" ? (
              <RefrenceContainer
                modelName={row["name"]}
                modelId={row["id"]}
                // @ts-ignore
                refrences={rowContentData[row.id]?.["en-US"]}
                onChange={(refrencesLinked: referenceInterface[]) => {
                  updateField(row.id, "en-US", refrencesLinked, row.type);
                }}
              />
            ) : (
              <Input
                className="bg-black text-white border-white/20 placeholder:text-white/40 focus-visible:ring-white/40"
                placeholder={"Empty"}
                defaultValue={
                  // @ts-ignore
                  rowContentData[row.id]?.["en-US"]?.toString() || ""
                }
                onChange={(e) => {
                  updateField(row.id, "en-US", e.target.value, row.type);
                }}
              />
            )}
          </>
        ))}
      </TableBody>
    </Table>
  );
}

export default ContentDisplay;
