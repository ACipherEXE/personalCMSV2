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
  rowKeys: string[];
  modifiedContent: (output: contentFieldsInterface) => void;
}

function ContentDisplay({
  headers,
  rows,
  rowKeys,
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
    /** No locale needed area */
    if (fieldType === "refrence" && typeof newValue !== "string") {
      setRowContentData((prev) => ({
        ...prev,
        [fieldName]: newValue,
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
  console.log(rows);
  useEffect(() => {
    // Send back the latest to content every change!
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
              {rowKeys.map((key) => (
                <>
                  <TableCell key={key}>{row[key]}</TableCell>
                </>
              ))}
            </TableRow>
            {row.type === "refrence" ? (
              <RefrenceContainer
                modelName={row["id"]}
                onChange={(refrencesLinked: string | referenceInterface[]) => {
                  updateField(row.id, "", refrencesLinked, row.type);
                }}
              />
            ) : (
              <Input
                className="bg-black text-white border-white/20 placeholder:text-white/40 focus-visible:ring-white/40"
                placeholder={"Empty"}
                defaultValue={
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
