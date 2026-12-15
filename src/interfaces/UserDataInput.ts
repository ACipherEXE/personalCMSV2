export interface UserDataInputInterface {
  header: string;
  subText: string;
  buttonText: string;
  textboxPlaceholder: string;
  errorStateText: string;
  errorState: boolean;
  successText: string;
  success: boolean;
  buttonInline: boolean;
  shouldButtonBeShown: boolean;
  onChange: (output: string) => void;
  actionWanted: () => void;
  value: string;
}
