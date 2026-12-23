
export function normalizePage(value) {
  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0
    ? page
    : 1;
}

export function paginate(items = [], page = 1, perPage = 9) {
  const safePerPage =
    Number.isSafeInteger(perPage) && perPage > 0
      ? perPage
      : 9;

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safePerPage));

  const currentPage = Math.min(
    normalizePage(page),
    totalPages
  );

  const startIndex = (currentPage - 1) * safePerPage;

  return {
    items: items.slice(startIndex, startIndex + safePerPage),
    currentPage,
    totalPages,
    total,
    perPage: safePerPage,
    hasPrevious: currentPage > 1,
    hasNext: currentPage < totalPages,
  };
}

export function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from(
      { length: totalPages },
      (_, index) => index + 1
    );
  }

  const pages = new Set([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);

  const validPages = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const result = [];

  validPages.forEach((page, index) => {
    const previous = validPages[index - 1];

    if (previous !== undefined && page - previous > 1) {
      result.push("ellipsis");
    }

    result.push(page);
  });

  return result;
}
