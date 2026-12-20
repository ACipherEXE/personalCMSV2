import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Link } from "react-router-dom";
import { contentPath } from "../../paths/content-path";
import type {
  contentInterface,
  LocalizedField,
  referenceInterface,
} from "../../interfaces/ModelInterface";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { formatDate } from "../../functions/DateFixes";
import { getContentEntriesOfAModel } from "../../API/MiddlewareAPICalls";
import { camelCaseGenerator } from "../../functions/StringFixes";
interface RefrenceContainerProps {
  onChange: (references: referenceInterface[]) => void;
  modelName: string;
  modelId: string;
  refrences: referenceInterface[];
}
function RefrenceContainer({
  modelName,
  modelId,
  onChange,
  refrences,
}: RefrenceContainerProps) {
  // Is the popup open or closed
  const [open, setOpen] = useState(false);
  const [refrenceList, setRefrenceList] = useState(refrences || []);
  const [entries, setEntries] = useState<contentInterface[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchModels = async () => {
      setIsLoading(true);
      const entries = (await getContentEntriesOfAModel(modelId)) || [];
      setEntries(entries);
      setIsLoading(false);
    };

    fetchModels();
  }, [open]);
  useEffect(() => {
    onChange(refrenceList);
  }, [refrenceList]);

  function addToRefrenceList(refrence: any) {
    setRefrenceList((prev) => [
      ...prev,
      {
        id: refrence.id,
        entryName: refrence.name,
        fieldName: camelCaseGenerator(refrence.name),
      },
    ]);
  }
  function removeFromRefrenceList(arrayNumber: number) {
    setRefrenceList((prev) => prev.filter((_, i) => i !== arrayNumber));
  }

  return (
    <>
      <div className="flex w-full flex-col gap-4">
        {/** List of refrences */}
        {/** Improvement wanted: Would like to have a slide out when a ref is clicked*/}
        {refrenceList.map((refrence, id) => (
          <div className="flex w-full min-w-0 flex-row items-center justify-center gap-3 rounded-lg border border-white/20 bg-black px-2.5 py-4">
            <Link
              to={`${contentPath.contentEntry + refrence.id}`}
              target="_blank"
              className="min-w-0 truncate text-lg font-bold text-blue-500 hover:text-blue-700"
            >
              {refrence.entryName}
            </Link>
            <Button
              type="button"
              onClick={() => removeFromRefrenceList(id)}
              className="shrink-0 border-red-500 bg-black text-red-500"
            >
              Remove
            </Button>
          </div>
        ))}
        {/** Add refrences */}
        <div className="flex w-full min-w-0 flex-col items-center gap-3 rounded-lg border border-white/20 bg-black px-2.5 py-4">
          <Dialog
            open={open}
            onOpenChange={(open) => {
              setOpen(open);
              if (!open) {
              }
            }}
          >
            <DialogTrigger asChild>
              <Button className="bg-black text-white border border-white/20 hover:bg-white/10 h">
                Add a Refrence
              </Button>
            </DialogTrigger>

            <DialogContent className="bg-black text-white border-white/20">
              <DialogHeader>
                <DialogTitle className="text-white">
                  Add a {modelName} entry to refrence
                </DialogTitle>
                <DialogDescription className="text-white/60">
                  Click a {modelName} entry you would like to refrence, click
                  outside or the "X" when done.
                </DialogDescription>
              </DialogHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-white">Name</TableHead>
                    <TableHead className="text-white">Last Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center">
                        Loading...
                      </TableCell>
                    </TableRow>
                  ) : (
                    <>
                      {entries.length > 0 ? (
                        <>
                          {entries.map((entrie) => (
                            <TableRow key={entrie.id}>
                              <TableCell>
                                <div
                                  id={`field-${modelName}`}
                                  onClick={() => addToRefrenceList(entrie)}
                                  className="text-blue-500 font-bold hover:text-blue-700 text-lg"
                                >
                                  {entrie.name}
                                </div>
                              </TableCell>
                              <TableCell>
                                {formatDate(entrie.updatedAt)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </>
                      ) : (
                        <>
                          <TableRow>
                            <TableCell colSpan={3} className="text-center">
                              No content entries / Something went wrong{" "}
                              {"(╥﹏╥)"}
                            </TableCell>
                          </TableRow>
                        </>
                      )}
                    </>
                  )}
                </TableBody>
              </Table>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
}

export default RefrenceContainer;
