import type { ReactNode } from "react";

/** Pure: a label that ends in an arrow (`"Alle ansehen →"`) → `[text before, arrow]`; any other label → `[label, null]`. */
export function splitGo(label: string): [string, string | null] {
  const m = /^(.*?)(\s*)([→›»↗])$/u.exec(label);
  return m ? [m[1]! + m[2]!, m[3]!] : [label, null];
}

/**
 * A label whose trailing arrow moves a few pixels while its button, link or card is hovered (pointer devices) or pressed
 * (`.fx-go`, controls.css). The text – and with it the accessible name – stays exactly the label.
 */
export function goLabel(label: string): ReactNode {
  const [text, arrow] = splitGo(label);
  if (!arrow) return label;
  return (
    <>
      {text}
      <span className="fx-go">{arrow}</span>
    </>
  );
}
