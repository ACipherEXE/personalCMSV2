import { useState } from "react";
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
import { Link } from "react-router-dom";
import { contentPath } from "../../paths/content-path";

function RefrenceContainer() {
  // Is the popup open or closed
  const [open, setOpen] = useState(false);
  const [refrenceBoilerPlate, setFefrenceBoilerPlate] = useState([
    {
      id: "01a23d6a-afa4-7a34-a15f-4cdc27b02240",
      entryName: "Gran Turismo",
    },
    {
      id: "01a23d6b-c604-7e71-bdaf-58908a8ee752",
      entryName: "My Github",
    },
    {
      id: "01a23d69-c3c3-7fac-92ad-1c4e7d07131c",
      entryName: "Youtube",
    },
  ]);
  return (
    <>
      <div className="flex w-full flex-col gap-4">
        {/** List of refrences */}
        {/** Improvement wanted: Would like to have a slide out */}
        {refrenceBoilerPlate.map((refrence) => (
          <div className="flex w-full min-w-0 flex-col items-center gap-3 rounded-lg border border-white/20 bg-black p-6 px-2.5 py-4">
            <Link
              to={`${contentPath.contentEntry + refrence.id}`}
              target="_blank"
              className="text-blue-500 font-bold hover:text-blue-700 text-lg"
            >
              {refrence.entryName}
            </Link>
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
                  Add a NULL to refrence
                </DialogTitle>
                <DialogDescription className="text-white/60">
                  Click a NULL you would like to refrence on this entry
                </DialogDescription>
              </DialogHeader>

              {/** Later for future multiple add to refrence */}
              {/* <DialogFooter>
                <Button
                  type="submit"
                  //   onClick={handleSubmit}
                  className="bg-white text-black hover:bg-white/80"
                >
                  
                </Button>
              </DialogFooter> */}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
}

export default RefrenceContainer;
