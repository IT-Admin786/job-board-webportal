"use client";

import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect, useImperativeHandle } from "react";

import type { HtmlEditorProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { HtmlEditorToolbar } from "./html-editor-toolbar";

export function HtmlEditor({
  value,
  onChange,
  onBlur,
  placeholder,
  disabled = false,
  invalid = false,
  className,
  ref,
}: HtmlEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: value ?? "",
    editable: !disabled,
    immediatelyRender: false,
    onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
    onBlur: () => onBlur?.(),
  });

  useEffect(() => {
    if (!editor) {
      return;
    }

    const nextValue = value ?? "";

    if (nextValue !== editor.getHTML()) {
      editor.commands.setContent(nextValue, { emitUpdate: false });
    }
  }, [value, editor]);

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);

  useImperativeHandle(ref, () => ({ focus: () => editor?.commands.focus() }), [
    editor,
  ]);

  return (
    <div
      data-slot="html-editor"
      aria-disabled={disabled || undefined}
      aria-invalid={invalid || undefined}
      className={cn(
        "rounded-lg border border-input bg-card transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-invalid:border-destructive",
        className,
      )}
    >
      <HtmlEditorToolbar editor={editor} disabled={disabled} />
      <EditorContent
        editor={editor}
        className="html-editor rich-text px-3 py-2 text-body-md"
      />
    </div>
  );
}
