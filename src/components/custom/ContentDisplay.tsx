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
import { fields } from "../../constants/Fields";
import { languageCodes } from "../../constants/LanguageCodes";
import { types } from "../../constants/Types";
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
    /** No locale needed area */
    if (
      fieldType.toLowerCase() === types.reference &&
      typeof newValue !== "string"
    ) {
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
    if (typeof newValue === types.string) {
      setRowContentData((prev) => ({
        ...prev,
        [fieldName]: {
          [locale]: newValue,
        },
      }));
      return;
    }
  };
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
              <>
                <TableCell key={row[fields.name]}>
                  <label htmlFor={`field-${row[fields.name]}`}>
                    {row[fields.name]}
                  </label>
                </TableCell>
              </>
            </TableRow>
            {row.type.toLowerCase() === types.reference ? (
              <RefrenceContainer
                modelName={row[fields.name]}
                modelId={row[fields.id]}
                // @ts-ignore
                refrences={rowContentData[row.id]?.[languageCodes.enUS]}
                onChange={(refrencesLinked: referenceInterface[]) => {
                  updateField(
                    row.id,
                    languageCodes.enUS,
                    refrencesLinked,
                    row.type,
                  );
                }}
              />
            ) : (
              <Input
                id={`field-${row[fields.name]}`}
                className="bg-black text-white border-white/20 placeholder:text-white/40 focus-visible:ring-white/40"
                placeholder={"Empty"}
                defaultValue={
                  // @ts-ignore
                  rowContentData[row.id]?.[languageCodes.enUS]?.toString() || ""
                }
                onChange={(e) => {
                  updateField(
                    row.id,
                    languageCodes.enUS,
                    e.target.value,
                    row.type,
                  );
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
