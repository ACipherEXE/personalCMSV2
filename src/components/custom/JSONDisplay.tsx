/**
 * JSON display is used to display what is going on in the object. It helps understand what the dev might recevive when getting data from the CMS.
 * @param rawJSON Pass a JSON object
 * @returns The Display of the JSON for the UX
 */
function JSONDisplay({ rawJSON }: { rawJSON: unknown }) {
  return (
    <pre className="bg-gray-900 text-gray-100 p-4 rounded text-sm overflow-auto">
      {JSON.stringify(rawJSON, null, 2)}
    </pre>
  );
}

export default JSONDisplay;
