type TreeItem = {
    id: number;
    parent_id: number | null;
};
export type TreeNode<T> = T & {
    children: TreeNode<T>[];
};
export declare function buildCategoryTree<T extends TreeItem>(rows: T[]): TreeNode<T>[];
export {};
