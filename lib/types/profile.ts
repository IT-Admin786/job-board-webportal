import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { Contact, ProfileNameFormValues } from "@/lib/schemas";

/** A profile save body: only the changed fields, with a cleared field sent as null. */
export type ProfilePayload<TValues> = Partial<{
  [Field in keyof TValues]: TValues[Field] | null;
}>;

/** What a profile records section shows before its first record is added. */
export interface ProfileRecordsEmptyState {
  icon: LucideIcon;
  description: string;
  actionLabel: string;
}

/** One entry of a profile list that shows its first items behind a "+X more" toggle. */
export interface ProfileListItem {
  id: string;
  content: ReactNode;
}

/** What a profile save returns, kept in step with the signed-in contact. */
export type SavedProfile = Pick<
  Contact,
  "firstName" | "lastName" | "profileUrl"
> & {
  mobiles?: Contact["mobiles"] | null;
};

export interface ProfileIntroPayload {
  names: ProfilePayload<ProfileNameFormValues>;
  photo: File | null;
}

/** The candidate's or the employer's own saves for the profile name and photo. */
export interface ProfileIntroSavers {
  /** Sent as JSON, so a cleared last name can be saved as null. */
  saveNames: (
    payload: ProfilePayload<ProfileNameFormValues>,
  ) => Promise<ApiResponse<SavedProfile>>;
  savePhoto: (photo: File) => Promise<ApiResponse<SavedProfile>>;
}

/** A labelled value on a profile, such as Phone. */
export interface ProfileFact {
  label: string;
  /** Undefined when it hasn't been filled in. */
  value?: string;
  /** An external link the value opens in a new tab. */
  href?: string;
  /** The button text that opens the form when the value is missing, such as "Add phone". */
  addLabel?: string;
}

/** What every inline profile form gets from the section that opened it. */
export interface ProfileEditFormProps {
  /** True while the page reloads the saved profile; the form stays locked until then. */
  isRefreshing: boolean;
  onCancel: () => void;
  onSaved: () => void;
}
