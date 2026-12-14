import type { InputHTMLAttributes } from "react";

export function Switch(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  return <input type="checkbox" role="switch" className="switch" {...props} />;
}
