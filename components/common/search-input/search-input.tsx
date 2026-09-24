import { Search, X } from "lucide-react";

import { Button, Input } from "@/components/ui";

import type { InputProps } from "@/lib/types";

type SearchInputProps = InputProps & {
  onClear?: () => void;
  isNotEmpty?: boolean;
};

export function SearchInput({
  leadingIcon = <Search size={18} />,
  containerClassName,
  isNotEmpty,
  onClear,
  ...props
}: SearchInputProps) {
  return (
    <Input
      leadingIcon={leadingIcon}
      {...props}
      containerClassName={containerClassName}
    >
      {isNotEmpty && (
        <Button
          variant="tertiary"
          size="icon-xs"
          className="absolute right-2 top-2"
          onClick={onClear}
        >
          <X size={18} />
        </Button>
      )}
    </Input>
  );
}
