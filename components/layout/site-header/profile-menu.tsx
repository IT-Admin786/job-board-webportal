import { ChevronDown, CircleHelp, LogOut } from "lucide-react";

import {
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";

import { PROFILE_MENU_ITEMS } from "@/lib/constants/site-header";
import { Contact } from "@/lib/schemas";
import type { ProfileMenuItem } from "@/lib/types/site-header";

interface ProfileMenuProps {
  contact: Contact;
  items?: ProfileMenuItem[];
  onNavigate?: (itemId: string) => void;
  onOpenHelp?: () => void;
  onSignOut?: () => void;
}

const MENU_ITEM_CLASS_NAME = "min-h-11 gap-3 px-3 text-body-sm";

export function ProfileMenu({
  contact,
  items = PROFILE_MENU_ITEMS,
  onNavigate,
  onOpenHelp,
  onSignOut,
}: ProfileMenuProps) {
  const fullName = `${contact.firstName} ${contact.lastName}`;
  const email = contact.emails[0]?.email;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="transparent"
          aria-label={`Account menu for ${fullName}`}
          className="min-h-11 gap-2 rounded-full px-2 py-1 font-medium text-muted-foreground hover:bg-secondary"
        >
          <Avatar
            name={fullName}
            imageUrl={contact.profileUrl ?? undefined}
            size={40}
            shape="circle"
          />
          <span className="flex items-center gap-1">
            <span className="text-body-sm text-foreground">
              {contact.firstName}
            </span>
            <ChevronDown className="size-3" />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-60 p-0">
        <DropdownMenuLabel className="flex flex-col gap-1 p-4">
          <span className="text-body-md font-semibold text-foreground">
            {fullName}
          </span>
          {email ? (
            <span className="text-caption font-normal text-muted-foreground">
              {email}
            </span>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-0 my-0" />

        <DropdownMenuGroup className="p-2">
          {items.map(({ id, label, icon: Icon }) => (
            <DropdownMenuItem
              key={id}
              className={MENU_ITEM_CLASS_NAME}
              onSelect={() => onNavigate?.(id)}
            >
              <Icon className="text-muted-foreground" />
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="mx-0 my-0" />

        <DropdownMenuGroup className="p-2">
          <DropdownMenuItem
            className={MENU_ITEM_CLASS_NAME}
            onSelect={onOpenHelp}
          >
            <CircleHelp className="text-muted-foreground" />
            Help & Support
          </DropdownMenuItem>
          <DropdownMenuItem
            className={MENU_ITEM_CLASS_NAME}
            onSelect={onSignOut}
          >
            <LogOut className="text-muted-foreground" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
