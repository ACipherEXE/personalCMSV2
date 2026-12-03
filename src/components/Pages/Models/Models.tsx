import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Input } from "../../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

import { Button } from "../../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { modelPath } from "../../../paths/model-paths";
import type { modelInterface } from "../../../interfaces/ModelInterface";
// import { getContentModels } from "../../../API/superBaseAPICalls";
import { useEffect, useState } from "react";
import { formatDate } from "../../../Functions/DateFixes";
import { createModel } from "../../../Functions/ModelMakerAndEditor";
import FieldPopUp from "../../custom/FieldPopUp";
import type { FeldPopUpOutput } from "../../../interfaces/FieldPopUpInterface";
import {
  createContentModel,
  getContentModels,
} from "../../../API/MiddlewareAPICalls";

const currentPage = 1;
const totalPages = 4;

function Models() {
  const navigate = useNavigate();

  const [models, setModels] = useState<modelInterface[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchModels = async () => {
      setIsLoading(true);
      const models = (await getContentModels()) || [];
      setModels(models);
      setIsLoading(false);
    };

    fetchModels();
  }, []);

  /**
   * Will tell the api to make a new model. But if the model has already been made it will throw a error.
   * If not it will navigate to the Model page so the user can modify its structure for its use in entries.
   * @param output - uses the output of FieldPopUp to name the new Model.
   */
  async function createNewModel(output: FeldPopUpOutput): Promise<void> {
    const newModel = await createContentModel(output.userInput);
    if (newModel?.uuid) {
      navigate(`${modelPath.modelEntry}${newModel.uuid}`);
    } else {
      console.log("add a handle for error");
    }
  }
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center w-full">
        <Input placeholder="Search by entry name" className="max-w-sm" />
        <FieldPopUp
          header={"Create Model"}
          description={"Type the name of your new content model."}
          buttonText={"Create"}
          placeholder={"Entry name"}
          onSubmit={(output) => createNewModel(output)}
        />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-white">Model Name</TableHead>
            <TableHead className="text-white">Created</TableHead>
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
              {models.length > 0 ? (
                <>
                  {models.map((model) => (
                    <TableRow key={model.uuid}>
                      <TableCell>
                        <Link
                          to={`${modelPath.modelEntry + model.uuid}`}
                          className="text-blue-500 font-bold hover:text-blue-700 text-lg"
                        >
                          {model.entryName}
                        </Link>
                      </TableCell>
                      <TableCell>{formatDate(model.createdAt)}</TableCell>
                      <TableCell>{formatDate(model.lastUpdated)}</TableCell>
                    </TableRow>
                  ))}
                </>
              ) : (
                <>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center">
                      No Models / Something went wrong
                    </TableCell>
                  </TableRow>
                </>
              )}
            </>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Page</TableCell>
            <TableCell className="text-right">
              {currentPage} / {totalPages}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>

      {/* Pagination */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous page"
          disabled
        >
          <ArrowLeftIcon className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Next page">
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default Models;
