export const types = {
  reference: "reference",
  id: "id",
  string: "string",
  symbol: "symbol",
  number: "number",
  boolean: "boolean",
};

export const typesEntryNames = {
  reference: "Reference",
  id: "id",
  string: "String",
  symbol: "Symbol",
  number: "Number",
  boolean: "Boolean",
};
export const typesList = [
  { uuid: types.string, entryName: typesEntryNames.string },
  { uuid: types.symbol, entryName: typesEntryNames.symbol },
  { uuid: types.number, entryName: typesEntryNames.number },
  { uuid: types.boolean, entryName: typesEntryNames.boolean },
  {
    uuid: types.reference,
    entryName: typesEntryNames.reference,
  },
];
