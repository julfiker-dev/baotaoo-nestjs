type TreeItem = { id: number; parent_id: number | null };

export type TreeNode<T> = T & { children: TreeNode<T>[] };

export function buildCategoryTree<T extends TreeItem>(
  rows: T[],
): TreeNode<T>[] {
  const nodes = new Map<number, TreeNode<T>>();
  rows.forEach((row) => nodes.set(row.id, { ...row, children: [] }));

  const roots: TreeNode<T>[] = [];
  nodes.forEach((node) => {
    if (node.parent_id === null) roots.push(node);
    else nodes.get(node.parent_id)?.children.push(node);
  });

  return roots;
}

