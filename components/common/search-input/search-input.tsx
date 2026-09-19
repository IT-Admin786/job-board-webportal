import { Search } from "lucide-react";

import { Input } from "@/components/ui";

import type { InputProps } from "@/lib/types";

interface SearchInputProps extends Omit<InputProps, "leadingIcon"> {
  leadingIcon?: InputProps["leadingIcon"];
}

export function SearchInput({
  leadingIcon = <Search size={18} />,
  ...props
}: SearchInputProps) {
  return <Input leadingIcon={leadingIcon} {...props} />;
}
