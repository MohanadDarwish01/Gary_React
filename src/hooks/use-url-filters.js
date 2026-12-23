
"use client";

import { useEffect, useState } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  getFilterKeys,
  readFilters,
  serializeFilters,
  validateFilters,
} from "@/lib/filters";

export function useUrlFilters(fields) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();

  const [values, setValues] = useState(() =>
    readFilters(new URLSearchParams(queryString), fields)
  );
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(
      readFilters(new URLSearchParams(queryString), fields)
    );
    setError("");
  }, [queryString, fields]);

  function apply(nextValues) {
    const result = validateFilters(fields, nextValues);

    if (!result.valid) {
      setError(result.code);
      return false;
    }

    setError("");

    const query = serializeFilters(
      new URLSearchParams(queryString),
      fields,
      nextValues
    );

    router.replace(
      `${pathname}${query ? `?${query}` : ""}`,
      { scroll: false }
    );

    return true;
  }

  function reset() {
    const empty = Object.fromEntries(
      getFilterKeys(fields).map((key) => [key, ""])
    );

    setValues(empty);
    apply(empty);
  }

  return {
    values,
    setValues,
    apply,
    reset,
    error,
  };
}
