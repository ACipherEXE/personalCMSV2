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
function RefrenceDropdown({
  dropdownOptions = [],
  output,
}: RefrenceDropdownInterface) {
  // The selected input of the user from the drop down. If nothing is selected a error ill occur.
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedTypeUuid, setSelectedTypeUuid] = useState<string | null>(null);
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
          {!selectedType ? "Choose a model you want to refrence" : selectedType}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full bg-black text-white border-white/20">
        {refrences.map((type) => (
          <DropdownMenuItem
            key={type.uuid}
            onSelect={() => {
              setSelectedType(type.entryName);
              setSelectedTypeUuid(type.uuid);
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
