import { createContext, useContext, type ImgHTMLAttributes, type ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { imageKey, type ContentMap } from "@/lib/content";
import { ContentContext, useContentMap } from "@/lib/content-context";

export function ContentProvider({ value, children }: { value: ContentMap; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

/** Read an image or link override by its stable field name. */
export function useContent() {
  const content = useContentMap();
  return {
    content,
    get: (field: string, fallback: string) => content[imageKey(field)]?.en || fallback,
    link: (field: string, fallback: string) => content[`link:${field}`]?.en || fallback,
  };
}

/** Admin page editor state. On the public site edit is false and nothing is editable. */
type EditCtx = {
  edit: boolean;
  /** Change the text whose English original is `d`, in the language being edited. */
  setText: (d: string, value: string) => void;
  /** Ask to replace the image stored under `field`. */
  pick: (field: string) => void;
};
export const EditContext = createContext<EditCtx>({ edit: false, setText() {}, pick() {} });

export function useEditable() {
  const c = useContext(EditContext);
  const { get } = useContent();
  return { edit: c.edit, get, pick: c.pick };
}

const stop = (e: { stopPropagation: () => void }) => e.stopPropagation();

/** Visible text. In the admin page editor it becomes a textbox. */
export function T({ d, line }: { k?: string | undefined; d: string; line?: boolean }) {
  const tr = useT();
  const c = useContext(EditContext);
  const v = tr(d);
  if (!c.edit || !d) return <>{v}</>;
  return line ? (
    <input className="cms-field cms-line" value={v} size={Math.max(3, v.length + 1)}
      onChange={(e) => c.setText(d, e.target.value)} onClick={stop} onKeyDown={stop} onKeyUp={(e) => e.preventDefault()} />
  ) : (
    <textarea className="cms-field" value={v} rows={1}
      onChange={(e) => c.setText(d, e.target.value)} onClick={stop} onKeyDown={stop} onKeyUp={(e) => e.preventDefault()} />
  );
}

type EditableImgProps = ImgHTMLAttributes<HTMLImageElement> & { k?: string; d?: string };

/** An image that can be replaced; in the page editor, click it to upload a new one. */
export function Img({ k, d, src, className, ...rest }: EditableImgProps) {
  const { get } = useContent();
  const c = useContext(EditContext);
  const fallback = d ?? src ?? "";
  const field = k ?? fallback;
  return (
    <img {...rest} src={get(field, fallback)}
      className={c.edit ? `${className ?? ""} cms-img` : className}
      title={c.edit ? "Click to change image" : rest.title}
      onClick={c.edit ? (e) => { e.preventDefault(); e.stopPropagation(); c.pick(field); } : rest.onClick} />
  );
}
