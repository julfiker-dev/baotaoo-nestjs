

export function paginationOptions(page = 1, limit = 10) {
  const currentPage = Math.max(1, page);
  const perPage = Math.max(1, limit);

  return {
    limit: perPage,
    offset: (currentPage - 1) * perPage,
    order: [['created_at', 'DESC']] as [string, string][],
  };
}

export function paginationMeta(page: number, limit: number, total: number) {
  return {
    page,
    total,
    limit,
  };
}
