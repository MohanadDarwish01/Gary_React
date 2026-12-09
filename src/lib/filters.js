
export function getFilterKeys(fields) {
  return fields.flatMap((field) =>
    field.type === "range"
      ? [field.minKey, field.maxKey]
      : [field.key]
  );
}

export function readFilters(searchParams, fields) {
  return Object.fromEntries(
    getFilterKeys(fields).map((key) => [
      key,
      searchParams.get(key) ?? "",
    ])
  );
}

export function serializeFilters(
  searchParams,
  fields,
  values
) {
  const params = new URLSearchParams(searchParams.toString());

  getFilterKeys(fields).forEach((key) => {
    const value = values[key];

    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    } else {
      params.delete(key);
    }
  });

  params.delete("page");

  return params.toString();
}

export function validateFilters(fields, values) {
  for (const field of fields) {
    if (field.type !== "range") continue;

    const min = values[field.minKey];
    const max = values[field.maxKey];

    if (
      min !== "" &&
      max !== "" &&
      min != null &&
      max != null &&
      Number(min) > Number(max)
    ) {
      return {
        valid: false,
        code: "INVALID_RANGE",
      };
    }
  }

  return { valid: true, code: null };
}
