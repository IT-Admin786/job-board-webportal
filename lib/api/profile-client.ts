import type {
  ProfileIntroPayload,
  ProfileIntroSavers,
  SavedProfile,
} from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

/**
 * Saves the changed names, then the new photo. A photo goes up as multipart,
 * which can't carry a cleared (null) last name, so the names go first as JSON.
 * When only the photo fails, the response fails but still carries the saved
 * profile, so the saved names can be kept in step.
 */
export async function saveProfileIntro(
  { names, photo }: ProfileIntroPayload,
  { saveNames, savePhoto }: ProfileIntroSavers,
): Promise<ApiResponse<SavedProfile>> {
  if (photo === null) {
    return saveNames(names);
  }

  if (Object.keys(names).length === 0) {
    return savePhoto(photo);
  }

  const namesResponse = await saveNames(names);
  if (!namesResponse.success) {
    return namesResponse;
  }

  const photoResponse = await savePhoto(photo);
  if (photoResponse.success) {
    return photoResponse;
  }

  return {
    success: false,
    message: `Your name was saved, but the photo couldn't be uploaded. ${getApiMessage(photoResponse)}`,
    data: namesResponse.data,
  };
}
