import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import type { RefrenceDropdownInterface } from "../../interfaces/RefrenceDropdownInterface";
import { getContentModelsRefrences } from "../../API/MiddlewareAPICalls";
import type { modelInterface } from "../../interfaces/ModelInterface";
function RefrenceDropdown({ output }: RefrenceDropdownInterface) {
  // The selected input of the user from the drop down. If nothing is selected a error ill occur.
  const [selectedRefrence, setSelectedRefrence] =
    useState<string>("Select a model");
  const [selectedRefrenceUuid, setSelectedRefrenceUuid] =
    useState<string>("null");
  const [refrences, setRefrences] = useState<modelInterface[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchModels = async () => {
      setIsLoading(true);
      const refrences = (await getContentModelsRefrences()) || [];
      setRefrences(refrences);
      setIsLoading(false);
    };
    fetchModels();
  }, []);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="w-full bg-black text-white border-white/20 hover:bg-white/10 hover:text-white"
        >
          {!selectedRefrence
            ? "Choose a model you want to refrence"
            : selectedRefrence}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full bg-black text-white border-white/20">
        {refrences.map((type) => (
          <DropdownMenuItem
            key={type.uuid}
            onSelect={() => {
              output({
                selectedRefrence: type.entryName,
                selectedRefrenceUuid: type.uuid,
              });
              setSelectedRefrence(type.entryName);
              setSelectedRefrenceUuid(type.uuid);
            }}
            className="w-full focus:bg-white focus:text-black"
          >
            {type.entryName}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default RefrenceDropdown;
