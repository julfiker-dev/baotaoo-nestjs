export function buildCategoryTree(rows) {
    const nodes = new Map();
    rows.forEach((row) => nodes.set(row.id, { ...row, children: [] }));
    const roots = [];
    nodes.forEach((node) => {
        if (node.parent_id === null)
            roots.push(node);
        else
            nodes.get(node.parent_id)?.children.push(node);
    });
    return roots;
}
//# sourceMappingURL=category-tree.util.js.map