import { useState } from "react";
import type { field, modelOption } from "../../interfaces/ModelInterface";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import type { FieldPopUpInterface } from "../../interfaces/FieldPopUpInterface";
import RefrenceDropdown from "./RefrenceDropdown";

function FieldPopUp({
  header = "header",
  description = "description",
  buttonText = "Button",
  placeholder = "Placeholder",
  rowCheck = [],
  dropdownPlaceholder = null,
  dropdownOptions = [],
  createMode = false,
  onSubmit,
}: FieldPopUpInterface) {
  // The user input in the text box
  const [userInput, setUserInput] = useState("");
  // The selected input of the user from the drop down. If nothing is selected a error ill occur.
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedTypeUuid, setSelectedTypeUuid] = useState<string | null>(null);
  // If the user want to refrence other components then we need to handle it.
  const [selectedRefrence, setSelectedRefrence] = useState<string>("null");
  const [selectedRefrenceUuid, setSelectedRefrenceUuid] = useState<string>("");
  // Is the popup open or closed
  const [open, setOpen] = useState(false);
  // Error state
  const [error, setError] = useState<boolean>(false);

  // Last check before passing the input back.
  const handleSubmit = () => {
    // Validate user input and selected type
    console.log(selectedTypeUuid);
    if (selectedRefrenceUuid?.toLowerCase() === "refrence") {
      if (
        !selectedRefrence.trim() ||
        (dropdownOptions.length > 0 && !selectedRefrenceUuid)
      ) {
        console.log("Check");
        setError(true);
        return;
      }
      // Check if the userInput already exists in the rows array
      if (
        rowCheck.some(
          (row) =>
            row.name.toLowerCase() === selectedRefrenceUuid.toLowerCase(),
        )
      ) {
        console.log("Check1");
        setError(true);
        return;
      }
      onSubmit({
        userInput: selectedRefrence,
        selectedType: selectedTypeUuid ? selectedTypeUuid : "",
      });
    } else {
      if (
        !userInput.trim() ||
        (dropdownOptions.length > 0 && !selectedTypeUuid)
      ) {
        console.log("Check2");
        setError(true);
        return;
      }
      // Check if the userInput already exists in the rows array
      if (
        rowCheck.some(
          (row) => row.name.toLowerCase() === userInput.toLowerCase(),
        )
      ) {
        console.log("Check3");
        setError(true);
        return;
      }
      onSubmit({
        userInput,
        selectedType: selectedTypeUuid ? selectedTypeUuid : "",
      });
    }

    //TODO : CATCH ERRORS WHEN onSubmit fails.
    setOpen(false);
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        setOpen(open);
        if (!open) {
          setUserInput("");
          setSelectedType("");
          setSelectedTypeUuid("");
        }
      }}
    >
      <DialogTrigger asChild>
        <Button className="bg-black text-white border border-white/20 hover:bg-white/10 hover:text-white">
          {buttonText}
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-black text-white border-white/20">
        <DialogHeader>
          <DialogTitle className="text-white">{header}</DialogTitle>
          <DialogDescription className="text-white/60">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {createMode && (
            <Input
              placeholder={placeholder}
              onChange={(e) => {
                setUserInput(e.target.value);
                setError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit();
                }
              }}
              className="bg-black text-white border-white/20 placeholder:text-white/40 focus-visible:ring-white/40"
            />
          )}
          {selectedTypeUuid?.toLowerCase() !== "refrence" &&
            dropdownOptions.length > 0 && (
              <Input
                placeholder={placeholder}
                onChange={(e) => {
                  setUserInput(e.target.value);
                  setError(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit();
                  }
                }}
                className="bg-black text-white border-white/20 placeholder:text-white/40 focus-visible:ring-white/40"
              />
            )}
          {error && (
            <DialogDescription className="text-white/60">
              <p className="text-red-500 text-sm">
                TODO: ADD ERROR RESPONSES VIA COMPONENT INPUT.
              </p>
            </DialogDescription>
          )}
          {dropdownOptions.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full bg-black text-white border-white/20 hover:bg-white/10 hover:text-white"
                >
                  {dropdownPlaceholder && !selectedType
                    ? dropdownPlaceholder
                    : selectedType}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full bg-black text-white border-white/20">
                {dropdownOptions.map((type) => (
                  <DropdownMenuItem
                    key={type.uuid}
                    onSelect={() => {
                      console.log(type.uuid);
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
          )}
          {/* Refrences support */}
          {selectedTypeUuid?.toLowerCase() === "refrence" &&
            dropdownOptions.length > 0 && (
              <RefrenceDropdown
                output={({ selectedRefrence, selectedRefrenceUuid }) => {
                  console.log(selectedRefrence);
                  console.log(selectedRefrenceUuid);
                  setSelectedRefrence(selectedRefrence);
                  setSelectedRefrenceUuid(selectedRefrenceUuid);
                }}
              />
            )}
        </div>

        <DialogFooter>
          <Button
            type="submit"
            onClick={handleSubmit}
            className="bg-white text-black hover:bg-white/80"
          >
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default FieldPopUp;
