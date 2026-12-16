export function paginationOptions(page = 1, limit = 10) {
    const currentPage = Math.max(1, page);
    const perPage = Math.max(1, limit);
    return {
        limit: perPage,
        offset: (currentPage - 1) * perPage,
        order: [['created_at', 'DESC']],
    };
}
export function paginationMeta(page, limit, total) {
    return {
        page,
        total,
        limit,
    };
}
//# sourceMappingURL=pagination.util.js.map