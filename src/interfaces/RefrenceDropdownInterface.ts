import type { modelOption } from "./ModelInterface";

export interface RefrenceDropdownInterface {
  /**
   *  A optional input that will trigger the display of dropdown. Pass a string array and it will display the list in the dropdown.
   */
  dropdownOptions?: modelOption[];
  /**
   * Will return the input of the user. Use this to handle logic wanted after.
   * @param output - A array of user inputs
   * @param output.uuid - A string that contains textbox input.
   * @param output.entryName - A string that contains the chosen dropdown item.
   */
  output: (output: {
    selectedRefrence: string;
    selectedRefrenceUuid: string;
  }) => void;
}
