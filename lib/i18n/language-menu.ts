// Layout and keyboard rules of the language menu. The languages fill the
// columns top to bottom, so the reading order is the list order. New languages
// need nothing here. The app repo has the same file: keep both in step.

/** From this window width up, the menu always has its full number of columns. */
const TABLET = 768;

/** Two columns, or three once there are more than 20 languages. On phones two if every name fits on one line, otherwise one. */
export function menuColumns(count: number, windowWidth: number, twoFit: boolean): number {
  if (windowWidth >= TABLET) return count > 20 ? 3 : 2;
  return twoFit ? 2 : 1;
}

export function menuRows(count: number, columns: number): number {
  return Math.max(1, Math.ceil(count / columns));
}

/**
 * The language a key moves to, or null for keys that don't move. Up and Down
 * follow the list and wrap around. Left and Right go to the same row in the
 * next column, or to its last language when that column is shorter.
 */
export function moveInMenu(key: string, index: number, count: number, columns: number): number | null {
  const rows = menuRows(count, columns);
  if (key === "ArrowDown") return (index + 1) % count;
  if (key === "ArrowUp") return (index - 1 + count) % count;
  if (key === "ArrowRight") return Math.floor(index / rows) < Math.floor((count - 1) / rows) ? Math.min(index + rows, count - 1) : index;
  if (key === "ArrowLeft") return index >= rows ? index - rows : index;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}

/** Whether every name in the open menu fits on one line in two columns. Room for the check counts for every row, so the layout is the same in each language. */
export function twoColumnsFit(menu: HTMLElement): boolean {
  return Array.from(menu.querySelectorAll<HTMLElement>("[data-language-row]")).every((row) => {
    const grid = row.parentElement as HTMLElement;
    const gridStyle = getComputedStyle(grid);
    const inner = grid.clientWidth - parseFloat(gridStyle.paddingLeft) - parseFloat(gridStyle.paddingRight);
    const column = (inner - (parseFloat(gridStyle.columnGap) || 0)) / 2;
    const style = getComputedStyle(row);
    const label = row.firstElementChild as HTMLElement;
    const mark = label.nextElementSibling?.getBoundingClientRect().width ?? 16;
    const needed = label.scrollWidth + mark + parseFloat(style.columnGap) + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    return needed <= column;
  });
}
