export const camelCaseGenerator = (input: string): string => {
  return input
    .trim()
    .replace(/[-_ ]+(.)/g, (_, char) => char.toUpperCase())
    .replace(/^./, (char) => char.toLowerCase());
};
