// Renders a dictionary string that contains "\n" as text with line breaks.

import { Fragment, type ReactNode } from "react";

/**
 * "A\nB" -> A, a break, B.
 * - `soft`: the break only shows on large screens (the home page headings, same
 *   as the old `{BR}`), and `space` keeps a space after it so the text still
 *   reads right when the break is hidden. English wants the space, Chinese does not.
 * - not `soft`: a plain <br />.
 */
export function breaks(text: string, { soft, space = true }: { soft: boolean; space?: boolean }): ReactNode {
  return text.split("\n").map((part, i) =>
    i === 0 ? (
      part
    ) : (
      <Fragment key={i}>
        {soft ? <br className="hidden lg:inline" /> : <br />}
        {soft && space ? ` ${part}` : part}
      </Fragment>
    ),
  );
}
