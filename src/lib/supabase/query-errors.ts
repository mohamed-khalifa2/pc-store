const MISSING_RELATION_CODES = new Set(["PGRST205", "42P01"]);

type QueryError = {
  code?: string | null;
  message?: string | null;
};

export function isMissingRelationError(error: QueryError | null | undefined): boolean {
  if (!error) return false;
  return MISSING_RELATION_CODES.has(error.code ?? "");
}

export function isMissingColumnError(error: QueryError | null | undefined): boolean {
  if (!error) return false;
  if (error.code === "42703" || error.code === "PGRST204") return true;
  return /column .* does not exist|could not find .* column|schema cache/i.test(
    error.message ?? "",
  );
}
