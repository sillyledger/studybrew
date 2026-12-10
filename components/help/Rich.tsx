import { Fragment } from "react";

/**
 * A translated sentence with small React nodes in it: "{start} 里点一下" with
 * `{ start: <b>开始</b> }`. Keeps the Chinese copy in the dictionary while the
 * markup stays in the page.
 */
export default function Rich({
  text,
  vars,
}: {
  text: string;
  vars?: Record<string, React.ReactNode>;
}) {
  if (!vars) return <>{text}</>;
  const parts = text.split(/(\{[a-zA-Z]+\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const name = /^\{([a-zA-Z]+)\}$/.exec(part)?.[1];
        const node = name ? vars[name] : undefined;
        return <Fragment key={i}>{node ?? part}</Fragment>;
      })}
    </>
  );
}
