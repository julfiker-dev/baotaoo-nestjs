export declare function paginationOptions(page?: number, limit?: number): {
    limit: number;
    offset: number;
    order: [string, string][];
};
export declare function paginationMeta(page: number, limit: number, total: number): {
    page: number;
    total: number;
    limit: number;
};
