/**
 * Prepares tables with one heading per column for the stacked layout of narrow cards.
 * The explicit roles keep the table semantics that browsers drop once CSS changes `display`.
 */
export function labelTableCells(root: ParentNode) {
    root.querySelectorAll<HTMLTableElement>("table:has(thead)").forEach(table => {
        const headings = [...(table.tHead?.rows[0]?.cells ?? [])];
        const rows = [...table.tBodies].flatMap(body => [...body.rows]);

        if (rows.some(row => row.cells.length !== headings.length)) return;

        table.setAttribute("role", "table");
        [table.tHead, ...table.tBodies].forEach(group =>
            group?.setAttribute("role", "rowgroup")
        );
        [...table.rows].forEach(row => row.setAttribute("role", "row"));
        headings.forEach(heading => heading.setAttribute("role", "columnheader"));
        rows.forEach(row =>
            [...row.cells].forEach((cell, column) => {
                cell.setAttribute("role", "cell");
                cell.dataset.label = headings[column].textContent;
            })
        );
    });
}
