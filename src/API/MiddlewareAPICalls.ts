import type {
  contentFieldsInterface,
  contentInterface,
  modelInterface,
} from "../interfaces/ModelInterface";
const MIDDLE_API = "https://localhost:7046/api/PersonalCMSV2";

// This is powered with the personalCMSV2_NET_API repo

/**
 * A API call that gets all the content models from the database.
 * @returns An array of content models.
 */
export const getContentModels = async (): Promise<modelInterface[]> => {
  return fetch(`${MIDDLE_API}/models`, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};
/**
 * A API call that gets all the content models with only needed data.
 * @returns An array of content models.
 */
export const getContentModelsRefrences = async (): Promise<
  modelInterface[]
> => {
  return fetch(`${MIDDLE_API}/models/refrences`, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};
/**
 * Create a content model
 * @param modelName - the name wanted for the model
 * @returns the result of that created model
 */
export const createContentModel = async (
  modelName: string,
): Promise<modelInterface> => {
  return fetch(`${MIDDLE_API}/model/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ModelName: modelName,
    }),
  })
    .then((response) => response.json())
    .then((result) => {
      // TODO: Add parts to handle response codes to trigger error handling
      // (This should handle if the error is a name already declared middleware already handles this)
      return result;
    });
};

/**
 * A API call that gets a specific content model from the database.
 * @param modelUuid The modelUuid of the content model to retrieve.
 * @returns The content model if found, otherwise null.
 */
export const getSpecificContentModel = async (
  modelUuid: string,
): Promise<modelInterface | null> => {
  return fetch(`${MIDDLE_API}/model/${modelUuid}`, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};

/**
 * A API call that adds a new field to an existing content model in the database.
 * @param modelUuid The modelUuid of the model.
 * @param FieldName The desired name of the field.
 * @param FieldType The desired type of the field.
 * @returns The updated content model with the new field.
 */
export const addFieldToContentModel = async (
  modelUuid: string,
  FieldName: string,
  FieldType: string,
): Promise<modelInterface | null> => {
  const response = await fetch(`${MIDDLE_API}/model/field/${modelUuid}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      FieldName: FieldName,
      FieldType: FieldType,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to edit model: ${response.statusText}`);
  }

  const result = await response.json();
  return result;
};

/**
 * A API call that adds a new field to an existing content model in the database.
 * @param modelUuid The modelUuid of the model.
 * @param FieldName The desired name of the field you want to remove.
 * @returns The updated content model with the new field.
 */
export const removeFieldFromContentModel = async (
  modelUuid: string,
  FieldName: string,
): Promise<modelInterface | null> => {
  const response = await fetch(`${MIDDLE_API}/model/field/${modelUuid}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      FieldName: FieldName,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to edit model: ${response.statusText}`);
  }

  const result = await response.json();
  return result;
};

/**
 * A API call that gets all the content entries from the database.
 * @returns An array of content models.
 */
export const getContentEntries = async (): Promise<contentInterface[]> => {
  return fetch(`${MIDDLE_API}/entries`, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};
/**
 * A API call that gets all the content entries from the database.
 * @returns An array of content models.
 */
export const getContentEntriesOfAModel = async (
  modelUuid: string,
): Promise<contentInterface[]> => {
  return fetch(`${MIDDLE_API}/entries/ofModel/${modelUuid}`, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};
export const createContentEntry = async (
  modelUuid: string,
  entryName: string,
): Promise<contentInterface> => {
  return fetch(`${MIDDLE_API}/entry/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ModelNameUuid: modelUuid,
      EntryName: entryName,
    }),
  })
    .then((response) => response.json())
    .then((result) => {
      // TODO: Add parts to handle response codes to trigger error handling
      // (This should handle if the error is a name already declared middleware already handles this)
      return result;
    });
};
/**
 * A API call that gets a specific content entryfrom the database.
 * @returns An array of content models.
 */
export const getSpecificContentEntry = async (
  entryId: string,
): Promise<contentInterface | null> => {
  return fetch(`${MIDDLE_API}/entry/${entryId}`, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};

/**
 * Update the fields with the changes you did
 * @param entryId - The id of the entry
 * @param fields - The whole fields section of the content entry
 * @returns
 */
export const updateSpecificContentEntry = async (
  entryId: string,
  fields: contentFieldsInterface,
): Promise<contentInterface | null> => {
  console.log("fields", fields);
  return fetch(`${MIDDLE_API}/entry/${entryId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      fields,
    }),
  })
    .then((response) => response.json())
    .then((result) => {
      return result;
    });
};
