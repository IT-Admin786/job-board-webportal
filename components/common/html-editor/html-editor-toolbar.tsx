"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import {
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { Button, Input } from "@/components/ui";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";

interface HtmlEditorToolbarProps {
  editor: Editor | null;
  disabled?: boolean;
}

interface ToolbarButtonProps {
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

function ToolbarButton({
  label,
  icon: Icon,
  isActive,
  disabled,
  onClick,
}: ToolbarButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          aria-pressed={isActive}
          disabled={disabled}
          onClick={onClick}
          className={cn(
            "border-transparent",
            isActive && "bg-primary-subtle text-primary",
          )}
        >
          <Icon className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function ToolbarDivider() {
  return <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />;
}

export function HtmlEditorToolbar({
  editor,
  disabled,
}: HtmlEditorToolbarProps) {
  const [linkUrl, setLinkUrl] = useState("");
  const [isLinkPopoverOpen, setIsLinkPopoverOpen] = useState(false);
  const state = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor
        ? {
            isBold: editor.isActive("bold"),
            isItalic: editor.isActive("italic"),
            isUnderline: editor.isActive("underline"),
            isStrike: editor.isActive("strike"),
            isHeading2: editor.isActive("heading", { level: 2 }),
            isHeading3: editor.isActive("heading", { level: 3 }),
            isBulletList: editor.isActive("bulletList"),
            isOrderedList: editor.isActive("orderedList"),
            isBlockquote: editor.isActive("blockquote"),
            isLink: editor.isActive("link"),
            linkHref: editor.getAttributes("link").href as string | undefined,
            canUndo: editor.can().undo(),
            canRedo: editor.can().redo(),
          }
        : null,
  });

  if (!editor || !state) {
    return null;
  }

  const chain = () => editor.chain().focus();

  const onApplyLink = () => {
    const href = linkUrl.trim();
    const linkChain = chain().extendMarkRange("link");

    if (href) {
      linkChain.setLink({ href }).run();
    } else {
      linkChain.unsetLink().run();
    }

    setIsLinkPopoverOpen(false);
  };

  const onRemoveLink = () => {
    chain().extendMarkRange("link").unsetLink().run();
    setIsLinkPopoverOpen(false);
  };

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      className="flex flex-wrap items-center gap-0.5 border-b border-border p-1.5"
    >
      <ToolbarButton
        label="Heading"
        icon={Heading2}
        isActive={state.isHeading2}
        disabled={disabled}
        onClick={() => chain().toggleHeading({ level: 2 }).run()}
      />
      <ToolbarButton
        label="Subheading"
        icon={Heading3}
        isActive={state.isHeading3}
        disabled={disabled}
        onClick={() => chain().toggleHeading({ level: 3 }).run()}
      />
      <ToolbarDivider />
      <ToolbarButton
        label="Bold"
        icon={Bold}
        isActive={state.isBold}
        disabled={disabled}
        onClick={() => chain().toggleBold().run()}
      />
      <ToolbarButton
        label="Italic"
        icon={Italic}
        isActive={state.isItalic}
        disabled={disabled}
        onClick={() => chain().toggleItalic().run()}
      />
      <ToolbarButton
        label="Underline"
        icon={Underline}
        isActive={state.isUnderline}
        disabled={disabled}
        onClick={() => chain().toggleUnderline().run()}
      />
      <ToolbarButton
        label="Strikethrough"
        icon={Strikethrough}
        isActive={state.isStrike}
        disabled={disabled}
        onClick={() => chain().toggleStrike().run()}
      />
      <ToolbarDivider />
      <ToolbarButton
        label="Bullet List"
        icon={List}
        isActive={state.isBulletList}
        disabled={disabled}
        onClick={() => chain().toggleBulletList().run()}
      />
      <ToolbarButton
        label="Numbered List"
        icon={ListOrdered}
        isActive={state.isOrderedList}
        disabled={disabled}
        onClick={() => chain().toggleOrderedList().run()}
      />
      <ToolbarButton
        label="Quote"
        icon={Quote}
        isActive={state.isBlockquote}
        disabled={disabled}
        onClick={() => chain().toggleBlockquote().run()}
      />
      <ToolbarDivider />
      <Popover
        open={isLinkPopoverOpen}
        onOpenChange={(open) => {
          setIsLinkPopoverOpen(open);
          if (open) {
            setLinkUrl(state.linkHref ?? "");
          }
        }}
      >
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Link"
            aria-pressed={state.isLink}
            disabled={disabled}
            className={cn(
              "border-transparent",
              state.isLink && "bg-primary-subtle text-primary",
            )}
          >
            <Link2 className="size-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64">
          <Input
            type="url"
            aria-label="Link URL"
            placeholder="https://example.com"
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
          />
          <div className="flex justify-end gap-2">
            {state.isLink && (
              <Button variant="secondary" size="sm" onClick={onRemoveLink}>
                Remove
              </Button>
            )}
            <Button size="sm" onClick={onApplyLink}>
              Apply
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <ToolbarDivider />
      <ToolbarButton
        label="Undo"
        icon={Undo2}
        disabled={disabled || !state.canUndo}
        onClick={() => chain().undo().run()}
      />
      <ToolbarButton
        label="Redo"
        icon={Redo2}
        disabled={disabled || !state.canRedo}
        onClick={() => chain().redo().run()}
      />
    </div>
  );
}
