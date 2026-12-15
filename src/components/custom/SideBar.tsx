import { Button } from "../ui/button";
/**
 * The sidebar is used to help change the output displayed to the user.
 * @param sidebarItems A array of strings that will be displayed so the user can clicked
 * @param  onItemClick Passes the clicked sidebarItems string. Use it ffor any action.
 * @param buttonText (Optional: Needs onButtonClick to display) Text to display on the button.
 * @param onButtonClick (Optional: Needs buttonText to display) The action you would like the button to do when pressed.
 * @returns The sidebar UI
 */
function SideBar({
  sidebarItems,
  onItemClick,
  buttonText,
  onButtonClick,
}: {
  sidebarItems: string[];
  onItemClick: (item: string) => void;
  buttonText?: string;
  onButtonClick?: () => void;
}) {
  return (
    <aside className="w-48 shrink-0 border-r border-gray-700 p-4 space-y-2">
      {buttonText && onButtonClick && (
        <Button
          className="bg-black text-white border border-white/20 hover:bg-white/10 hover:text-white"
          onClick={() => onButtonClick()}
        >
          {buttonText}
        </Button>
      )}
      {sidebarItems.map((item) => (
        <button
          key={item}
          onClick={() => onItemClick(item)}
          className="block w-full text-left px-3 py-2 rounded hover:bg-gray-700 transition-colors cursor-pointer"
        >
          {item}
        </button>
      ))}
    </aside>
  );
}
export default SideBar;
