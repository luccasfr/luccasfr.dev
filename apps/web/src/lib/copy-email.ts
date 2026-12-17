import { toast } from "sonner";

import type { Messages } from "@/i18n/messages";
import { profile } from "@/lib/content";

export async function copyEmail({ copied, copyError }: Messages["contact"]) {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast.success(copied, { description: profile.email });
  } catch {
    toast.error(copyError, { description: profile.email });
  }
}
