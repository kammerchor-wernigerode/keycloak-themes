/**
 * Prepares account tables for the layout in `src/index.css`, which turns every row into a grid.
 * The explicit roles keep the table semantics that browsers drop once CSS changes `display`.
 * Cells get a label only if the table has one heading per column.
 */
export function labelTableCells(root: ParentNode) {
    root.querySelectorAll<HTMLTableElement>("table:has(thead)").forEach(table => {
        const headings = [...(table.tHead?.rows[0]?.cells ?? [])];
        const rows = [...table.tBodies].flatMap(body => [...body.rows]);
        const hasHeadingPerColumn = rows.every(
            row => row.cells.length === headings.length
        );

        table.setAttribute("role", "table");
        [table.tHead, ...table.tBodies].forEach(group =>
            group?.setAttribute("role", "rowgroup")
        );
        [...table.rows].forEach(row => row.setAttribute("role", "row"));
        headings.forEach(heading => {
            heading.setAttribute("role", "columnheader");
            heading.ariaColSpan = String(heading.colSpan);
        });
        rows.forEach(row =>
            [...row.cells].forEach((cell, column) => {
                cell.setAttribute("role", "cell");
                if (hasHeadingPerColumn) {
                    cell.dataset.label = headings[column].textContent;
                }
            })
        );
    });
}
